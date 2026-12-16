import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    // Use service role client for public data access (no auth needed)
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const [services, categories, employees, barbershop, settings] = await Promise.all([
      supabase.from('services').select('*, service_categories(*)').eq('is_active', true).order('display_order'),
      supabase.from('service_categories').select('*').eq('is_active', true).order('display_order'),
      supabase.from('employees').select('*').eq('is_active', true).order('display_order'),
      supabase.from('barbershops').select('*').single(),
      supabase.from('business_settings').select('*').single(),
    ]);

    const data = {
      services: services.data || [],
      categories: categories.data || [],
      employees: employees.data || [],
      barbershop: barbershop.data,
      settings: settings.data,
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
