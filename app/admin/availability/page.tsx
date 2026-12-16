'use client';

import { useI18n } from '@/lib/i18n/context';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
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
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import {
  Clock,
  Calendar,
  Plus,
  Trash2,
  Edit,
  Coffee,
  XCircle,
  CheckCircle,
  AlertTriangle,
  Settings,
  Users,
  MapPin,
  Globe,
} from 'lucide-react';
import { useState } from 'react';

type WorkingDay = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

interface DaySchedule {
  enabled: boolean;
  openTime: string;
  closeTime: string;
  breakStart?: string;
  breakEnd?: string;
}

interface Holiday {
  id: string;
  name: string;
  date: string;
  description?: string;
}

interface BlockedSlot {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  reason: string;
}

export default function AdminAvailabilityPage() {
  const { t } = useI18n();
  
  const [selectedEmployee, setSelectedEmployee] = useState<string>('all');
  const [isHolidayDialogOpen, setIsHolidayDialogOpen] = useState(false);
  const [isBlockedSlotDialogOpen, setIsBlockedSlotDialogOpen] = useState(false);
  const [isSettingsDialogOpen, setIsSettingsDialogOpen] = useState(false);

  // Demo weekly schedule
  const [weeklySchedule, setWeeklySchedule] = useState<Record<WorkingDay, DaySchedule>>({
    monday: { enabled: true, openTime: '08:00', closeTime: '19:00', breakStart: '12:00', breakEnd: '14:00' },
    tuesday: { enabled: true, openTime: '08:00', closeTime: '19:00', breakStart: '12:00', breakEnd: '14:00' },
    wednesday: { enabled: true, openTime: '08:00', closeTime: '19:00', breakStart: '12:00', breakEnd: '14:00' },
    thursday: { enabled: true, openTime: '08:00', closeTime: '19:00', breakStart: '12:00', breakEnd: '14:00' },
    friday: { enabled: true, openTime: '08:00', closeTime: '19:00', breakStart: '12:00', breakEnd: '14:00' },
    saturday: { enabled: true, openTime: '08:00', closeTime: '19:00', breakStart: '12:00', breakEnd: '14:00' },
    sunday: { enabled: false, openTime: '08:00', closeTime: '19:00' },
  });

  // Demo holidays
  const [holidays, setHolidays] = useState<Holiday[]>([
    { id: '1', name: 'Jour de l\'Indépendance', date: '2025-03-20', description: 'Fête nationale' },
    { id: '2', name: 'Fête du Travail', date: '2025-05-01', description: 'Jour férié' },
    { id: '3', name: 'Aïd al-Fitr', date: '2025-04-10', description: 'Fête religieuse' },
  ]);

  // Demo blocked slots
  const [blockedSlots, setBlockedSlots] = useState<BlockedSlot[]>([
    { id: '1', date: '2025-01-15', startTime: '10:00', endTime: '12:00', reason: 'Maintenance' },
  ]);

  // Demo booking constraints
  const [bookingConstraints, setBookingConstraints] = useState({
    bufferTime: 15, // minutes between appointments
    minAdvanceBooking: 1, // hours minimum
    maxAdvanceBooking: 30, // days maximum
    timezone: 'Africa/Tunis',
  });

  const employees = [
    { value: 'all', label: 'Tous les coiffeurs' },
    { value: '1', label: 'Ahmed Ben Ali' },
    { value: '2', label: 'Karim Tounsi' },
    { value: '3', label: 'Youssef Hammami' },
    { value: '4', label: 'Mohamed Kaddour' },
  ];

  const daysOfWeek = [
    { value: 'monday' as WorkingDay, label: 'Lundi', short: 'Lun' },
    { value: 'tuesday' as WorkingDay, label: 'Mardi', short: 'Mar' },
    { value: 'wednesday' as WorkingDay, label: 'Mercredi', short: 'Mer' },
    { value: 'thursday' as WorkingDay, label: 'Jeudi', short: 'Jeu' },
    { value: 'friday' as WorkingDay, label: 'Vendredi', short: 'Ven' },
    { value: 'saturday' as WorkingDay, label: 'Samedi', short: 'Sam' },
    { value: 'sunday' as WorkingDay, label: 'Dimanche', short: 'Dim' },
  ];

  const handleDayToggle = (day: WorkingDay) => {
    setWeeklySchedule(prev => ({
      ...prev,
      [day]: { ...prev[day], enabled: !prev[day].enabled }
    }));
  };

  const handleTimeChange = (day: WorkingDay, field: keyof DaySchedule, value: string) => {
    setWeeklySchedule(prev => ({
      ...prev,
      [day]: { ...prev[day], [field]: value }
    }));
  };

  const handleDeleteHoliday = (id: string) => {
    setHolidays(holidays.filter(h => h.id !== id));
  };

  const handleDeleteBlockedSlot = (id: string) => {
    setBlockedSlots(blockedSlots.filter(s => s.id !== id));
  };

  const enabledDays = Object.values(weeklySchedule).filter(d => d.enabled).length;
  const totalHoursPerDay = Object.values(weeklySchedule).reduce((sum, day) => {
    if (!day.enabled) return sum;
    const [openH, openM] = day.openTime.split(':').map(Number);
    const [closeH, closeM] = day.closeTime.split(':').map(Number);
    let hours = closeH - openH + (closeM - openM) / 60;
    if (day.breakStart && day.breakEnd) {
      const [breakStartH, breakStartM] = day.breakStart.split(':').map(Number);
      const [breakEndH, breakEndM] = day.breakEnd.split(':').map(Number);
      hours -= (breakEndH - breakStartH + (breakEndM - breakStartM) / 60);
    }
    return sum + hours;
  }, 0);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Horaires de travail</h1>
          <p className="text-muted-foreground mt-1">Gérez vos horaires d'ouverture et disponibilités</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setIsSettingsDialogOpen(true)}>
            <Settings className="mr-2 h-4 w-4" />
            Paramètres
          </Button>
          <Button onClick={() => setIsHolidayDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Ajouter un jour férié
          </Button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Jours ouverts</p>
                <p className="text-2xl font-bold text-foreground">{enabledDays}/7</p>
              </div>
              <Calendar className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Heures/semaine</p>
                <p className="text-2xl font-bold text-foreground">{totalHoursPerDay.toFixed(1)}h</p>
              </div>
              <Clock className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Jours fériés</p>
                <p className="text-2xl font-bold text-orange-500">{holidays.length}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Employee Filter */}
      <Card className="border-border bg-card">
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <Users className="h-5 w-5 text-muted-foreground" />
            <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
              <SelectTrigger className="w-full md:w-[300px]">
                <SelectValue placeholder="Sélectionner un coiffeur" />
              </SelectTrigger>
              <SelectContent>
                {employees.map(emp => (
                  <SelectItem key={emp.value} value={emp.value}>{emp.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Weekly Schedule */}
      <Card className="border-border bg-card">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">Horaires hebdomadaires</h3>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Globe className="h-4 w-4" />
              <span>{bookingConstraints.timezone}</span>
            </div>
          </div>
          
          <div className="space-y-4">
            {daysOfWeek.map((day) => {
              const schedule = weeklySchedule[day.value];
              return (
                <div key={day.value} className="flex items-center gap-4 p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="w-24">
                    <p className="font-medium text-foreground">{day.label}</p>
                    <p className="text-xs text-muted-foreground">{day.short}</p>
                  </div>
                  
                  <Switch
                    checked={schedule.enabled}
                    onCheckedChange={() => handleDayToggle(day.value)}
                  />
                  
                  {schedule.enabled ? (
                    <div className="flex items-center gap-4 flex-1">
                      <div className="flex items-center gap-2">
                        <Label className="text-sm text-muted-foreground">Ouverture</Label>
                        <Input
                          type="time"
                          value={schedule.openTime}
                          onChange={(e) => handleTimeChange(day.value, 'openTime', e.target.value)}
                          className="w-28"
                        />
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Label className="text-sm text-muted-foreground">Fermeture</Label>
                        <Input
                          type="time"
                          value={schedule.closeTime}
                          onChange={(e) => handleTimeChange(day.value, 'closeTime', e.target.value)}
                          className="w-28"
                        />
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Coffee className="h-4 w-4 text-muted-foreground" />
                        <Input
                          type="time"
                          value={schedule.breakStart || ''}
                          onChange={(e) => handleTimeChange(day.value, 'breakStart', e.target.value)}
                          placeholder="Pause début"
                          className="w-28"
                        />
                        <span className="text-muted-foreground">-</span>
                        <Input
                          type="time"
                          value={schedule.breakEnd || ''}
                          onChange={(e) => handleTimeChange(day.value, 'breakEnd', e.target.value)}
                          placeholder="Pause fin"
                          className="w-28"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="flex-1 text-sm text-muted-foreground">
                      Fermé
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Holidays */}
      <Card className="border-border bg-card">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">Jours fériés et fermetures exceptionnelles</h3>
            <Button variant="outline" size="sm" onClick={() => setIsHolidayDialogOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Ajouter
            </Button>
          </div>
          
          {holidays.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Calendar className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>Aucun jour férié configuré</p>
            </div>
          ) : (
            <div className="space-y-3">
              {holidays.map((holiday) => (
                <div key={holiday.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-orange-500/10 flex items-center justify-center">
                      <AlertTriangle className="h-5 w-5 text-orange-500" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{holiday.name}</p>
                      <p className="text-sm text-muted-foreground">{holiday.date} • {holiday.description}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => handleDeleteHoliday(holiday.id)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Blocked Time Slots */}
      <Card className="border-border bg-card">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">Créneaux bloqués</h3>
            <Button variant="outline" size="sm" onClick={() => setIsBlockedSlotDialogOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Ajouter
            </Button>
          </div>
          
          {blockedSlots.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <XCircle className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>Aucun créneau bloqué</p>
            </div>
          ) : (
            <div className="space-y-3">
              {blockedSlots.map((slot) => (
                <div key={slot.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-red-500/10 flex items-center justify-center">
                      <XCircle className="h-5 w-5 text-red-500" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{slot.date}</p>
                      <p className="text-sm text-muted-foreground">{slot.startTime} - {slot.endTime} • {slot.reason}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => handleDeleteBlockedSlot(slot.id)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add Holiday Dialog */}
      <Dialog open={isHolidayDialogOpen} onOpenChange={setIsHolidayDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Ajouter un jour férié</DialogTitle>
            <DialogDescription>
              Configurez une fermeture exceptionnelle
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="holidayName">Nom</Label>
              <Input id="holidayName" placeholder="Jour de l'Indépendance" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="holidayDate">Date</Label>
              <Input id="holidayDate" type="date" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="holidayDescription">Description (optionnel)</Label>
              <Textarea
                id="holidayDescription"
                placeholder="Description du jour férié..."
                rows={2}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsHolidayDialogOpen(false)}>
              Annuler
            </Button>
            <Button onClick={() => setIsHolidayDialogOpen(false)}>
              Ajouter
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Blocked Slot Dialog */}
      <Dialog open={isBlockedSlotDialogOpen} onOpenChange={setIsBlockedSlotDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Bloquer un créneau</DialogTitle>
            <DialogDescription>
              Bloquez une plage horaire spécifique
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="blockDate">Date</Label>
              <Input id="blockDate" type="date" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="blockStartTime">Heure de début</Label>
                <Input id="blockStartTime" type="time" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="blockEndTime">Heure de fin</Label>
                <Input id="blockEndTime" type="time" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="blockReason">Raison</Label>
              <Input id="blockReason" placeholder="Maintenance, événement, etc." />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsBlockedSlotDialogOpen(false)}>
              Annuler
            </Button>
            <Button onClick={() => setIsBlockedSlotDialogOpen(false)}>
              Bloquer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Settings Dialog */}
      <Dialog open={isSettingsDialogOpen} onOpenChange={setIsSettingsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Paramètres de réservation</DialogTitle>
            <DialogDescription>
              Configurez les contraintes de réservation
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="bufferTime">Temps de tampon (minutes)</Label>
              <Input
                id="bufferTime"
                type="number"
                defaultValue={bookingConstraints.bufferTime}
                placeholder="15"
              />
              <p className="text-xs text-muted-foreground">Temps minimum entre deux rendez-vous</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="minAdvance">Réservation minimum à l'avance (heures)</Label>
              <Input
                id="minAdvance"
                type="number"
                defaultValue={bookingConstraints.minAdvanceBooking}
                placeholder="1"
              />
              <p className="text-xs text-muted-foreground">Délai minimum avant un rendez-vous</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="maxAdvance">Réservation maximum à l'avance (jours)</Label>
              <Input
                id="maxAdvance"
                type="number"
                defaultValue={bookingConstraints.maxAdvanceBooking}
                placeholder="30"
              />
              <p className="text-xs text-muted-foreground">Délai maximum pour réserver à l'avance</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="timezone">Fuseau horaire</Label>
              <Select defaultValue={bookingConstraints.timezone}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Africa/Tunis">Africa/Tunis</SelectItem>
                  <SelectItem value="Europe/Paris">Europe/Paris</SelectItem>
                  <SelectItem value="UTC">UTC</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsSettingsDialogOpen(false)}>
              Annuler
            </Button>
            <Button onClick={() => setIsSettingsDialogOpen(false)}>
              Enregistrer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
