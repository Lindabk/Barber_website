import { z } from 'zod';

/**
 * Tunisian phone number validation
 */
export const tunisianPhoneSchema = z
  .string()
  .min(8, 'Le numéro de téléphone doit contenir au moins 8 chiffres')
  .max(15, 'Le numéro de téléphone est trop long')
  .regex(/^(?:\+216)?[0-9]{8}$/, 'Numéro de téléphone tunisien invalide');

/**
 * Booking form validation schema
 */
export const bookingFormSchema = z.object({
  fullName: z
    .string()
    .min(2, 'Le nom doit contenir au moins 2 caractères')
    .max(100, 'Le nom est trop long'),
  phone: tunisianPhoneSchema,
  notes: z.string().max(500, 'Les notes ne peuvent pas dépasser 500 caractères').optional(),
});

export type BookingFormData = z.infer<typeof bookingFormSchema>;

/**
 * Service form validation schema
 */
export const serviceFormSchema = z.object({
  categoryId: z.string().uuid('Catégorie invalide'),
  nameFr: z
    .string()
    .min(2, 'Le nom doit contenir au moins 2 caractères')
    .max(100, 'Le nom est trop long'),
  nameAr: z
    .string()
    .min(2, 'الاسم يجب أن يحتوي على حرفين على الأقل')
    .max(100, 'الاسم طويل جداً'),
  descriptionFr: z.string().max(500, 'La description est trop longue').optional(),
  descriptionAr: z.string().max(500, 'الوصف طويل جداً').optional(),
  imageUrl: z.string().url('URL invalide').optional().or(z.literal('')),
  price: z
    .number()
    .min(0, 'Le prix ne peut pas être négatif')
    .max(1000, 'Le prix ne peut pas dépasser 1000 TND'),
  durationMinutes: z
    .number()
    .min(5, 'La durée minimale est de 5 minutes')
    .max(300, 'La durée maximale est de 300 minutes'),
  isActive: z.boolean(),
  displayOrder: z.number().int().min(0),
});

export type ServiceFormData = z.infer<typeof serviceFormSchema>;

/**
 * Employee form validation schema
 */
export const employeeFormSchema = z.object({
  profileId: z.string().uuid().optional().or(z.literal('')),
  name: z
    .string()
    .min(2, 'Le nom doit contenir au moins 2 caractères')
    .max(100, 'Le nom est trop long'),
  bioFr: z.string().max(500, 'La bio est trop longue').optional(),
  bioAr: z.string().max(500, 'السيرة الذاتية طويلة جداً').optional(),
  photoUrl: z.string().url('URL invalide').optional().or(z.literal('')),
  specializations: z.array(z.string().uuid()).min(1, 'Sélectionnez au moins un service'),
  isActive: z.boolean(),
  displayOrder: z.number().int().min(0),
});

export type EmployeeFormData = z.infer<typeof employeeFormSchema>;

/**
 * Working hours validation schema
 */
export const workingHoursSchema = z.object({
  employeeId: z.string().uuid().nullable().optional(),
  dayOfWeek: z.number().int().min(0).max(6),
  openTime: z.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Heure invalide'),
  closeTime: z.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Heure invalide'),
  breakStartTime: z.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Heure invalide').nullable().optional(),
  breakEndTime: z.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Heure invalide').nullable().optional(),
  isClosed: z.boolean(),
}).refine(
  (data) => {
    if (data.isClosed) return true;
    const open = data.openTime.split(':').map(Number);
    const close = data.closeTime.split(':').map(Number);
    return (close[0] * 60 + close[1]) > (open[0] * 60 + open[1]);
  },
  { message: "L'heure de fermeture doit être après l'heure d'ouverture" }
);

export type WorkingHoursFormData = z.infer<typeof workingHoursSchema>;

/**
 * Business settings validation schema
 */
export const businessSettingsSchema = z.object({
  defaultLanguage: z.enum(['fr', 'ar']),
  currency: z.string().min(1).max(10),
  timezone: z.string().min(1),
  bookingBufferMinutes: z.number().int().min(0).max(120),
  cancellationDeadlineHours: z.number().int().min(0).max(168),
  maxBookingDaysAhead: z.number().int().min(1).max(365),
  whatsappEnabled: z.boolean(),
});

export type BusinessSettingsFormData = z.infer<typeof businessSettingsSchema>;

/**
 * Review validation schema
 */
export const reviewFormSchema = z.object({
  rating: z.number().int().min(1).max(5),
  commentFr: z
    .string()
    .min(10, 'Le commentaire doit contenir au moins 10 caractères')
    .max(1000, 'Le commentaire est trop long'),
  commentAr: z
    .string()
    .min(10, 'التعليق يجب أن يحتوي على 10 أحرف على الأقل')
    .max(1000, 'التعليق طويل جداً'),
});

export type ReviewFormData = z.infer<typeof reviewFormSchema>;

/**
 * Blocked slot validation schema
 */
export const blockedSlotSchema = z.object({
  employeeId: z.string().uuid().nullable().optional(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date invalide'),
  startTime: z.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Heure invalide').nullable().optional(),
  endTime: z.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Heure invalide').nullable().optional(),
  reason: z.string().max(200, 'La raison est trop longue').optional(),
}).refine(
  (data) => {
    if (data.startTime && data.endTime) {
      const start = data.startTime.split(':').map(Number);
      const end = data.endTime.split(':').map(Number);
      return (end[0] * 60 + end[1]) > (start[0] * 60 + start[1]);
    }
    return true;
  },
  { message: "L'heure de fin doit être après l'heure de début" }
);

export type BlockedSlotFormData = z.infer<typeof blockedSlotSchema>;
