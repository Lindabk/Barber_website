import { format, parseISO, formatDistanceToNow } from 'date-fns';
import { fr, ar } from 'date-fns/locale';
import { APP_CONFIG } from './constants';

/**
 * Format currency in Tunisian Dinar
 */
export function formatCurrency(amount: number, locale: 'fr' | 'ar' = 'fr'): string {
  return new Intl.NumberFormat(locale === 'ar' ? 'ar-TN' : 'fr-TN', {
    style: 'currency',
    currency: 'TND',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Format phone number with Tunisia prefix
 */
export function formatPhoneNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  
  if (cleaned.startsWith('216')) {
    return `+${cleaned}`;
  }
  
  if (cleaned.length === 8) {
    return `+216${cleaned}`;
  }
  
  return phone;
}

/**
 * Validate Tunisian phone number
 */
export function isValidTunisianPhone(phone: string): boolean {
  const cleaned = phone.replace(/\D/g, '');
  return cleaned.length === 8 || (cleaned.length === 10 && cleaned.startsWith('216'));
}

/**
 * Format date according to locale
 */
export function formatDate(date: Date | string, locale: 'fr' | 'ar' = 'fr', formatStr: string = 'PPP'): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, formatStr, { locale: locale === 'ar' ? ar : fr });
}

/**
 * Format time
 */
export function formatTime(time: string): string {
  const [hours, minutes] = time.split(':');
  const hour = parseInt(hours, 10);
  const minute = parseInt(minutes, 10);
  const date = new Date();
  date.setHours(hour, minute, 0);
  return format(date, 'HH:mm');
}

/**
 * Format time to readable format (e.g., "9:00 AM")
 */
export function formatTimeReadable(time: string, locale: 'fr' | 'ar' = 'fr'): string {
  const [hours, minutes] = time.split(':');
  const hour = parseInt(hours, 10);
  const minute = parseInt(minutes, 10);
  const date = new Date();
  date.setHours(hour, minute, 0);
  return format(date, locale === 'ar' ? 'p' : 'p', { locale: locale === 'ar' ? ar : fr });
}

/**
 * Format duration in minutes to readable format
 */
export function formatDuration(minutes: number, locale: 'fr' | 'ar' = 'fr'): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  
  if (locale === 'ar') {
    if (hours > 0 && mins > 0) {
      return `${hours} ساعة و ${mins} دقيقة`;
    }
    if (hours > 0) {
      return `${hours} ساعة`;
    }
    return `${mins} دقيقة`;
  }
  
  if (hours > 0 && mins > 0) {
    return `${hours}h ${mins}min`;
  }
  if (hours > 0) {
    return `${hours}h`;
  }
  return `${mins}min`;
}

/**
 * Format relative time (e.g., "2 hours ago")
 */
export function formatRelativeTime(date: Date | string, locale: 'fr' | 'ar' = 'fr'): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return formatDistanceToNow(dateObj, { 
    addSuffix: true, 
    locale: locale === 'ar' ? ar : fr 
  });
}

/**
 * Truncate text with ellipsis
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

/**
 * Generate booking reference
 */
export function generateBookingReference(): string {
  const year = new Date().getFullYear();
  const random = Math.floor(Math.random() * 900000) + 100000;
  return `BAR-${year}-${random}`;
}

/**
 * Slugify text for URLs
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}
