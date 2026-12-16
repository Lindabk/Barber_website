import { addDays, addMinutes, format, isSameDay, isToday, isBefore, isAfter, setHours, setMinutes, parseISO, startOfDay, endOfDay } from 'date-fns';
import { fr, ar } from 'date-fns/locale';
import { BOOKING_CONFIG } from './constants';

/**
 * Get available dates for booking (from today to max days ahead)
 */
export function getAvailableBookingDates(): Date[] {
  const dates: Date[] = [];
  const today = startOfDay(new Date());
  
  for (let i = 0; i < BOOKING_CONFIG.maxBookingDaysAhead; i++) {
    dates.push(addDays(today, i));
  }
  
  return dates;
}

/**
 * Generate time slots for a given date and working hours
 */
export function generateTimeSlots(
  openTime: string,
  closeTime: string,
  slotDuration: number = BOOKING_CONFIG.slotDurationMinutes,
  breakStart?: string | null,
  breakEnd?: string | null
): string[] {
  const slots: string[] = [];
  
  const [openHour, openMinute] = openTime.split(':').map(Number);
  const [closeHour, closeMinute] = closeTime.split(':').map(Number);
  
  let currentTime = setMinutes(setHours(new Date(), openHour), openMinute);
  const closeTimeDate = setMinutes(setHours(new Date(), closeHour), closeMinute);
  
  // Parse break times if provided
  let breakStartTime: Date | null = null;
  let breakEndTime: Date | null = null;
  
  if (breakStart && breakEnd) {
    const [breakStartHour, breakStartMinute] = breakStart.split(':').map(Number);
    const [breakEndHour, breakEndMinute] = breakEnd.split(':').map(Number);
    breakStartTime = setMinutes(setHours(new Date(), breakStartHour), breakStartMinute);
    breakEndTime = setMinutes(setHours(new Date(), breakEndHour), breakEndMinute);
  }
  
  while (isBefore(currentTime, closeTimeDate)) {
    const slotEnd = addMinutes(currentTime, slotDuration);
    
    // Skip if slot would extend beyond closing time
    if (isAfter(slotEnd, closeTimeDate)) break;
    
    // Skip if slot is during break
    if (breakStartTime && breakEndTime) {
      if (
        (isAfter(currentTime, breakStartTime) && isBefore(currentTime, breakEndTime)) ||
        (isAfter(slotEnd, breakStartTime) && isBefore(slotEnd, breakEndTime)) ||
        (isBefore(currentTime, breakStartTime) && isAfter(slotEnd, breakEndTime))
      ) {
        currentTime = breakEndTime;
        continue;
      }
    }
    
    slots.push(format(currentTime, 'HH:mm'));
    currentTime = slotEnd;
  }
  
  return slots;
}

/**
 * Check if a time slot is available (not overlapping with existing appointments)
 */
export function isSlotAvailable(
  slotTime: string,
  duration: number,
  existingAppointments: { start_time: string; end_time: string }[]
): boolean {
  const slotStart = parseTime(slotTime);
  const slotEnd = addMinutes(slotStart, duration);
  
  for (const appointment of existingAppointments) {
    const aptStart = parseTime(appointment.start_time);
    const aptEnd = parseTime(appointment.end_time);
    
    // Check for overlap
    if (
      (isAfter(slotStart, aptStart) && isBefore(slotStart, aptEnd)) ||
      (isAfter(slotEnd, aptStart) && isBefore(slotEnd, aptEnd)) ||
      (isBefore(slotStart, aptStart) && isAfter(slotEnd, aptEnd)) ||
      isSameDay(slotStart, aptStart)
    ) {
      return false;
    }
  }
  
  return true;
}

/**
 * Parse time string (HH:mm) to Date object
 */
export function parseTime(time: string): Date {
  const [hours, minutes] = time.split(':').map(Number);
  return setMinutes(setHours(new Date(), hours), minutes);
}

/**
 * Calculate end time given start time and duration
 */
export function calculateEndTime(startTime: string, durationMinutes: number): string {
  const start = parseTime(startTime);
  const end = addMinutes(start, durationMinutes);
  return format(end, 'HH:mm');
}

/**
 * Check if a date is a working day
 */
export function isWorkingDay(date: Date, workingHours: { day_of_week: number; is_closed: boolean }[]): boolean {
  const dayOfWeek = date.getDay();
  const dayConfig = workingHours.find((wh) => wh.day_of_week === dayOfWeek);
  return dayConfig ? !dayConfig.is_closed : false;
}

/**
 * Get working hours for a specific day
 */
export function getWorkingHoursForDay(
  date: Date,
  workingHours: { day_of_week: number; open_time: string; close_time: string; is_closed: boolean; break_start_time?: string | null; break_end_time?: string | null }[]
): { openTime: string; closeTime: string; breakStart?: string | null; breakEnd?: string | null } | null {
  const dayOfWeek = date.getDay();
  const dayConfig = workingHours.find((wh) => wh.day_of_week === dayOfWeek);
  
  if (!dayConfig || dayConfig.is_closed) {
    return null;
  }
  
  return {
    openTime: dayConfig.open_time,
    closeTime: dayConfig.close_time,
    breakStart: dayConfig.break_start_time,
    breakEnd: dayConfig.break_end_time,
  };
}

/**
 * Check if a date is blocked
 */
export function isDateBlocked(
  date: Date,
  blockedSlots: { date: string; start_time?: string | null; end_time?: string | null }[]
): boolean {
  const dateStr = format(date, 'yyyy-MM-dd');
  return blockedSlots.some((bs) => bs.date === dateStr && !bs.start_time && !bs.end_time);
}

/**
 * Check if a specific time slot is blocked
 */
export function isTimeSlotBlocked(
  date: Date,
  time: string,
  duration: number,
  blockedSlots: { date: string; start_time?: string | null; end_time?: string | null }[]
): boolean {
  const dateStr = format(date, 'yyyy-MM-dd');
  const slotStart = parseTime(time);
  const slotEnd = addMinutes(slotStart, duration);
  
  return blockedSlots.some((bs) => {
    if (bs.date !== dateStr) return false;
    
    // Full day blocked
    if (!bs.start_time && !bs.end_time) return true;
    
    // Specific time range blocked
    if (bs.start_time && bs.end_time) {
      const blockStart = parseTime(bs.start_time);
      const blockEnd = parseTime(bs.end_time);
      
      return (
        (isAfter(slotStart, blockStart) && isBefore(slotStart, blockEnd)) ||
        (isAfter(slotEnd, blockStart) && isBefore(slotEnd, blockEnd)) ||
        (isBefore(slotStart, blockStart) && isAfter(slotEnd, blockEnd))
      );
    }
    
    return false;
  });
}

/**
 * Format date range
 */
export function formatDateRange(startDate: Date | string, endDate: Date | string, locale: 'fr' | 'ar' = 'fr'): string {
  const start = typeof startDate === 'string' ? parseISO(startDate) : startDate;
  const end = typeof endDate === 'string' ? parseISO(endDate) : endDate;
  
  if (isSameDay(start, end)) {
    return format(start, 'PPP', { locale: locale === 'ar' ? ar : fr });
  }
  
  return `${format(start, 'PPP', { locale: locale === 'ar' ? ar : fr })} - ${format(end, 'PPP', { locale: locale === 'ar' ? ar : fr })}`;
}

/**
 * Get day name in French or Arabic
 */
export function getDayName(date: Date, locale: 'fr' | 'ar' = 'fr'): string {
  return format(date, 'EEEE', { locale: locale === 'ar' ? ar : fr });
}

/**
 * Get month name in French or Arabic
 */
export function getMonthName(date: Date, locale: 'fr' | 'ar' = 'fr'): string {
  return format(date, 'MMMM', { locale: locale === 'ar' ? ar : fr });
}

/**
 * Check if appointment can be cancelled based on deadline
 */
export function canCancelAppointment(appointmentDate: Date, deadlineHours: number = BOOKING_CONFIG.cancellationDeadlineHours): boolean {
  const now = new Date();
  const appointmentDateTime = typeof appointmentDate === 'string' ? parseISO(appointmentDate) : appointmentDate;
  const hoursUntilAppointment = (appointmentDateTime.getTime() - now.getTime()) / (1000 * 60 * 60);
  
  return hoursUntilAppointment >= deadlineHours;
}
