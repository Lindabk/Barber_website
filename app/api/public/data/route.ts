import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function GET() {
  try {
    // Use secret key for server-side public data access (bypasses RLS for public data)
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SECRET_KEY!
    );

    const [services, categories, employees, barbershop, settings, gallery, reviews] = await Promise.all([
      supabase.from('services').select('*, service_categories(*)').eq('is_active', true).order('display_order'),
      supabase.from('service_categories').select('*').eq('is_active', true).order('display_order'),
      supabase.from('employees').select('*').eq('is_active', true).order('display_order'),
      supabase.from('barbershops').select('*').single(),
      supabase.from('business_settings').select('*').single(),
      supabase.from('gallery_images').select('*').eq('is_active', true).order('display_order'),
      supabase.from('reviews').select('*, customers(*)').eq('is_approved', true).order('created_at', { ascending: false }),
    ]);

    const data = {
      services: services.data || [],
      categories: categories.data || [],
      employees: employees.data || [],
      barbershop: barbershop.data,
      settings: settings.data,
      gallery: gallery.data || [],
      reviews: reviews.data || [],
    };

    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching public data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch public data' },
      { status: 500 }
    );
  }
}
