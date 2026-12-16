// Application-specific types
import type { Database } from './database';
export type { Database } from './database';

// Extract row types from Database
export type Profile = Database['public']['Tables']['profiles']['Row'];
export type Barbershop = Database['public']['Tables']['barbershops']['Row'];
export type BusinessSettings = Database['public']['Tables']['business_settings']['Row'];
export type ServiceCategory = Database['public']['Tables']['service_categories']['Row'];
export type Service = Database['public']['Tables']['services']['Row'];
export type Employee = Database['public']['Tables']['employees']['Row'];
export type EmployeeService = Database['public']['Tables']['employee_services']['Row'];
export type WorkingHours = Database['public']['Tables']['working_hours']['Row'];
export type BlockedSlot = Database['public']['Tables']['blocked_slots']['Row'];
export type Customer = Database['public']['Tables']['customers']['Row'];
export type Appointment = Database['public']['Tables']['appointments']['Row'];
export type AppointmentService = Database['public']['Tables']['appointment_services']['Row'];
export type Review = Database['public']['Tables']['reviews']['Row'];
export type GalleryImage = Database['public']['Tables']['gallery_images']['Row'];
export type Notification = Database['public']['Tables']['notifications']['Row'];

// Insert types
export type ProfileInsert = Database['public']['Tables']['profiles']['Insert'];
export type BarbershopInsert = Database['public']['Tables']['barbershops']['Insert'];
export type ServiceInsert = Database['public']['Tables']['services']['Insert'];
export type EmployeeInsert = Database['public']['Tables']['employees']['Insert'];
export type AppointmentInsert = Database['public']['Tables']['appointments']['Insert'];

// Update types
export type ProfileUpdate = Database['public']['Tables']['profiles']['Update'];
export type AppointmentUpdate = Database['public']['Tables']['appointments']['Update'];

// Enums
export type UserRole = 'customer' | 'admin' | 'employee';
export type AppointmentStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed' | 'no_show';
export type NotificationType = 'new_booking' | 'cancellation' | 'reschedule' | 'reminder';
export type NotificationStatus = 'pending' | 'sent' | 'failed';
export type Locale = 'fr' | 'ar';

// Booking flow types
export interface BookingState {
  services: string[];
  employeeId: string | null;
  date: string | null;
  time: string | null;
  customerDetails: {
    fullName: string;
    phone: string;
    notes?: string;
  } | null;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface ServiceWithCategory extends Service {
  category: ServiceCategory;
}

export interface EmployeeWithServices extends Employee {
  services: Service[];
}

export interface AppointmentWithDetails extends Appointment {
  customer: Customer & { profile: Profile };
  employee: Employee;
  services: (AppointmentService & { service: Service })[];
}

// Form types
export interface BookingFormData {
  fullName: string;
  phone: string;
  notes?: string;
}

export interface ServiceFormData {
  categoryId: string;
  nameFr: string;
  nameAr: string;
  descriptionFr?: string;
  descriptionAr?: string;
  imageUrl?: string;
  price: number;
  durationMinutes: number;
  isActive: boolean;
  displayOrder: number;
}

export interface EmployeeFormData {
  profileId?: string;
  name: string;
  bioFr?: string;
  bioAr?: string;
  photoUrl?: string;
  specializations: string[];
  isActive: boolean;
  displayOrder: number;
}

export interface WorkingHoursFormData {
  employeeId?: string | null;
  dayOfWeek: number;
  openTime: string;
  closeTime: string;
  breakStartTime?: string | null;
  breakEndTime?: string | null;
  isClosed: boolean;
}

// API response types
export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
}

export interface AvailabilityResponse {
  date: string;
  slots: TimeSlot[];
}
