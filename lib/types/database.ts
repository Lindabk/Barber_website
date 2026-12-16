import { UUID } from 'crypto';

// Database types matching Supabase schema

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          phone: string | null;
          role: 'customer' | 'admin' | 'employee';
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          phone?: string | null;
          role?: 'customer' | 'admin' | 'employee';
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string | null;
          phone?: string | null;
          role?: 'customer' | 'admin' | 'employee';
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      barbershops: {
        Row: {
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
          latitude: number | null;
          longitude: number | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          logo_url?: string | null;
          address: string;
          city: string;
          phone: string;
          whatsapp_number?: string | null;
          email?: string | null;
          website?: string | null;
          latitude?: number | null;
          longitude?: number | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          logo_url?: string | null;
          address?: string;
          city?: string;
          phone?: string;
          whatsapp_number?: string | null;
          email?: string | null;
          website?: string | null;
          latitude?: number | null;
          longitude?: number | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      business_settings: {
        Row: {
          id: string;
          barbershop_id: string;
          default_language: 'fr' | 'ar';
          currency: string;
          timezone: string;
          booking_buffer_minutes: number;
          cancellation_deadline_hours: number;
          max_booking_days_ahead: number;
          whatsapp_enabled: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          barbershop_id: string;
          default_language?: 'fr' | 'ar';
          currency?: string;
          timezone?: string;
          booking_buffer_minutes?: number;
          cancellation_deadline_hours?: number;
          max_booking_days_ahead?: number;
          whatsapp_enabled?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          barbershop_id?: string;
          default_language?: 'fr' | 'ar';
          currency?: string;
          timezone?: string;
          booking_buffer_minutes?: number;
          cancellation_deadline_hours?: number;
          max_booking_days_ahead?: number;
          whatsapp_enabled?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      service_categories: {
        Row: {
          id: string;
          name_fr: string;
          name_ar: string;
          description_fr: string | null;
          description_ar: string | null;
          display_order: number;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name_fr: string;
          name_ar: string;
          description_fr?: string | null;
          description_ar?: string | null;
          display_order?: number;
          is_active?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          name_fr?: string;
          name_ar?: string;
          description_fr?: string | null;
          description_ar?: string | null;
          display_order?: number;
          is_active?: boolean;
          created_at?: string;
        };
      };
      services: {
        Row: {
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
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          category_id: string;
          name_fr: string;
          name_ar: string;
          description_fr?: string | null;
          description_ar?: string | null;
          image_url?: string | null;
          price: number;
          duration_minutes: number;
          is_active?: boolean;
          display_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          category_id?: string;
          name_fr?: string;
          name_ar?: string;
          description_fr?: string | null;
          description_ar?: string | null;
          image_url?: string | null;
          price?: number;
          duration_minutes?: number;
          is_active?: boolean;
          display_order?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      employees: {
        Row: {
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
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          profile_id?: string | null;
          barbershop_id: string;
          name: string;
          bio_fr?: string | null;
          bio_ar?: string | null;
          photo_url?: string | null;
          specializations?: string[];
          is_active?: boolean;
          display_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          profile_id?: string | null;
          barbershop_id?: string;
          name?: string;
          bio_fr?: string | null;
          bio_ar?: string | null;
          photo_url?: string | null;
          specializations?: string[];
          is_active?: boolean;
          display_order?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      employee_services: {
        Row: {
          id: string;
          employee_id: string;
          service_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          employee_id: string;
          service_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          employee_id?: string;
          service_id?: string;
          created_at?: string;
        };
      };
      working_hours: {
        Row: {
          id: string;
          employee_id: string | null;
          day_of_week: number;
          open_time: string;
          close_time: string;
          break_start_time: string | null;
          break_end_time: string | null;
          is_closed: boolean;
        };
        Insert: {
          id?: string;
          employee_id?: string | null;
          day_of_week: number;
          open_time: string;
          close_time: string;
          break_start_time?: string | null;
          break_end_time?: string | null;
          is_closed?: boolean;
        };
        Update: {
          id?: string;
          employee_id?: string | null;
          day_of_week?: number;
          open_time?: string;
          close_time?: string;
          break_start_time?: string | null;
          break_end_time?: string | null;
          is_closed?: boolean;
        };
      };
      blocked_slots: {
        Row: {
          id: string;
          employee_id: string | null;
          date: string;
          start_time: string | null;
          end_time: string | null;
          reason: string | null;
          created_at: string;
          created_by: string;
        };
        Insert: {
          id?: string;
          employee_id?: string | null;
          date: string;
          start_time?: string | null;
          end_time?: string | null;
          reason?: string | null;
          created_at?: string;
          created_by: string;
        };
        Update: {
          id?: string;
          employee_id?: string | null;
          date?: string;
          start_time?: string | null;
          end_time?: string | null;
          reason?: string | null;
          created_at?: string;
          created_by?: string;
        };
      };
      customers: {
        Row: {
          id: string;
          total_appointments: number;
          total_spent: number;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          total_appointments?: number;
          total_spent?: number;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          total_appointments?: number;
          total_spent?: number;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      appointments: {
        Row: {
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
          cancellation_reason: string | null;
          cancelled_at: string | null;
          cancelled_by: string | null;
          reference: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          customer_id: string;
          employee_id: string;
          barbershop_id: string;
          date: string;
          start_time: string;
          end_time: string;
          status?: 'pending' | 'confirmed' | 'cancelled' | 'completed' | 'no_show';
          total_price: number;
          total_duration_minutes: number;
          notes?: string | null;
          cancellation_reason?: string | null;
          cancelled_at?: string | null;
          cancelled_by?: string | null;
          reference: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          customer_id?: string;
          employee_id?: string;
          barbershop_id?: string;
          date?: string;
          start_time?: string;
          end_time?: string;
          status?: 'pending' | 'confirmed' | 'cancelled' | 'completed' | 'no_show';
          total_price?: number;
          total_duration_minutes?: number;
          notes?: string | null;
          cancellation_reason?: string | null;
          cancelled_at?: string | null;
          cancelled_by?: string | null;
          reference?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      appointment_services: {
        Row: {
          id: string;
          appointment_id: string;
          service_id: string;
          price: number;
          duration_minutes: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          appointment_id: string;
          service_id: string;
          price: number;
          duration_minutes: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          appointment_id?: string;
          service_id?: string;
          price?: number;
          duration_minutes?: number;
          created_at?: string;
        };
      };
      reviews: {
        Row: {
          id: string;
          customer_id: string;
          appointment_id: string | null;
          employee_id: string | null;
          rating: number;
          comment_fr: string;
          comment_ar: string;
          is_approved: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          customer_id: string;
          appointment_id?: string | null;
          employee_id?: string | null;
          rating: number;
          comment_fr: string;
          comment_ar: string;
          is_approved?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          customer_id?: string;
          appointment_id?: string | null;
          employee_id?: string | null;
          rating?: number;
          comment_fr?: string;
          comment_ar?: string;
          is_approved?: boolean;
          created_at?: string;
        };
      };
      gallery_images: {
        Row: {
          id: string;
          barbershop_id: string;
          url: string;
          caption_fr: string | null;
          caption_ar: string | null;
          display_order: number;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          barbershop_id: string;
          url: string;
          caption_fr?: string | null;
          caption_ar?: string | null;
          display_order?: number;
          is_active?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          barbershop_id?: string;
          url?: string;
          caption_fr?: string | null;
          caption_ar?: string | null;
          display_order?: number;
          is_active?: boolean;
          created_at?: string;
        };
      };
      notifications: {
        Row: {
          id: string;
          appointment_id: string;
          type: 'new_booking' | 'cancellation' | 'reschedule' | 'reminder';
          recipient_phone: string;
          message: string;
          status: 'pending' | 'sent' | 'failed';
          error_message: string | null;
          sent_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          appointment_id: string;
          type: 'new_booking' | 'cancellation' | 'reschedule' | 'reminder';
          recipient_phone: string;
          message: string;
          status?: 'pending' | 'sent' | 'failed';
          error_message?: string | null;
          sent_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          appointment_id?: string;
          type?: 'new_booking' | 'cancellation' | 'reschedule' | 'reminder';
          recipient_phone?: string;
          message?: string;
          status?: 'pending' | 'sent' | 'failed';
          error_message?: string | null;
          sent_at?: string | null;
          created_at?: string;
        };
      };
    };
  };
}
