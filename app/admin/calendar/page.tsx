'use client';

import { useI18n } from '@/lib/i18n/context';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Clock,
  User,
  Scissors,
  Plus,
  Filter,
  X,
} from 'lucide-react';
import { useState, useEffect } from 'react';

type CalendarView = 'day' | 'week' | 'month';
type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'no-show';

interface Appointment {
  id: string;
  reference: string;
  customerName: string;
  customerPhone: string;
  service: string;
  barber: string;
  date: string;
  time: string;
  duration: number;
  price: number;
  status: AppointmentStatus;
  notes?: string;
}

export default function AdminCalendarPage() {
  const { t } = useI18n();
  
  const [view, setView] = useState<CalendarView>('week');
  const [currentDate, setCurrentDate] = useState<Date | null>(null);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<{ date: string; time: string } | null>(null);
  const [barberFilter, setBarberFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  // Initialize current date and demo appointments on mount
  useEffect(() => {
    const today = new Date();
    setCurrentDate(today);
    
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    setAppointments([
      {
        id: '1',
        reference: 'BK8X92A',
        customerName: 'Ahmed Ben Ali',
        customerPhone: '+216 71 123 456',
        service: 'Coupe Premium',
        barber: 'Ahmed',
        date: formatDate(today),
        time: '09:00',
        duration: 60,
        price: 45,
        status: 'confirmed',
      },
      {
        id: '2',
        reference: 'BK7Y81B',
        customerName: 'Karim Tounsi',
        customerPhone: '+216 72 234 567',
        service: 'Soin Barbe Complet',
        barber: 'Karim',
        date: formatDate(today),
        time: '10:30',
        duration: 45,
        price: 35,
        status: 'pending',
      },
      {
        id: '3',
        reference: 'BK6Z70C',
        customerName: 'Youssef Hammami',
        customerPhone: '+216 73 345 678',
        service: 'Pack Complet',
        barber: 'Youssef',
        date: formatDate(today),
        time: '14:00',
        duration: 90,
        price: 80,
        status: 'confirmed',
      },
      {
        id: '4',
        reference: 'BK5W59D',
        customerName: 'Mohamed Kaddour',
        customerPhone: '+216 74 456 789',
        service: 'Coupe Classique',
        barber: 'Mohamed',
        date: formatDate(tomorrow),
        time: '09:00',
        duration: 30,
        price: 25,
        status: 'confirmed',
      },
      {
        id: '5',
        reference: 'BK4V48E',
        customerName: 'Fatma Trabelsi',
        customerPhone: '+216 76 678 901',
        service: 'Coupe Moderne',
        barber: 'Karim',
        date: formatDate(tomorrow),
        time: '11:00',
        duration: 45,
        price: 35,
        status: 'confirmed',
      },
    ]);
  }, []);

  // Don't render until date is initialized
  if (!currentDate) {
    return null;
  }

  const barbers = ['Ahmed', 'Karim', 'Youssef', 'Mohamed'];

  // Unavailable periods (break times, closed hours)
  const unavailablePeriods = [
    { start: '12:00', end: '14:00', label: 'Pause déjeuner' },
  ];

  const filteredAppointments = appointments.filter(appointment => {
    const matchesBarber = barberFilter === 'all' || appointment.barber === barberFilter;
    const matchesStatus = statusFilter === 'all' || appointment.status === statusFilter;
    return matchesBarber && matchesStatus;
  });

  function formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  function addDays(date: Date, days: number): Date {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }

  function getWeekDays(date: Date): Date[] {
    const start = new Date(date);
    const day = start.getDay();
    const diff = start.getDate() - day + (day === 0 ? -6 : 1);
    start.setDate(diff);
    start.setHours(0, 0, 0, 0);
    
    const days: Date[] = [];
    for (let i = 0; i < 7; i++) {
      const day = new Date(start);
      day.setDate(start.getDate() + i);
      days.push(day);
    }
    return days;
  }

  function getMonthDays(date: Date): Date[] {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDay = firstDay.getDay();
    const daysInMonth = lastDay.getDate();
    
    const days: Date[] = [];
    
    // Add days from previous month
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = startDay - 1; i >= 0; i--) {
      const day = new Date(year, month - 1, prevMonthLastDay - i);
      days.push(day);
    }
    
    // Add days of current month
    for (let i = 1; i <= daysInMonth; i++) {
      const day = new Date(year, month, i);
      days.push(day);
    }
    
    // Add days from next month
    const remainingDays = 42 - days.length;
    for (let i = 1; i <= remainingDays; i++) {
      const day = new Date(year, month + 1, i);
      days.push(day);
    }
    
    return days;
  }

  function getAppointmentsForDate(date: Date): Appointment[] {
    const dateStr = formatDate(date);
    return filteredAppointments.filter(a => a.date === dateStr);
  }

  function isCurrentTimeInView(): boolean {
    if (view !== 'day' || !currentDate) return false;
    const now = new Date();
    return formatDate(now) === formatDate(currentDate);
  }

  function getCurrentTimePosition(): number {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    return hours * 60 + minutes;
  }

  const timeSlots = [
    '08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
    '16:00', '16:30', '17:00', '17:30', '18:00', '18:30', '19:00',
  ];

  function getStatusColor(status: AppointmentStatus): string {
    switch (status) {
      case 'pending': return 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30';
      case 'confirmed': return 'bg-green-500/20 text-green-500 border-green-500/30';
      case 'completed': return 'bg-blue-500/20 text-blue-500 border-blue-500/30';
      case 'cancelled': return 'bg-red-500/20 text-red-500 border-red-500/30';
      case 'no-show': return 'bg-orange-500/20 text-orange-500 border-orange-500/30';
      default: return 'bg-gray-500/20 text-gray-500 border-gray-500/30';
    }
  }

  function getStatusLabel(status: AppointmentStatus): string {
    switch (status) {
      case 'pending': return 'En attente';
      case 'confirmed': return 'Confirmé';
      case 'completed': return 'Terminé';
      case 'cancelled': return 'Annulé';
      case 'no-show': return 'Absent';
      default: return status;
    }
  }

  function handlePrevious() {
    if (!currentDate) return;
    if (view === 'day') {
      setCurrentDate(addDays(currentDate, -1));
    } else if (view === 'week') {
      setCurrentDate(addDays(currentDate, -7));
    } else {
      setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    }
  }

  function handleNext() {
    if (!currentDate) return;
    if (view === 'day') {
      setCurrentDate(addDays(currentDate, 1));
    } else if (view === 'week') {
      setCurrentDate(addDays(currentDate, 7));
    } else {
      setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    }
  }

  function handleToday() {
    setCurrentDate(new Date());
  }

  function handleDateChange(e: React.ChangeEvent<HTMLInputElement>) {
    setCurrentDate(new Date(e.target.value));
  }

  function handleTimeSlotClick(date: string, time: string) {
    setSelectedTimeSlot({ date, time });
    setIsCreateOpen(true);
  }

  function handleAppointmentClick(appointment: Appointment) {
    setSelectedAppointment(appointment);
    setIsDetailsOpen(true);
  }

  function handleWhatsAppContact(phone: string) {
    const cleanPhone = phone.replace(/\s/g, '').replace('+216', '');
    window.open(`https://wa.me/216${cleanPhone}`, '_blank');
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Calendrier</h1>
          <p className="text-muted-foreground mt-1">Gérez votre calendrier de rendez-vous</p>
        </div>
      </div>

      {/* Controls */}
      <Card className="border-border bg-card">
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row items-center gap-4">
            {/* View Switcher */}
            <div className="flex bg-muted rounded-lg p-1">
              {(['day', 'week', 'month'] as CalendarView[]).map((v) => (
                <Button
                  key={v}
                  variant={view === v ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setView(v)}
                  className="capitalize"
                >
                  {v === 'day' && <Clock className="h-4 w-4 mr-2" />}
                  {v === 'week' && <CalendarDays className="h-4 w-4 mr-2" />}
                  {v === 'month' && <CalendarIcon className="h-4 w-4 mr-2" />}
                  {v === 'day' ? 'Jour' : v === 'week' ? 'Semaine' : 'Mois'}
                </Button>
              ))}
            </div>

            {/* Date Navigation */}
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" onClick={handlePrevious}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={handleToday}>
                Aujourd'hui
              </Button>
              <Button variant="outline" size="icon" onClick={handleNext}>
                <ChevronRight className="h-4 w-4" />
              </Button>
              <Input
                type="date"
                value={formatDate(currentDate)}
                onChange={handleDateChange}
                className="w-40"
              />
            </div>

            {/* Filters */}
            <div className="flex items-center gap-2 ml-auto">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <Select value={barberFilter} onValueChange={setBarberFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Coiffeur" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous</SelectItem>
                    {barbers.map(barber => (
                      <SelectItem key={barber} value={barber}>{barber}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Statut" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous</SelectItem>
                    <SelectItem value="pending">En attente</SelectItem>
                    <SelectItem value="confirmed">Confirmé</SelectItem>
                    <SelectItem value="completed">Terminé</SelectItem>
                    <SelectItem value="cancelled">Annulé</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Calendar Views */}
      <Card className="border-border bg-card">
        <CardContent className="p-0">
          {view === 'day' && (
            <DayView
              date={currentDate}
              appointments={filteredAppointments}
              timeSlots={timeSlots}
              unavailablePeriods={unavailablePeriods}
              onTimeSlotClick={handleTimeSlotClick}
              onAppointmentClick={handleAppointmentClick}
              showCurrentTime={isCurrentTimeInView()}
              currentTimePosition={getCurrentTimePosition()}
            />
          )}
          {view === 'week' && (
            <WeekView
              weekDays={getWeekDays(currentDate)}
              appointments={filteredAppointments}
              timeSlots={timeSlots}
              unavailablePeriods={unavailablePeriods}
              onTimeSlotClick={handleTimeSlotClick}
              onAppointmentClick={handleAppointmentClick}
            />
          )}
          {view === 'month' && (
            <MonthView
              days={getMonthDays(currentDate)}
              appointments={filteredAppointments}
              currentDate={currentDate}
              onDateClick={(date) => {
                setCurrentDate(date);
                setView('day');
              }}
              onAppointmentClick={handleAppointmentClick}
            />
          )}
        </CardContent>
      </Card>

      {/* Appointment Details Drawer */}
      <Sheet open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <SheetContent className="w-full md:w-[500px] overflow-y-auto">
          {selectedAppointment && (
            <>
              <SheetHeader>
                <SheetTitle>Détails du rendez-vous</SheetTitle>
                <SheetDescription>
                  Référence: {selectedAppointment.reference}
                </SheetDescription>
              </SheetHeader>
              <div className="space-y-6 py-6">
                <div className="space-y-3">
                  <h3 className="font-semibold text-foreground flex items-center gap-2">
                    <User className="h-4 w-4" />
                    Client
                  </h3>
                  <div className="pl-6 space-y-2">
                    <p className="text-foreground">{selectedAppointment.customerName}</p>
                    <p className="text-muted-foreground">{selectedAppointment.customerPhone}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <h3 className="font-semibold text-foreground flex items-center gap-2">
                    <Scissors className="h-4 w-4" />
                    Service
                  </h3>
                  <div className="pl-6 space-y-2">
                    <p className="text-foreground">{selectedAppointment.service}</p>
                    <p className="text-muted-foreground">Durée: {selectedAppointment.duration} min</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <h3 className="font-semibold text-foreground flex items-center gap-2">
                    <CalendarIcon className="h-4 w-4" />
                    Rendez-vous
                  </h3>
                  <div className="pl-6 space-y-2">
                    <p className="text-foreground">
                      {new Date(selectedAppointment.date).toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                    <p className="text-foreground">Heure: {selectedAppointment.time}</p>
                    <p className="text-muted-foreground">Coiffeur: {selectedAppointment.barber}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <h3 className="font-semibold text-foreground">Statut</h3>
                  <div className="pl-6">
                    <Badge variant="outline" className={getStatusColor(selectedAppointment.status)}>
                      {getStatusLabel(selectedAppointment.status)}
                    </Badge>
                  </div>
                </div>
                <div className="flex gap-2 pt-4 border-t">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => handleWhatsAppContact(selectedAppointment.customerPhone)}
                  >
                    WhatsApp
                  </Button>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      {/* Create Appointment Dialog */}
      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Nouveau rendez-vous</DialogTitle>
            <DialogDescription>
              {selectedTimeSlot && `Créer pour le ${new Date(selectedTimeSlot.date).toLocaleDateString('fr-FR')} à ${selectedTimeSlot.time}`}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="customerName">Nom du client</Label>
              <Input id="customerName" placeholder="Nom complet" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="customerPhone">Téléphone</Label>
              <Input id="customerPhone" placeholder="+216 XX XXX XXX" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="service">Service</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner un service" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Coupe Classique - 25 DT</SelectItem>
                  <SelectItem value="2">Coupe Moderne - 35 DT</SelectItem>
                  <SelectItem value="3">Coupe Premium - 45 DT</SelectItem>
                  <SelectItem value="4">Taillage de Barbe - 20 DT</SelectItem>
                  <SelectItem value="5">Soin Barbe Complet - 35 DT</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="barber">Coiffeur</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner un coiffeur" />
                </SelectTrigger>
                <SelectContent>
                  {barbers.map(barber => (
                    <SelectItem key={barber} value={barber}>{barber}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
              Annuler
            </Button>
            <Button onClick={() => setIsCreateOpen(false)}>
              Créer le rendez-vous
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Day View Component
function DayView({
  date,
  appointments,
  timeSlots,
  unavailablePeriods,
  onTimeSlotClick,
  onAppointmentClick,
  showCurrentTime,
  currentTimePosition,
}: {
  date: Date;
  appointments: Appointment[];
  timeSlots: string[];
  unavailablePeriods: { start: string; end: string; label: string }[];
  onTimeSlotClick: (date: string, time: string) => void;
  onAppointmentClick: (appointment: Appointment) => void;
  showCurrentTime: boolean;
  currentTimePosition: number;
}) {
  const dateStr = date.toISOString().split('T')[0];
  const dayAppointments = appointments.filter(a => a.date === dateStr);

  function timeToMinutes(time: string): number {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  }

  function isUnavailable(time: string): boolean {
    const minutes = timeToMinutes(time);
    return unavailablePeriods.some(period => {
      const start = timeToMinutes(period.start);
      const end = timeToMinutes(period.end);
      return minutes >= start && minutes < end;
    });
  }

  function getUnavailableLabel(time: string): string | null {
    const minutes = timeToMinutes(time);
    for (const period of unavailablePeriods) {
      const start = timeToMinutes(period.start);
      const end = timeToMinutes(period.end);
      if (minutes >= start && minutes < end) {
        return period.label;
      }
    }
    return null;
  }

  function hasAppointmentAtTime(time: string): Appointment | null {
    return dayAppointments.find(a => a.time === time) || null;
  }

  return (
    <div className="h-[calc(100vh-300px)] overflow-y-auto">
      <div className="min-w-[600px]">
        {/* Header */}
        <div className="sticky top-0 bg-background border-b p-4 z-10">
          <h2 className="text-xl font-semibold">
            {date.toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </h2>
        </div>

        {/* Time Slots */}
        <div className="relative">
          {timeSlots.map((time) => {
            const appointment = hasAppointmentAtTime(time);
            const unavailable = isUnavailable(time);
            const unavailableLabel = getUnavailableLabel(time);

            return (
              <div
                key={time}
                className={`flex border-b min-h-[60px] cursor-pointer transition-colors ${
                  unavailable ? 'bg-red-500/5' : 'hover:bg-muted/50'
                }`}
                onClick={() => !unavailable && !appointment && onTimeSlotClick(dateStr, time)}
              >
                <div className="w-20 p-3 text-sm text-muted-foreground border-r flex-shrink-0">
                  {time}
                </div>
                <div className="flex-1 p-2 relative">
                  {unavailable && (
                    <div className="absolute inset-2 bg-red-500/10 border border-red-500/20 rounded flex items-center justify-center">
                      <span className="text-sm text-red-500">{unavailableLabel}</span>
                    </div>
                  )}
                  {appointment && (
                    <div
                      className={`p-2 rounded border cursor-pointer hover:opacity-80 ${getStatusColor(appointment.status)}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onAppointmentClick(appointment);
                      }}
                    >
                      <div className="font-medium text-sm">{appointment.customerName}</div>
                      <div className="text-xs opacity-80">{appointment.service}</div>
                      <div className="text-xs opacity-60">{appointment.barber} • {appointment.duration} min</div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* Current Time Indicator */}
          {showCurrentTime && (
            <div
              className="absolute left-0 right-0 border-t-2 border-primary z-20 pointer-events-none"
              style={{ top: `${(currentTimePosition / (19 * 60)) * 100}%` }}
            >
              <div className="absolute left-0 -top-2.5 w-3 h-3 bg-primary rounded-full" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Week View Component
function WeekView({
  weekDays,
  appointments,
  timeSlots,
  unavailablePeriods,
  onTimeSlotClick,
  onAppointmentClick,
}: {
  weekDays: Date[];
  appointments: Appointment[];
  timeSlots: string[];
  unavailablePeriods: { start: string; end: string; label: string }[];
  onTimeSlotClick: (date: string, time: string) => void;
  onAppointmentClick: (appointment: Appointment) => void;
}) {
  function timeToMinutes(time: string): number {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  }

  function isUnavailable(time: string): boolean {
    const minutes = timeToMinutes(time);
    return unavailablePeriods.some(period => {
      const start = timeToMinutes(period.start);
      const end = timeToMinutes(period.end);
      return minutes >= start && minutes < end;
    });
  }

  function getAppointmentsForDate(dateStr: string): Appointment[] {
    return appointments.filter(a => a.date === dateStr);
  }

  function hasAppointmentAtTime(dateStr: string, time: string): Appointment | null {
    return appointments.find(a => a.date === dateStr && a.time === time) || null;
  }

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="h-[calc(100vh-300px)] overflow-auto">
      <div className="min-w-[800px]">
        {/* Header */}
        <div className="sticky top-0 bg-background border-b z-10">
          <div className="grid grid-cols-8 divide-x">
            <div className="p-3 text-center text-sm text-muted-foreground">Heure</div>
            {weekDays.map((day) => {
              const dateStr = day.toISOString().split('T')[0];
              const isToday = dateStr === today;
              return (
                <div key={dateStr} className={`p-3 text-center ${isToday ? 'bg-primary/10' : ''}`}>
                  <div className="text-xs text-muted-foreground">
                    {day.toLocaleDateString('fr-FR', { weekday: 'short' })}
                  </div>
                  <div className={`text-lg font-semibold ${isToday ? 'text-primary' : ''}`}>
                    {day.getDate()}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Time Grid */}
        <div className="relative">
          {timeSlots.map((time) => (
            <div key={time} className="grid grid-cols-8 divide-x border-b">
              <div className="p-2 text-sm text-muted-foreground text-center">{time}</div>
              {weekDays.map((day) => {
                const dateStr = day.toISOString().split('T')[0];
                const appointment = hasAppointmentAtTime(dateStr, time);
                const unavailable = isUnavailable(time);
                const isToday = dateStr === today;

                return (
                  <div
                    key={dateStr}
                    className={`min-h-[50px] p-1 cursor-pointer transition-colors ${
                      isToday ? 'bg-primary/5' : ''
                    } ${unavailable ? 'bg-red-500/5' : 'hover:bg-muted/50'}`}
                    onClick={() => !unavailable && !appointment && onTimeSlotClick(dateStr, time)}
                  >
                    {unavailable && (
                      <div className="h-full w-full bg-red-500/10 border border-red-500/20 rounded flex items-center justify-center">
                        <span className="text-xs text-red-500">Fermé</span>
                      </div>
                    )}
                    {appointment && (
                      <div
                        className={`p-1 rounded text-xs cursor-pointer hover:opacity-80 ${getStatusColor(appointment.status)}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onAppointmentClick(appointment);
                        }}
                      >
                        <div className="font-medium truncate">{appointment.customerName}</div>
                        <div className="opacity-80 truncate">{appointment.service}</div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Month View Component
function MonthView({
  days,
  appointments,
  currentDate,
  onDateClick,
  onAppointmentClick,
}: {
  days: Date[];
  appointments: Appointment[];
  currentDate: Date;
  onDateClick: (date: Date) => void;
  onAppointmentClick: (appointment: Appointment) => void;
}) {
  const today = new Date().toISOString().split('T')[0];
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  function getAppointmentsForDate(date: Date): Appointment[] {
    const dateStr = date.toISOString().split('T')[0];
    return appointments.filter(a => a.date === dateStr);
  }

  function isCurrentMonth(date: Date): boolean {
    return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
  }

  return (
    <div className="p-4">
      {/* Day Headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map((day) => (
          <div key={day} className="text-center text-sm font-medium text-muted-foreground p-2">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((date) => {
          const dateStr = date.toISOString().split('T')[0];
          const isToday = dateStr === today;
          const isCurrent = isCurrentMonth(date);
          const dayAppointments = getAppointmentsForDate(date);

          return (
            <div
              key={dateStr}
              className={`min-h-[100px] p-2 border rounded cursor-pointer transition-colors ${
                isCurrent ? 'bg-card' : 'bg-muted/30'
              } ${isToday ? 'border-primary' : 'border-border'} hover:border-primary/50`}
              onClick={() => onDateClick(date)}
            >
              <div className={`text-sm font-medium mb-1 ${isCurrent ? '' : 'text-muted-foreground'}`}>
                {date.getDate()}
              </div>
              <div className="space-y-1">
                {dayAppointments.slice(0, 3).map((appointment) => (
                  <div
                    key={appointment.id}
                    className={`text-xs p-1 rounded truncate cursor-pointer hover:opacity-80 ${getStatusColor(appointment.status)}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onAppointmentClick(appointment);
                    }}
                  >
                    {appointment.time} {appointment.customerName}
                  </div>
                ))}
                {dayAppointments.length > 3 && (
                  <div className="text-xs text-muted-foreground">
                    +{dayAppointments.length - 3} autres
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function getStatusColor(status: AppointmentStatus): string {
  switch (status) {
    case 'pending': return 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30';
    case 'confirmed': return 'bg-green-500/20 text-green-500 border-green-500/30';
    case 'completed': return 'bg-blue-500/20 text-blue-500 border-blue-500/30';
    case 'cancelled': return 'bg-red-500/20 text-red-500 border-red-500/30';
    case 'no-show': return 'bg-orange-500/20 text-orange-500 border-orange-500/30';
    default: return 'bg-gray-500/20 text-gray-500 border-gray-500/30';
  }
}
