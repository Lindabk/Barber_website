import { createClient } from '@/lib/supabase/client';
import { createClient as createServerClient } from '@/lib/supabase/server';

// Types based on database schema
export interface Service {
  id: string;
  category_id: string;
  name_fr: string;
  name_ar: string;
  description_fr: string | null;
  description_ar: string | null;
  image_url: string | null;
  price: number;
  duration_minutes: number;
  is_active: boolean;
  display_order: number;
}

export interface ServiceCategory {
  id: string;
  name_fr: string;
  name_ar: string;
  description_fr: string | null;
  description_ar: string | null;
  display_order: number;
  is_active: boolean;
}

export interface Employee {
  id: string;
  profile_id: string | null;
  barbershop_id: string;
  name: string;
  bio_fr: string | null;
  bio_ar: string | null;
  photo_url: string | null;
  specializations: string[];
  is_active: boolean;
  display_order: number;
}

export interface Appointment {
  id: string;
  customer_id: string;
  employee_id: string;
  barbershop_id: string;
  date: string;
  start_time: string;
  end_time: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed' | 'no_show';
  total_price: number;
  total_duration_minutes: number;
  notes: string | null;
  reference: string;
}

export interface Barbershop {
  id: string;
  name: string;
  description: string | null;
  logo_url: string | null;
  address: string;
  city: string;
  phone: string;
  whatsapp_number: string | null;
  email: string | null;
  website: string | null;
}

export interface BusinessSettings {
  id: string;
  barbershop_id: string;
  default_language: string;
  currency: string;
  timezone: string;
  booking_buffer_minutes: number;
  cancellation_deadline_hours: number;
  max_booking_days_ahead: number;
  whatsapp_enabled: boolean;
}

// Client-side database service
export class DatabaseService {
  private supabase: ReturnType<typeof createClient> | null = null;

  private getClient() {
    if (!this.supabase) {
      this.supabase = createClient();
    }
    return this.supabase;
  }

  // Services
  async getActiveServices() {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('services')
      .select('*, service_categories(*)')
      .eq('is_active', true)
      .order('display_order');
    
    if (error) throw error;
    return data;
  }

  async getServiceById(id: string) {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('services')
      .select('*, service_categories(*)')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  }

  async createService(service: Partial<Service>) {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('services')
      .insert(service)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  async updateService(id: string, service: Partial<Service>) {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('services')
      .update(service)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  async deleteService(id: string) {
    const supabase = this.getClient();
    const { error } = await supabase
      .from('services')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  }

  // Service Categories
  async getActiveCategories() {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('service_categories')
      .select('*')
      .eq('is_active', true)
      .order('display_order');
    
    if (error) throw error;
    return data;
  }

  // Employees
  async getActiveEmployees() {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('employees')
      .select('*, employee_services(service_id)')
      .eq('is_active', true)
      .order('display_order');
    
    if (error) throw error;
    return data;
  }

  async getEmployeeById(id: string) {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('employees')
      .select('*, employee_services(service_id)')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  }

  async createEmployee(employee: Partial<Employee>) {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('employees')
      .insert(employee)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  async updateEmployee(id: string, employee: Partial<Employee>) {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('employees')
      .update(employee)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  async deleteEmployee(id: string) {
    const supabase = this.getClient();
    const { error } = await supabase
      .from('employees')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  }

  // Appointments
  async getAppointments(filters?: { date?: string; status?: string; employee_id?: string }) {
    const supabase = this.getClient();
    let query = supabase
      .from('appointments')
      .select('*, customers(*), employees(*), appointment_services(services(*))')
      .order('date', { ascending: true })
      .order('start_time', { ascending: true });
    
    if (filters?.date) {
      query = query.eq('date', filters.date);
    }
    if (filters?.status) {
      query = query.eq('status', filters.status);
    }
    if (filters?.employee_id) {
      query = query.eq('employee_id', filters.employee_id);
    }
    
    const { data, error } = await query;
    if (error) throw error;
    return data;
  }

  async createAppointment(appointment: Partial<Appointment>) {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('appointments')
      .insert(appointment)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  async updateAppointment(id: string, appointment: Partial<Appointment>) {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('appointments')
      .update(appointment)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  async deleteAppointment(id: string) {
    const supabase = this.getClient();
    const { error } = await supabase
      .from('appointments')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  }

  // Barbershop
  async getBarbershop() {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('barbershops')
      .select('*')
      .single();
    
    if (error) throw error;
    return data;
  }

  async updateBarbershop(id: string, barbershop: Partial<Barbershop>) {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('barbershops')
      .update(barbershop)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  // Business Settings
  async getBusinessSettings() {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('business_settings')
      .select('*, barbershops(*)')
      .single();
    
    if (error) throw error;
    return data;
  }

  async updateBusinessSettings(id: string, settings: Partial<BusinessSettings>) {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('business_settings')
      .update(settings)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }
}

// Server-side database service (for API routes)
export class ServerDatabaseService {
  async getClient() {
    return await createServerClient();
  }

  async getPublicData() {
    const supabase = await this.getClient();
    
    const [services, categories, employees, barbershop, settings] = await Promise.all([
      supabase.from('services').select('*, service_categories(*)').eq('is_active', true).order('display_order'),
      supabase.from('service_categories').select('*').eq('is_active', true).order('display_order'),
      supabase.from('employees').select('*').eq('is_active', true).order('display_order'),
      supabase.from('barbershops').select('*').single(),
      supabase.from('business_settings').select('*').single(),
    ]);

    return {
      services: services.data || [],
      categories: categories.data || [],
      employees: employees.data || [],
      barbershop: barbershop.data,
      settings: settings.data,
    };
  }
}

// Singleton instance
let dbInstance: DatabaseService | null = null;

export const db = () => {
  if (!dbInstance) {
    dbInstance = new DatabaseService();
  }
  return dbInstance;
};
