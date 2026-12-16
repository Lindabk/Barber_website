'use client';

import { useI18n } from '@/lib/i18n/context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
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
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Calendar,
  Search,
  Filter,
  Plus,
  MoreHorizontal,
  Phone,
  CheckCircle,
  XCircle,
  Clock,
  User,
  Scissors,
  DollarSign,
  Edit,
  Trash2,
  MessageCircle,
  Calendar as CalendarIcon,
} from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';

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

export default function AdminAppointmentsPage() {
  const { t } = useI18n();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [barberFilter, setBarberFilter] = useState<string>('all');
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [appointmentToDelete, setAppointmentToDelete] = useState<string | null>(null);

  // Demo data
  const appointments: Appointment[] = [
    {
      id: '1',
      reference: 'BK8X92A',
      customerName: 'Ahmed Ben Ali',
      customerPhone: '+216 71 123 456',
      service: 'Coupe Premium',
      barber: 'Ahmed',
      date: '2024-12-16',
      time: '09:00',
      duration: 60,
      price: 45,
      status: 'confirmed',
      notes: 'Client fidèle',
    },
    {
      id: '2',
      reference: 'BK7Y81B',
      customerName: 'Karim Tounsi',
      customerPhone: '+216 72 234 567',
      service: 'Soin Barbe Complet',
      barber: 'Karim',
      date: '2024-12-16',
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
      date: '2024-12-16',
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
      date: '2024-12-16',
      time: '15:30',
      duration: 30,
      price: 25,
      status: 'completed',
    },
    {
      id: '5',
      reference: 'BK4V48E',
      customerName: 'Sami Ben Salem',
      customerPhone: '+216 75 567 890',
      service: 'Rasage Traditionnel',
      barber: 'Ahmed',
      date: '2024-12-16',
      time: '16:00',
      duration: 30,
      price: 30,
      status: 'cancelled',
    },
    {
      id: '6',
      reference: 'BK3U37F',
      customerName: 'Fatma Trabelsi',
      customerPhone: '+216 76 678 901',
      service: 'Coupe Moderne',
      barber: 'Karim',
      date: '2024-12-17',
      time: '09:00',
      duration: 45,
      price: 35,
      status: 'confirmed',
    },
    {
      id: '7',
      reference: 'BK2T26G',
      customerName: 'Hédia Bouazizi',
      customerPhone: '+216 77 789 012',
      service: 'Soin Capillaire',
      barber: 'Youssef',
      date: '2024-12-17',
      time: '10:30',
      duration: 40,
      price: 40,
      status: 'pending',
    },
    {
      id: '8',
      reference: 'BK1S15H',
      customerName: 'Amira Ben Said',
      customerPhone: '+216 78 890 123',
      service: 'Taillage de Barbe',
      barber: 'Mohamed',
      date: '2024-12-17',
      time: '14:00',
      duration: 30,
      price: 20,
      status: 'no-show',
    },
  ];

  const barbers = ['Ahmed', 'Karim', 'Youssef', 'Mohamed'];

  const stats = {
    total: appointments.length,
    pending: appointments.filter(a => a.status === 'pending').length,
    confirmed: appointments.filter(a => a.status === 'confirmed').length,
    completed: appointments.filter(a => a.status === 'completed').length,
    cancelled: appointments.filter(a => a.status === 'cancelled').length,
  };

  const filteredAppointments = appointments.filter(appointment => {
    const matchesSearch = 
      appointment.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      appointment.customerPhone.includes(searchQuery) ||
      appointment.reference.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || appointment.status === statusFilter;
    const matchesBarber = barberFilter === 'all' || appointment.barber === barberFilter;
    
    return matchesSearch && matchesStatus && matchesBarber;
  });

  const getStatusColor = (status: AppointmentStatus) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case 'confirmed':
        return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'completed':
        return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'cancelled':
        return 'bg-red-500/10 text-red-500 border-red-500/20';
      case 'no-show':
        return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
      default:
        return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
    }
  };

  const getStatusLabel = (status: AppointmentStatus) => {
    switch (status) {
      case 'pending':
        return 'En attente';
      case 'confirmed':
        return 'Confirmé';
      case 'completed':
        return 'Terminé';
      case 'cancelled':
        return 'Annulé';
      case 'no-show':
        return 'Absent';
      default:
        return status;
    }
  };

  const getStatusIcon = (status: AppointmentStatus) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-3 w-3" />;
      case 'confirmed':
        return <CheckCircle className="h-3 w-3" />;
      case 'completed':
        return <CheckCircle className="h-3 w-3" />;
      case 'cancelled':
        return <XCircle className="h-3 w-3" />;
      case 'no-show':
        return <XCircle className="h-3 w-3" />;
      default:
        return null;
    }
  };

  const handleWhatsAppContact = (phone: string) => {
    const cleanPhone = phone.replace(/\s/g, '').replace('+216', '');
    window.open(`https://wa.me/216${cleanPhone}`, '_blank');
  };

  const handleConfirm = (id: string) => {
    console.log('Confirm appointment:', id);
  };

  const handleCancel = (id: string) => {
    setAppointmentToDelete(id);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    console.log('Delete appointment:', appointmentToDelete);
    setIsDeleteDialogOpen(false);
    setAppointmentToDelete(null);
  };

  const handleReschedule = (id: string) => {
    console.log('Reschedule appointment:', id);
  };

  const handleEdit = (id: string) => {
    console.log('Edit appointment:', id);
  };

  const handleMarkCompleted = (id: string) => {
    console.log('Mark as completed:', id);
  };

  const handleMarkNoShow = (id: string) => {
    console.log('Mark as no-show:', id);
  };

  const handleAssignBarber = (id: string) => {
    console.log('Assign barber:', id);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Rendez-vous</h1>
          <p className="text-muted-foreground mt-1">Gérez tous vos rendez-vous</p>
        </div>
        <Button onClick={() => setIsCreateOpen(true)} className="bg-primary hover:bg-primary/90">
          <Plus className="mr-2 h-4 w-4" />
          Nouveau rendez-vous
        </Button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total</p>
                <p className="text-2xl font-bold text-foreground">{stats.total}</p>
              </div>
              <Calendar className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">En attente</p>
                <p className="text-2xl font-bold text-yellow-500">{stats.pending}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Confirmés</p>
                <p className="text-2xl font-bold text-green-500">{stats.confirmed}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Terminés</p>
                <p className="text-2xl font-bold text-blue-500">{stats.completed}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Annulés</p>
                <p className="text-2xl font-bold text-red-500">{stats.cancelled}</p>
              </div>
              <XCircle className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="border-border bg-card">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Rechercher par nom, téléphone ou référence..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                <SelectItem value="pending">En attente</SelectItem>
                <SelectItem value="confirmed">Confirmé</SelectItem>
                <SelectItem value="completed">Terminé</SelectItem>
                <SelectItem value="cancelled">Annulé</SelectItem>
                <SelectItem value="no-show">Absent</SelectItem>
              </SelectContent>
            </Select>
            <Select value={barberFilter} onValueChange={setBarberFilter}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Coiffeur" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les coiffeurs</SelectItem>
                {barbers.map(barber => (
                  <SelectItem key={barber} value={barber}>{barber}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Appointments Table */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CalendarIcon className="h-5 w-5 text-primary" />
            Liste des rendez-vous ({filteredAppointments.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Référence</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Téléphone</TableHead>
                  <TableHead>Service</TableHead>
                  <TableHead>Coiffeur</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Heure</TableHead>
                  <TableHead>Durée</TableHead>
                  <TableHead>Prix</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAppointments.map((appointment) => (
                  <TableRow key={appointment.id} className="hover:bg-muted/50">
                    <TableCell className="font-medium">{appointment.reference}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        {appointment.customerName}
                      </div>
                    </TableCell>
                    <TableCell>{appointment.customerPhone}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Scissors className="h-4 w-4 text-muted-foreground" />
                        {appointment.service}
                      </div>
                    </TableCell>
                    <TableCell>{appointment.barber}</TableCell>
                    <TableCell>{new Date(appointment.date).toLocaleDateString('fr-FR')}</TableCell>
                    <TableCell>{appointment.time}</TableCell>
                    <TableCell>{appointment.duration} min</TableCell>
                    <TableCell className="font-semibold">
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4 text-primary" />
                        {appointment.price} DT
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getStatusColor(appointment.status)}>
                        <span className="flex items-center gap-1">
                          {getStatusIcon(appointment.status)}
                          {getStatusLabel(appointment.status)}
                        </span>
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => { setSelectedAppointment(appointment); setIsDetailsOpen(true); }}>
                            <User className="mr-2 h-4 w-4" />
                            Voir détails
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          {appointment.status === 'pending' && (
                            <DropdownMenuItem onClick={() => handleConfirm(appointment.id)}>
                              <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                              Confirmer
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem onClick={() => handleReschedule(appointment.id)}>
                            <Calendar className="mr-2 h-4 w-4" />
                            Reprogrammer
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleEdit(appointment.id)}>
                            <Edit className="mr-2 h-4 w-4" />
                            Modifier
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleAssignBarber(appointment.id)}>
                            <User className="mr-2 h-4 w-4" />
                            Réassigner coiffeur
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          {appointment.status === 'confirmed' && (
                            <DropdownMenuItem onClick={() => handleMarkCompleted(appointment.id)}>
                              <CheckCircle className="mr-2 h-4 w-4 text-blue-500" />
                              Marquer terminé
                            </DropdownMenuItem>
                          )}
                          {appointment.status === 'confirmed' && (
                            <DropdownMenuItem onClick={() => handleMarkNoShow(appointment.id)}>
                              <XCircle className="mr-2 h-4 w-4 text-orange-500" />
                              Marquer absent
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuSeparator />
                          <DropdownMenuItem onClick={() => handleWhatsAppContact(appointment.customerPhone)}>
                            <MessageCircle className="mr-2 h-4 w-4 text-green-600" />
                            Contacter WhatsApp
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem onClick={() => handleCancel(appointment.id)} className="text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Supprimer
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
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
                {/* Customer Info */}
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

                {/* Service Info */}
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

                {/* Appointment Info */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-foreground flex items-center gap-2">
                    <CalendarIcon className="h-4 w-4" />
                    Rendez-vous
                  </h3>
                  <div className="pl-6 space-y-2">
                    <p className="text-foreground">Date: {new Date(selectedAppointment.date).toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                    <p className="text-foreground">Heure: {selectedAppointment.time}</p>
                    <p className="text-muted-foreground">Coiffeur: {selectedAppointment.barber}</p>
                  </div>
                </div>

                {/* Price */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-foreground flex items-center gap-2">
                    <DollarSign className="h-4 w-4" />
                    Prix
                  </h3>
                  <div className="pl-6">
                    <p className="text-2xl font-bold text-primary">{selectedAppointment.price} DT</p>
                  </div>
                </div>

                {/* Status */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-foreground">Statut</h3>
                  <div className="pl-6">
                    <Badge variant="outline" className={getStatusColor(selectedAppointment.status)}>
                      <span className="flex items-center gap-1">
                        {getStatusIcon(selectedAppointment.status)}
                        {getStatusLabel(selectedAppointment.status)}
                      </span>
                    </Badge>
                  </div>
                </div>

                {/* Notes */}
                {selectedAppointment.notes && (
                  <div className="space-y-3">
                    <h3 className="font-semibold text-foreground">Notes</h3>
                    <div className="pl-6">
                      <p className="text-muted-foreground">{selectedAppointment.notes}</p>
                    </div>
                  </div>
                )}

                {/* Quick Actions */}
                <div className="flex gap-2 pt-4 border-t">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => handleWhatsAppContact(selectedAppointment.customerPhone)}
                  >
                    <MessageCircle className="mr-2 h-4 w-4" />
                    WhatsApp
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => handleEdit(selectedAppointment.id)}
                  >
                    <Edit className="mr-2 h-4 w-4" />
                    Modifier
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
              Créer un rendez-vous pour un client sans rendez-vous préalable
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
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input id="date" type="date" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="time">Heure</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Heure" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="09:00">09:00</SelectItem>
                    <SelectItem value="09:30">09:30</SelectItem>
                    <SelectItem value="10:00">10:00</SelectItem>
                    <SelectItem value="10:30">10:30</SelectItem>
                    <SelectItem value="11:00">11:00</SelectItem>
                    <SelectItem value="11:30">11:30</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="barber">Coiffeur</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner un coiffeur" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ahmed">Ahmed</SelectItem>
                  <SelectItem value="karim">Karim</SelectItem>
                  <SelectItem value="youssef">Youssef</SelectItem>
                  <SelectItem value="mohamed">Mohamed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes">Notes (optionnel)</Label>
              <textarea
                id="notes"
                className="w-full px-3 py-2 border border-input rounded-md bg-background"
                rows={3}
                placeholder="Notes additionnelles..."
              />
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

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmer la suppression</DialogTitle>
            <DialogDescription>
              Êtes-vous sûr de vouloir supprimer ce rendez-vous ? Cette action est irréversible.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>
              Annuler
            </Button>
            <Button variant="destructive" onClick={handleDeleteConfirm}>
              Supprimer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
