"'use client';

import { useI18n } from '@/lib/i18n/context';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Settings as SettingsIcon,
  Building2,
  Phone,
  Mail,
  MapPin,
  Globe,
  Clock,
  Bell,
  Users,
  Languages,
  Shield,
  Palette,
  Save,
  Instagram,
  Facebook,
  Calendar,
  Lock,
  Eye,
  EyeOff,
} from 'lucide-react';
import { useState } from 'react';

interface BusinessProfile {
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  slogan: string;
  sloganAr: string;
  currency: string;
  timezone: string;
}

interface ContactInfo {
  phone: string;
  whatsapp: string;
  email?: string;
  instagram: string;
  facebook?: string;
  mapLink1: string;
  mapLink2: string;
}

interface BookingRules {
  advanceBookingMin: number;
  advanceBookingMax: number;
  cancellationDeadline: number;
  reschedulingDeadline: number;
  requireDeposit: boolean;
  depositAmount?: number;
  allowOnlineBooking: boolean;
}

interface WorkingHours {
  monday: { enabled: boolean; open: string; close: string; breakStart?: string; breakEnd?: string };
  tuesday: { enabled: boolean; open: string; close: string; breakStart?: string; breakEnd?: string };
  wednesday: { enabled: boolean; open: string; close: string; breakStart?: string; breakEnd?: string };
  thursday: { enabled: boolean; open: string; close: string; breakStart?: string; breakEnd?: string };
  friday: { enabled: boolean; open: string; close: string; breakStart?: string; breakEnd?: string };
  saturday: { enabled: boolean; open: string; close: string; breakStart?: string; breakEnd?: string };
  sunday: { enabled: boolean; open: string; close: string; breakStart?: string; breakEnd?: string };
}

interface NotificationSettings {
  whatsappEnabled: boolean;
  emailEnabled: boolean;
  newBookingAlerts: boolean;
  cancellationAlerts: boolean;
  reschedulingAlerts: boolean;
}

interface StaffPermissions {
  allowManageAppointments: boolean;
  allowManageCustomers: boolean;
  allowViewReports: boolean;
  allowEditServices: boolean;
}

interface LanguageSettings {
  defaultLanguage: string;
  availableLanguages: string[];
}

interface SecuritySettings {
  twoFactorEnabled: boolean;
  sessionTimeout: number;
  passwordMinLength: number;
}

interface ThemeSettings {
  theme: 'light' | 'dark' | 'system';
  accentColor: string;
}

export default function AdminSettingsPage() {
  const { t } = useI18n();

  // Business Profile
  const [businessProfile, setBusinessProfile] = useState<BusinessProfile>({
    name: 'VIP Salon de Coiff',
    nameAr: 'صالون الحلاقة VIP',
    description: 'Salon de coiffure professionnel',
    descriptionAr: 'صالون حلاقة احترافي',
    slogan: 'Votre style, notre passion',
    sloganAr: 'أسلوبك، شغفنا',
    currency: 'TND',
    timezone: 'Africa/Tunis',
  });

  // Contact Info
  const [contactInfo, setContactInfo] = useState<ContactInfo>({
    phone: '+216 53990412',
    whatsapp: '+216 53990412',
    email: '',
    instagram: 'https://www.instagram.com/vip_salon_de_coiff',
    facebook: '',
    mapLink1: 'https://maps.app.goo.gl/VAbMZhQwdAMBX8pN7',
    mapLink2: 'https://maps.app.goo.gl/qo7pPx7ts7y8RhjD7?g_st=ic',
  });

  // Booking Rules
  const [bookingRules, setBookingRules] = useState<BookingRules>({
    advanceBookingMin: 1,
    advanceBookingMax: 30,
    cancellationDeadline: 24,
    reschedulingDeadline: 24,
    requireDeposit: false,
    depositAmount: 0,
    allowOnlineBooking: true,
  });

  // Working Hours
  const [workingHours, setWorkingHours] = useState<WorkingHours>({
    monday: { enabled: true, open: '09:00', close: '19:00' },
    tuesday: { enabled: true, open: '09:00', close: '19:00' },
    wednesday: { enabled: true, open: '09:00', close: '19:00' },
    thursday: { enabled: true, open: '09:00', close: '19:00' },
    friday: { enabled: true, open: '09:00', close: '19:00' },
    saturday: { enabled: true, open: '09:00', close: '18:00' },
    sunday: { enabled: false, open: '09:00', close: '17:00' },
  });

  // Notification Settings
  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>({
    whatsappEnabled: true,
    emailEnabled: false,
    newBookingAlerts: true,
    cancellationAlerts: true,
    reschedulingAlerts: true,
  });

  // Staff Permissions
  const [staffPermissions, setStaffPermissions] = useState<StaffPermissions>({
    allowManageAppointments: false,
    allowManageCustomers: false,
    allowViewReports: false,
    allowEditServices: false,
  });

  // Language Settings
  const [languageSettings, setLanguageSettings] = useState<LanguageSettings>({
    defaultLanguage: 'fr',
    availableLanguages: ['fr', 'ar'],
  });

  // Security Settings
  const [securitySettings, setSecuritySettings] = useState<SecuritySettings>({
    twoFactorEnabled: false,
    sessionTimeout: 60,
    passwordMinLength: 8,
  });

  // Theme Settings
  const [themeSettings, setThemeSettings] = useState<ThemeSettings>({
    theme: 'system',
    accentColor: 'gold',
  });

  const handleSave = () => {
    console.log('Saving settings...');
  };

  const days = [
    { key: 'monday', label: 'Lundi' },
    { key: 'tuesday', label: 'Mardi' },
    { key: 'wednesday', label: 'Mercredi' },
    { key: 'thursday', label: 'Jeudi' },
    { key: 'friday', label: 'Vendredi' },
    { key: 'saturday', label: 'Samedi' },
    { key: 'sunday', label: 'Dimanche' },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Paramètres</h1>
          <p className="text-muted-foreground mt-1">Configurez votre salon</p>
        </div>
        <Button onClick={handleSave} className="bg-primary hover:bg-primary/90">
          <Save className="mr-2 h-4 w-4" />
          Enregistrer
        </Button>
      </div>

      {/* Settings Tabs */}
      <Tabs defaultValue="profile" className="space-y-4">
        <TabsList className="grid grid-cols-3 lg:grid-cols-9 w-full">
          <TabsTrigger value="profile">Profil</TabsTrigger>
          <TabsTrigger value="contact">Contact</TabsTrigger>
          <TabsTrigger value="booking">Réservation</TabsTrigger>
          <TabsTrigger value="hours">Horaires</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="staff">Équipe</TabsTrigger>
          <TabsTrigger value="language">Langue</TabsTrigger>
          <TabsTrigger value="security">Sécurité</TabsTrigger>
          <TabsTrigger value="theme">Thème</TabsTrigger>
        </TabsList>

        {/* Business Profile Tab */}
        <TabsContent value="profile" className="space-y-4">
          <Card className="border-border bg-card">
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center gap-3 mb-4">
                <Building2 className="h-6 w-6 text-primary" />
                <h3 className="font-semibold text-foreground">Profil de l'entreprise</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="businessName">Nom de l'entreprise</Label>
                  <Input
                    id="businessName"
                    value={businessProfile.name}
                    onChange={(e) => setBusinessProfile({ ...businessProfile, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="businessNameAr">Nom de l'entreprise (Arabe)</Label>
                  <Input
                    id="businessNameAr"
                    value={businessProfile.nameAr}
                    onChange={(e) => setBusinessProfile({ ...businessProfile, nameAr: e.target.value })}
                    dir="rtl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={businessProfile.description}
                    onChange={(e) => setBusinessProfile({ ...businessProfile, description: e.target.value })}
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="descriptionAr">Description (Arabe)</Label>
                  <Textarea
                    id="descriptionAr"
                    value={businessProfile.descriptionAr}
                    onChange={(e) => setBusinessProfile({ ...businessProfile, descriptionAr: e.target.value })}
                    rows={3}
                    dir="rtl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="slogan">Slogan</Label>
                  <Input
                    id="slogan"
                    value={businessProfile.slogan}
                    onChange={(e) => setBusinessProfile({ ...businessProfile, slogan: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sloganAr">Slogan (Arabe)</Label>
                  <Input
                    id="sloganAr"
                    value={businessProfile.sloganAr}
                    onChange={(e) => setBusinessProfile({ ...businessProfile, sloganAr: e.target.value })}
                    dir="rtl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="currency">Devise</Label>
                  <Select value={businessProfile.currency} onValueChange={(value) => setBusinessProfile({ ...businessProfile, currency: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="TND">TND - Dinar Tunisien</SelectItem>
                      <SelectItem value="USD">USD - Dollar Américain</SelectItem>
                      <SelectItem value="EUR">EUR - Euro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timezone">Fuseau horaire</Label>
                  <Select value={businessProfile.timezone} onValueChange={(value) => setBusinessProfile({ ...businessProfile, timezone: value })}>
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
            </CardContent>
          </Card>
        </TabsContent>

        {/* Contact Information Tab */}
        <TabsContent value="contact" className="space-y-4">
          <Card className="border-border bg-card">
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center gap-3 mb-4">
                <Phone className="h-6 w-6 text-primary" />
                <h3 className="font-semibold text-foreground">Informations de contact</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Téléphone</Label>
                  <Input
                    id="phone"
                    value={contactInfo.phone}
                    onChange={(e) => setContactInfo({ ...contactInfo, phone: e.target.value })}
                    placeholder="+216 53990412"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="whatsapp">WhatsApp</Label>
                  <Input
                    id="whatsapp"
                    value={contactInfo.whatsapp}
                    onChange={(e) => setContactInfo({ ...contactInfo, whatsapp: e.target.value })}
                    placeholder="+216 53990412"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email (optionnel)</Label>
                <Input
                  id="email"
                  type="email"
                  value={contactInfo.email || ''}
                  onChange={(e) => setContactInfo({ ...contactInfo, email: e.target.value })}
                  placeholder="votre@email.com"
                />
                <p className="text-xs text-muted-foreground">Laissez vide si vous ne souhaitez pas afficher d'email public</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="instagram">Instagram</Label>
                  <div className="relative">
                    <Instagram className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="instagram"
                      value={contactInfo.instagram}
                      onChange={(e) => setContactInfo({ ...contactInfo, instagram: e.target.value })}
                      className="pl-9"
                      placeholder="https://www.instagram.com/vip_salon_de_coiff"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="facebook">Facebook (optionnel)</Label>
                  <div className="relative">
                    <Facebook className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="facebook"
                      value={contactInfo.facebook || ''}
                      onChange={(e) => setContactInfo({ ...contactInfo, facebook: e.target.value })}
                      className="pl-9"
                      placeholder="https://www.facebook.com/vip_salon_de_coiff"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <MapPin className="h-6 w-6 text-primary" />
                  <h4 className="font-semibold text-foreground">Google Maps</h4>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="mapLink1">Lien Google Maps 1</Label>
                  <Input
                    id="mapLink1"
                    value={contactInfo.mapLink1}
                    onChange={(e) => setContactInfo({ ...contactInfo, mapLink1: e.target.value })}
                    placeholder="https://maps.app.goo.gl/..."
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="mapLink2">Lien Google Maps 2 (optionnel)</Label>
                  <Input
                    id="mapLink2"
                    value={contactInfo.mapLink2}
                    onChange={(e) => setContactInfo({ ...contactInfo, mapLink2: e.target.value })}
                    placeholder="https://maps.app.goo.gl/..."
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Booking Rules Tab */}
        <TabsContent value="booking" className="space-y-4">
          <Card className="border-border bg-card">
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center gap-3 mb-4">
                <Calendar className="h-6 w-6 text-primary" />
                <h3 className="font-semibold text-foreground">Règles de réservation</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="advanceMin">Réservation à l'avance (min) - jours</Label>
                  <Input
                    id="advanceMin"
                    type="number"
                    value={bookingRules.advanceBookingMin}
                    onChange={(e) => setBookingRules({ ...bookingRules, advanceBookingMin: parseInt(e.target.value) || 0 })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="advanceMax">Réservation à l'avance (max) - jours</Label>
                  <Input
                    id="advanceMax"
                    type="number"
                    value={bookingRules.advanceBookingMax}
                    onChange={(e) => setBookingRules({ ...bookingRules, advanceBookingMax: parseInt(e.target.value) || 0 })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="cancelDeadline">Délai d'annulation - heures</Label>
                  <Input
                    id="cancelDeadline"
                    type="number"
                    value={bookingRules.cancellationDeadline}
                    onChange={(e) => setBookingRules({ ...bookingRules, cancellationDeadline: parseInt(e.target.value) || 0 })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="rescheduleDeadline">Délai de report - heures</Label>
                  <Input
                    id="rescheduleDeadline"
                    type="number"
                    value={bookingRules.reschedulingDeadline}
                    onChange={(e) => setBookingRules({ ...bookingRules, reschedulingDeadline: parseInt(e.target.value) || 0 })}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Exiger un acompte</p>
                    <p className="text-sm text-muted-foreground">Demander un acompte pour les réservations</p>
                  </div>
                  <Switch
                    checked={bookingRules.requireDeposit}
                    onCheckedChange={(checked) => setBookingRules({ ...bookingRules, requireDeposit: checked })}
                  />
                </div>

                {bookingRules.requireDeposit && (
                  <div className="space-y-2">
                    <Label htmlFor="depositAmount">Montant de l'acompte (DT)</Label>
                    <Input
                      id="depositAmount"
                      type="number"
                      value={bookingRules.depositAmount || ''}
                      onChange={(e) => setBookingRules({ ...bookingRules, depositAmount: parseInt(e.target.value) || 0 })}
                    />
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">Autoriser la réservation en ligne</p>
                  <p className="text-sm text-muted-foreground">Permettre aux clients de réserver via le site web</p>
                </div>
                <Switch
                  checked={bookingRules.allowOnlineBooking}
                  onCheckedChange={(checked) => setBookingRules({ ...bookingRules, allowOnlineBooking: checked })}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Working Hours Tab */}
        <TabsContent value="hours" className="space-y-4">
          <Card className="border-border bg-card">
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="h-6 w-6 text-primary" />
                <h3 className="font-semibold text-foreground">Heures d'ouverture</h3>
              </div>

              {days.map((day) => (
                <div key={day.key} className="border rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-foreground">{day.label}</span>
                    <Switch
                      checked={workingHours[day.key as keyof WorkingHours].enabled}
                      onCheckedChange={(checked) => 
                        setWorkingHours({
                          ...workingHours,
                          [day.key]: { ...workingHours[day.key as keyof WorkingHours], enabled: checked }
                        })
                      }
                    />
                  </div>
                  {workingHours[day.key as keyof WorkingHours].enabled && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="space-y-2">
                        <Label>Ouverture</Label>
                        <Input
                          type="time"
                          value={workingHours[day.key as keyof WorkingHours].open}
                          onChange={(e) =>
                            setWorkingHours({
                              ...workingHours,
                              [day.key]: { ...workingHours[day.key as keyof WorkingHours], open: e.target.value }
                            })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Fermeture</Label>
                        <Input
                          type="time"
                          value={workingHours[day.key as keyof WorkingHours].close}
                          onChange={(e) =>
                            setWorkingHours({
                              ...workingHours,
                              [day.key]: { ...workingHours[day.key as keyof WorkingHours], close: e.target.value }
                            })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Pause début (optionnel)</Label>
                        <Input
                          type="time"
                          value={workingHours[day.key as keyof WorkingHours].breakStart || ''}
                          onChange={(e) =>
                            setWorkingHours({
                              ...workingHours,
                              [day.key]: { ...workingHours[day.key as keyof WorkingHours], breakStart: e.target.value }
                            })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Pause fin (optionnel)</Label>
                        <Input
                          type="time"
                          value={workingHours[day.key as keyof WorkingHours].breakEnd || ''}
                          onChange={(e) =>
                            setWorkingHours({
                              ...workingHours,
                              [day.key]: { ...workingHours[day.key as keyof WorkingHours], breakEnd: e.target.value }
                            })
                          }
                        />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notification Settings Tab */}
        <TabsContent value="notifications" className="space-y-4">
          <Card className="border-border bg-card">
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center gap-3 mb-4">
                <Bell className="h-6 w-6 text-primary" />
                <h3 className="font-semibold text-foreground">Paramètres de notification</h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Notifications WhatsApp</p>
                    <p className="text-sm text-muted-foreground">Recevoir des alertes via WhatsApp</p>
                  </div>
                  <Switch
                    checked={notificationSettings.whatsappEnabled}
                    onCheckedChange={(checked) => setNotificationSettings({ ...notificationSettings, whatsappEnabled: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Notifications Email</p>
                    <p className="text-sm text-muted-foreground">Recevoir des alertes par email (backup)</p>
                  </div>
                  <Switch
                    checked={notificationSettings.emailEnabled}
                    onCheckedChange={(checked) => setNotificationSettings({ ...notificationSettings, emailEnabled: checked })}
                  />
                </div>
              </div>

              <div className="border-t pt-4 space-y-4">
                <h4 className="font-medium text-foreground">Types d'alertes</h4>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Nouvelles réservations</p>
                    <p className="text-sm text-muted-foreground">Alerte pour chaque nouvelle réservation</p>
                  </div>
                  <Switch
                    checked={notificationSettings.newBookingAlerts}
                    onCheckedChange={(checked) => setNotificationSettings({ ...notificationSettings, newBookingAlerts: checked })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Annulations</p>
                    <p className="text-sm text-muted-foreground">Alerte pour chaque annulation</p>
                  </div>
                  <Switch
                    checked={notificationSettings.cancellationAlerts}
                    onCheckedChange={(checked) => setNotificationSettings({ ...notificationSettings, cancellationAlerts: checked })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Reports</p>
                    <p className="text-sm text-muted-foreground">Alerte pour chaque demande de report</p>
                  </div>
                  <Switch
                    checked={notificationSettings.reschedulingAlerts}
                    onCheckedChange={(checked) => setNotificationSettings({ ...notificationSettings, reschedulingAlerts: checked })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Staff Permissions Tab */}
        <TabsContent value="staff" className="space-y-4">
          <Card className="border-border bg-card">
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center gap-3 mb-4">
                <Users className="h-6 w-6 text-primary" />
                <h3 className="font-semibold text-foreground">Permissions de l'équipe</h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Gérer les rendez-vous</p>
                    <p className="text-sm text-muted-foreground">Permettre au personnel de gérer les rendez-vous</p>
                  </div>
                  <Switch
                    checked={staffPermissions.allowManageAppointments}
                    onCheckedChange={(checked) => setStaffPermissions({ ...staffPermissions, allowManageAppointments: checked })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Gérer les clients</p>
                    <p className="text-sm text-muted-foreground">Permettre au personnel de gérer les clients</p>
                  </div>
                  <Switch
                    checked={staffPermissions.allowManageCustomers}
                    onCheckedChange={(checked) => setStaffPermissions({ ...staffPermissions, allowManageCustomers: checked })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Voir les rapports</p>
                    <p className="text-sm text-muted-foreground">Permettre au personnel d'accéder aux rapports</p>
                  </div>
                  <Switch
                    checked={staffPermissions.allowViewReports}
                    onCheckedChange={(checked) => setStaffPermissions({ ...staffPermissions, allowViewReports: checked })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Modifier les services</p>
                    <p className="text-sm text-muted-foreground">Permettre au personnel de modifier les services</p>
                  </div>
                  <Switch
                    checked={staffPermissions.allowEditServices}
                    onCheckedChange={(checked) => setStaffPermissions({ ...staffPermissions, allowEditServices: checked })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Language Tab */}
        <TabsContent value="language" className="space-y-4">
          <Card className="border-border bg-card">
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center gap-3 mb-4">
                <Languages className="h-6 w-6 text-primary" />
                <h3 className="font-semibold text-foreground">Paramètres de langue</h3>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="defaultLanguage">Langue par défaut</Label>
                  <Select value={languageSettings.defaultLanguage} onValueChange={(value) => setLanguageSettings({ ...languageSettings, defaultLanguage: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fr">Français</SelectItem>
                      <SelectItem value="ar">Arabe</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Langues disponibles</Label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 p-3 border rounded cursor-pointer hover:bg-muted/50">
                      <input type="checkbox" checked readOnly className="rounded" />
                      <span>Français</span>
                    </label>
                    <label className="flex items-center gap-2 p-3 border rounded cursor-pointer hover:bg-muted/50">
                      <input type="checkbox" checked readOnly className="rounded" />
                      <span>Arabe</span>
                    </label>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security" className="space-y-4">
          <Card className="border-border bg-card">
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="h-6 w-6 text-primary" />
                <h3 className="font-semibold text-foreground">Paramètres de sécurité</h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Authentification à deux facteurs</p>
                    <p className="text-sm text-muted-foreground">Ajouter une couche de sécurité supplémentaire</p>
                  </div>
                  <Switch
                    checked={securitySettings.twoFactorEnabled}
                    onCheckedChange={(checked) => setSecuritySettings({ ...securitySettings, twoFactorEnabled: checked })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sessionTimeout">Délai d'expiration de session (minutes)</Label>
                  <Input
                    id="sessionTimeout"
                    type="number"
                    value={securitySettings.sessionTimeout}
                    onChange={(e) => setSecuritySettings({ ...securitySettings, sessionTimeout: parseInt(e.target.value) || 0 })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="passwordMinLength">Longueur minimale du mot de passe</Label>
                  <Input
                    id="passwordMinLength"
                    type="number"
                    value={securitySettings.passwordMinLength}
                    onChange={(e) => setSecuritySettings({ ...securitySettings, passwordMinLength: parseInt(e.target.value) || 0 })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Theme Tab */}
        <TabsContent value="theme" className="space-y-4">
          <Card className="border-border bg-card">
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center gap-3 mb-4">
                <Palette className="h-6 w-6 text-primary" />
                <h3 className="font-semibold text-foreground">Préférences de thème</h3>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="theme">Thème</Label>
                  <Select value={themeSettings.theme} onValueChange={(value: 'light' | 'dark' | 'system') => setThemeSettings({ ...themeSettings, theme: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">Clair</SelectItem>
                      <SelectItem value="dark">Sombre</SelectItem>
                      <SelectItem value="system">Système</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="accentColor">Couleur d'accent</Label>
                  <Select value={themeSettings.accentColor} onValueChange={(value) => setThemeSettings({ ...themeSettings, accentColor: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="gold">Or</SelectItem>
                      <SelectItem value="blue">Bleu</SelectItem>
                      <SelectItem value="green">Vert</SelectItem>
                      <SelectItem value="purple">Violet</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
