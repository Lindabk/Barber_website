'use client';

import { useI18n } from '@/lib/i18n/context';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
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
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Bell,
  Check,
  CheckCheck,
  Filter,
  Calendar,
  Clock,
  User,
  MessageSquare,
  Mail,
  Phone,
  Settings as SettingsIcon,
  MoreHorizontal,
  Trash2,
  X,
  AlertCircle,
  Info,
  CheckCircle,
  AlertTriangle,
} from 'lucide-react';
import { useState } from 'react';

type NotificationType = 'new_appointment' | 'cancellation' | 'rescheduling' | 'pending_booking' | 'customer_activity';
type NotificationStatus = 'unread' | 'read';

interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  customerName?: string;
  date: string;
  time: string;
  status: NotificationStatus;
}

interface WhatsAppSettings {
  enabled: boolean;
  phoneNumber: string;
  newBookingAlerts: boolean;
  cancellationAlerts: boolean;
  reschedulingAlerts: boolean;
  apiConnected: boolean;
  apiKey?: string;
}

interface EmailSettings {
  enabled: boolean;
  emailAddress?: string;
  newBookingAlerts: boolean;
  cancellationAlerts: boolean;
  reschedulingAlerts: boolean;
}

export default function AdminNotificationsPage() {
  const { t } = useI18n();
  
  const [filterType, setFilterType] = useState<string>('all');
  const [selectedNotification, setSelectedNotification] = useState<Notification | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);

  // Demo notifications
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'new_appointment',
      title: 'Nouvelle réservation',
      message: 'Ahmed Ben Ali a réservé une Coupe Moderne pour le 16/12/2024 à 14:00',
      customerName: 'Ahmed Ben Ali',
      date: '2024-12-16',
      time: '13:30',
      status: 'unread',
    },
    {
      id: '2',
      type: 'cancellation',
      title: 'Annulation de réservation',
      message: 'Fatm Trabelsi a annulé sa réservation du Pack Complet prévue pour le 15/12/2024',
      customerName: 'Fatma Trabelsi',
      date: '2024-12-15',
      time: '10:15',
      status: 'unread',
    },
    {
      id: '3',
      type: 'rescheduling',
      title: 'Demande de report',
      message: 'Mohamed Kaddour souhaite reporter son rendez-vous du 17/12/2024 au 18/12/2024',
      customerName: 'Mohamed Kaddour',
      date: '2024-12-15',
      time: '09:45',
      status: 'read',
    },
    {
      id: '4',
      type: 'pending_booking',
      title: 'Réservation en attente',
      message: 'Nouvelle réservation en attente de confirmation pour le 18/12/2024',
      customerName: 'Sarra Haddad',
      date: '2024-12-14',
      time: '16:20',
      status: 'read',
    },
    {
      id: '5',
      type: 'customer_activity',
      title: 'Activité client',
      message: 'Client Ahmed Ben Ali a visité la page des services',
      customerName: 'Ahmed Ben Ali',
      date: '2024-12-14',
      time: '14:30',
      status: 'read',
    },
    {
      id: '6',
      type: 'new_appointment',
      title: 'Nouvelle réservation',
      message: 'Youssef Masmoudi a réservé un Soin Barbe Complet pour le 19/12/2024 à 10:00',
      customerName: 'Youssef Masmoudi',
      date: '2024-12-13',
      time: '11:00',
      status: 'read',
    },
  ]);

  // WhatsApp settings
  const [whatsappSettings, setWhatsappSettings] = useState<WhatsAppSettings>({
    enabled: true,
    phoneNumber: '+216 53990412',
    newBookingAlerts: true,
    cancellationAlerts: true,
    reschedulingAlerts: true,
    apiConnected: false,
  });

  // Email settings
  const [emailSettings, setEmailSettings] = useState<EmailSettings>({
    enabled: false,
    newBookingAlerts: false,
    cancellationAlerts: false,
    reschedulingAlerts: false,
  });

  const notificationTypes = [
    { value: 'all', label: 'Tous les types' },
    { value: 'new_appointment', label: 'Nouvelles réservations' },
    { value: 'cancellation', label: 'Annulations' },
    { value: 'rescheduling', label: 'Reports' },
    { value: 'pending_booking', label: 'Réservations en attente' },
    { value: 'customer_activity', label: 'Activité client' },
  ];

  const stats = {
    total: notifications.length,
    unread: notifications.filter(n => n.status === 'unread').length,
    newAppointments: notifications.filter(n => n.type === 'new_appointment').length,
    cancellations: notifications.filter(n => n.type === 'cancellation').length,
  };

  const filteredNotifications = notifications.filter(notification => {
    if (filterType === 'all') return true;
    return notification.type === filterType;
  });

  const getNotificationIcon = (type: NotificationType) => {
    switch (type) {
      case 'new_appointment': return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'cancellation': return <X className="h-5 w-5 text-red-500" />;
      case 'rescheduling': return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case 'pending_booking': return <Clock className="h-5 w-5 text-blue-500" />;
      case 'customer_activity': return <User className="h-5 w-5 text-purple-500" />;
      default: return <Bell className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getTypeLabel = (type: NotificationType) => {
    return notificationTypes.find(t => t.value === type)?.label || type;
  };

  const handleMarkAsRead = (notification: Notification) => {
    setNotifications(notifications.map(n => 
      n.id === notification.id ? { ...n, status: 'read' as NotificationStatus } : n
    ));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, status: 'read' as NotificationStatus })));
  };

  const handleDelete = (notification: Notification) => {
    setNotifications(notifications.filter(n => n.id !== notification.id));
  };

  const handleView = (notification: Notification) => {
    setSelectedNotification(notification);
    setIsViewDialogOpen(true);
    if (notification.status === 'unread') {
      handleMarkAsRead(notification);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Notifications</h1>
          <p className="text-muted-foreground mt-1">Gérez vos notifications et alertes</p>
        </div>
        <Button onClick={handleMarkAllAsRead} variant="outline">
          <CheckCheck className="mr-2 h-4 w-4" />
          Tout marquer comme lu
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total</p>
                <p className="text-2xl font-bold text-foreground">{stats.total}</p>
              </div>
              <Bell className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Non lues</p>
                <p className="text-2xl font-bold text-primary">{stats.unread}</p>
              </div>
              <AlertCircle className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Nouvelles réservations</p>
                <p className="text-2xl font-bold text-green-500">{stats.newAppointments}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Annulations</p>
                <p className="text-2xl font-bold text-red-500">{stats.cancellations}</p>
              </div>
              <X className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="notifications" className="space-y-4">
        <TabsList>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="whatsapp">WhatsApp</TabsTrigger>
          <TabsTrigger value="email">Email</TabsTrigger>
        </TabsList>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-4">
          <Card className="border-border bg-card">
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <Select value={filterType} onValueChange={setFilterType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Filtrer par type" />
                    </SelectTrigger>
                    <SelectContent>
                      {notificationTypes.map(type => (
                        <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardContent className="p-0">
              <div className="divide-y">
                {filteredNotifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-4 hover:bg-muted/50 cursor-pointer ${
                      notification.status === 'unread' ? 'bg-primary/5' : ''
                    }`}
                    onClick={() => handleView(notification)}
                  >
                    <div className="flex items-start gap-4">
                      <div className="mt-1">
                        {getNotificationIcon(notification.type)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <p className="font-medium text-foreground">{notification.title}</p>
                          {notification.status === 'unread' && (
                            <Badge className="bg-primary text-primary-foreground">Non lu</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{notification.message}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            <span>{notification.date}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>{notification.time}</span>
                          </div>
                          {notification.customerName && (
                            <div className="flex items-center gap-1">
                              <User className="h-3 w-3" />
                              <span>{notification.customerName}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(notification);
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* WhatsApp Tab */}
        <TabsContent value="whatsapp" className="space-y-4">
          <Card className="border-border bg-card">
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Phone className="h-8 w-8 text-green-500" />
                  <div>
                    <h3 className="font-semibold text-foreground">Notifications WhatsApp</h3>
                    <p className="text-sm text-muted-foreground">Configurez vos alertes WhatsApp</p>
                  </div>
                </div>
                <Switch
                  checked={whatsappSettings.enabled}
                  onCheckedChange={(checked) => setWhatsappSettings({ ...whatsappSettings, enabled: checked })}
                />
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="whatsappPhone">Numéro WhatsApp</Label>
                  <Input
                    id="whatsappPhone"
                    value={whatsappSettings.phoneNumber}
                    onChange={(e) => setWhatsappSettings({ ...whatsappSettings, phoneNumber: e.target.value })}
                    placeholder="+216 53990412"
                  />
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium text-foreground">Statut de connexion API</p>
                    <p className="text-sm text-muted-foreground">
                      {whatsappSettings.apiConnected ? 'Connecté' : 'Non connecté'}
                    </p>
                  </div>
                  <Badge className={whatsappSettings.apiConnected ? 'bg-green-500 text-white' : 'bg-gray-500 text-white'}>
                    {whatsappSettings.apiConnected ? 'Actif' : 'Inactif'}
                  </Badge>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">Alertes nouvelles réservations</p>
                      <p className="text-sm text-muted-foreground">Recevoir une notification pour chaque nouvelle réservation</p>
                    </div>
                    <Switch
                      checked={whatsappSettings.newBookingAlerts}
                      onCheckedChange={(checked) => setWhatsappSettings({ ...whatsappSettings, newBookingAlerts: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">Alertes annulations</p>
                      <p className="text-sm text-muted-foreground">Recevoir une notification pour chaque annulation</p>
                    </div>
                    <Switch
                      checked={whatsappSettings.cancellationAlerts}
                      onCheckedChange={(checked) => setWhatsappSettings({ ...whatsappSettings, cancellationAlerts: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">Alertes reports</p>
                      <p className="text-sm text-muted-foreground">Recevoir une notification pour chaque demande de report</p>
                    </div>
                    <Switch
                      checked={whatsappSettings.reschedulingAlerts}
                      onCheckedChange={(checked) => setWhatsappSettings({ ...whatsappSettings, reschedulingAlerts: checked })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="whatsappApiKey">Clé API (optionnel)</Label>
                  <Input
                    id="whatsappApiKey"
                    type="password"
                    value={whatsappSettings.apiKey || ''}
                    onChange={(e) => setWhatsappSettings({ ...whatsappSettings, apiKey: e.target.value })}
                    placeholder="Entrez votre clé API WhatsApp"
                  />
                  <p className="text-xs text-muted-foreground">
                    Configurez votre clé API pour activer l'envoi automatique de notifications WhatsApp
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Email Tab */}
        <TabsContent value="email" className="space-y-4">
          <Card className="border-border bg-card">
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Mail className="h-8 w-8 text-blue-500" />
                  <div>
                    <h3 className="font-semibold text-foreground">Notifications Email</h3>
                    <p className="text-sm text-muted-foreground">Configurez vos alertes email (alternative/backup)</p>
                  </div>
                </div>
                <Switch
                  checked={emailSettings.enabled}
                  onCheckedChange={(checked) => setEmailSettings({ ...emailSettings, enabled: checked })}
                />
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="emailAddress">Adresse email</Label>
                  <Input
                    id="emailAddress"
                    type="email"
                    value={emailSettings.emailAddress || ''}
                    onChange={(e) => setEmailSettings({ ...emailSettings, emailAddress: e.target.value })}
                    placeholder="votre@email.com"
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">Alertes nouvelles réservations</p>
                      <p className="text-sm text-muted-foreground">Recevoir un email pour chaque nouvelle réservation</p>
                    </div>
                    <Switch
                      checked={emailSettings.newBookingAlerts}
                      onCheckedChange={(checked) => setEmailSettings({ ...emailSettings, newBookingAlerts: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">Alertes annulations</p>
                      <p className="text-sm text-muted-foreground">Recevoir un email pour chaque annulation</p>
                    </div>
                    <Switch
                      checked={emailSettings.cancellationAlerts}
                      onCheckedChange={(checked) => setEmailSettings({ ...emailSettings, cancellationAlerts: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">Alertes reports</p>
                      <p className="text-sm text-muted-foreground">Recevoir un email pour chaque demande de report</p>
                    </div>
                    <Switch
                      checked={emailSettings.reschedulingAlerts}
                      onCheckedChange={(checked) => setEmailSettings({ ...emailSettings, reschedulingAlerts: checked })}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* View Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Détails de la notification</DialogTitle>
            <DialogDescription>
              Informations complètes sur la notification
            </DialogDescription>
          </DialogHeader>
          {selectedNotification && (
            <div className="space-y-4 py-4">
              <div className="flex items-center gap-3">
                {getNotificationIcon(selectedNotification.type)}
                <div>
                  <p className="font-semibold text-foreground">{selectedNotification.title}</p>
                  <p className="text-sm text-muted-foreground">{getTypeLabel(selectedNotification.type)}</p>
                </div>
              </div>
              <p className="text-foreground">{selectedNotification.message}</p>
              <div className="space-y-2 text-sm text-muted-foreground">
                {selectedNotification.customerName && (
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span>Client: {selectedNotification.customerName}</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>Date: {selectedNotification.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>Heure: {selectedNotification.time}</span>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>
              Fermer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
