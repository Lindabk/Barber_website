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
  instagram_url: string | null;
  facebook_url: string | null;
  google_maps_url_1: string | null;
  google_maps_url_2: string | null;
  primary_map_url: string | null;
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

export interface Customer {
  id: string;
  total_appointments: number;
  total_spent: number;
  notes: string | null;
}

export interface Review {
  id: string;
  customer_id: string;
  appointment_id: string | null;
  employee_id: string | null;
  rating: number;
  comment_fr: string;
  comment_ar: string;
  is_approved: boolean;
}

export interface GalleryImage {
  id: string;
  barbershop_id: string;
  url: string;
  caption_fr: string | null;
  caption_ar: string | null;
  display_order: number;
  is_active: boolean;
}

export interface Notification {
  id: string;
  appointment_id: string;
  type: 'new_booking' | 'cancellation' | 'reschedule' | 'reminder';
  recipient_phone: string;
  message: string;
  status: 'pending' | 'sent' | 'failed';
  error_message: string | null;
}

export interface BlockedSlot {
  id: string;
  employee_id: string | null;
  date: string;
  start_time: string | null;
  end_time: string | null;
  reason: string | null;
  created_by: string;
}

export interface WorkingHour {
  id: string;
  employee_id: string | null;
  day_of_week: number;
  open_time: string;
  close_time: string;
  break_start_time: string | null;
  break_end_time: string | null;
  is_closed: boolean;
}

export interface AppointmentService {
  id: string;
  appointment_id: string;
  service_id: string;
  price: number;
  duration_minutes: number;
}

export interface EmployeeService {
  id: string;
  employee_id: string;
  service_id: string;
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

  // Customers
  async getCustomerById(id: string) {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('customers')
      .select('*, profiles(*)')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  }

  async getAllCustomers() {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('customers')
      .select('*, profiles(*)')
      .order('total_appointments', { ascending: false });
    
    if (error) throw error;
    return data;
  }

  async updateCustomer(id: string, customer: Partial<Customer>) {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('customers')
      .update(customer)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  // Reviews
  async getReviews(filters?: { approved?: boolean; employee_id?: string }) {
    const supabase = this.getClient();
    let query = supabase
      .from('reviews')
      .select('*, customers(*), employees(*)')
      .order('created_at', { ascending: false });
    
    if (filters?.approved !== undefined) {
      query = query.eq('is_approved', filters.approved);
    }
    if (filters?.employee_id) {
      query = query.eq('employee_id', filters.employee_id);
    }
    
    const { data, error } = await query;
    if (error) throw error;
    return data;
  }

  async getReviewById(id: string) {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('reviews')
      .select('*, customers(*), employees(*)')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  }

  async createReview(review: Partial<Review>) {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('reviews')
      .insert(review)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  async updateReview(id: string, review: Partial<Review>) {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('reviews')
      .update(review)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  async deleteReview(id: string) {
    const supabase = this.getClient();
    const { error } = await supabase
      .from('reviews')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  }

  // Gallery Images
  async getGalleryImages(barbershopId?: string) {
    const supabase = this.getClient();
    let query = supabase
      .from('gallery_images')
      .select('*')
      .eq('is_active', true)
      .order('display_order');
    
    if (barbershopId) {
      query = query.eq('barbershop_id', barbershopId);
    }
    
    const { data, error } = await query;
    if (error) throw error;
    return data;
  }

  async getGalleryImageById(id: string) {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('gallery_images')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  }

  async createGalleryImage(image: Partial<GalleryImage>) {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('gallery_images')
      .insert(image)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  async updateGalleryImage(id: string, image: Partial<GalleryImage>) {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('gallery_images')
      .update(image)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  async deleteGalleryImage(id: string) {
    const supabase = this.getClient();
    const { error } = await supabase
      .from('gallery_images')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  }

  // Notifications
  async getNotifications(filters?: { status?: string; type?: string }) {
    const supabase = this.getClient();
    let query = supabase
      .from('notifications')
      .select('*, appointments(*)')
      .order('created_at', { ascending: false });
    
    if (filters?.status) {
      query = query.eq('status', filters.status);
    }
    if (filters?.type) {
      query = query.eq('type', filters.type);
    }
    
    const { data, error } = await query;
    if (error) throw error;
    return data;
  }

  async createNotification(notification: Partial<Notification>) {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('notifications')
      .insert(notification)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  async updateNotification(id: string, notification: Partial<Notification>) {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('notifications')
      .update(notification)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  // Blocked Slots
  async getBlockedSlots(filters?: { employee_id?: string; date?: string }) {
    const supabase = this.getClient();
    let query = supabase
      .from('blocked_slots')
      .select('*, employees(*), profiles(*)')
      .order('date', { ascending: true });
    
    if (filters?.employee_id) {
      query = query.eq('employee_id', filters.employee_id);
    }
    if (filters?.date) {
      query = query.gte('date', filters.date);
    }
    
    const { data, error } = await query;
    if (error) throw error;
    return data;
  }

  async createBlockedSlot(slot: Partial<BlockedSlot>) {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('blocked_slots')
      .insert(slot)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  async deleteBlockedSlot(id: string) {
    const supabase = this.getClient();
    const { error } = await supabase
      .from('blocked_slots')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  }

  // Working Hours
  async getWorkingHours(employeeId?: string | null) {
    const supabase = this.getClient();
    let query = supabase
      .from('working_hours')
      .select('*, employees(*)')
      .order('day_of_week');
    
    if (employeeId !== undefined) {
      query = query.eq('employee_id', employeeId);
    }
    
    const { data, error } = await query;
    if (error) throw error;
    return data;
  }

  async createWorkingHour(hour: Partial<WorkingHour>) {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('working_hours')
      .insert(hour)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  async updateWorkingHour(id: string, hour: Partial<WorkingHour>) {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('working_hours')
      .update(hour)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  async deleteWorkingHour(id: string) {
    const supabase = this.getClient();
    const { error } = await supabase
      .from('working_hours')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  }

  // Appointment Services
  async getAppointmentServices(appointmentId: string) {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('appointment_services')
      .select('*, services(*)')
      .eq('appointment_id', appointmentId);
    
    if (error) throw error;
    return data;
  }

  async createAppointmentService(service: Partial<AppointmentService>) {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('appointment_services')
      .insert(service)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  async deleteAppointmentService(id: string) {
    const supabase = this.getClient();
    const { error } = await supabase
      .from('appointment_services')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  }

  // Employee Services
  async getEmployeeServices(employeeId: string) {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('employee_services')
      .select('*, services(*)')
      .eq('employee_id', employeeId);
    
    if (error) throw error;
    return data;
  }

  async createEmployeeService(service: Partial<EmployeeService>) {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from('employee_services')
      .insert(service)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  async deleteEmployeeService(employeeId: string, serviceId: string) {
    const supabase = this.getClient();
    const { error } = await supabase
      .from('employee_services')
      .delete()
      .eq('employee_id', employeeId)
      .eq('service_id', serviceId);
    
    if (error) throw error;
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
