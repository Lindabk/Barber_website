import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  // Create Supabase client for middleware
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            request.cookies.set(name, value)
          })
        },
      },
    }
  )

  // Refresh session if expired
  const { data: { session } } = await supabase.auth.getSession()

  const { pathname } = request.nextUrl

  // Protect admin routes
  if (pathname.startsWith('/admin')) {
    // Allow access to login page
    if (pathname === '/admin') {
      if (session) {
        // If already logged in, redirect to dashboard
        return NextResponse.redirect(new URL('/admin/appointments', request.url))
      }
      return NextResponse.next()
    }

    // All other admin routes require authentication
    if (!session) {
      // Redirect to admin login
      return NextResponse.redirect(new URL('/admin', request.url))
    }

    // Check user role for admin access
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', session.user.id)
      .single()

    // Only allow admin and employee roles
    if (!profile || (profile.role !== 'admin' && profile.role !== 'employee')) {
      return NextResponse.redirect(new URL('/', request.url))
    }
  }

  // Protect auth routes (redirect to admin if already logged in)
  if (pathname.startsWith('/auth') && session) {
    return NextResponse.redirect(new URL('/admin/appointments', request.url))
  }

  // Update session response
  const response = NextResponse.next()

  // Update session cookies
  const { data: { session: newSession } } = await supabase.auth.getSession()
  if (newSession) {
    await supabase.auth.setSession({
      access_token: newSession.access_token,
      refresh_token: newSession.refresh_token!,
    })
  }

  return response
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - images - .svg, .png, .jpg, .jpeg, .gif, .webp
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
}
