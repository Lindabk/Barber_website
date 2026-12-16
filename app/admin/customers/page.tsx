'use client';

import { useI18n } from '@/lib/i18n/context';
import { Card, CardContent } from '@/components/ui/card';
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
import { Textarea } from '@/components/ui/textarea';
import {
  UserCheck,
  Search,
  MoreHorizontal,
  Edit,
  Eye,
  Phone,
  Mail,
  Calendar,
  DollarSign,
  TrendingUp,
  AlertCircle,
  Star,
  Clock,
  XCircle,
  CheckCircle,
} from 'lucide-react';
import { useState } from 'react';

type CustomerStatus = 'active' | 'inactive' | 'vip' | 'blocked';

interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  firstAppointment: string;
  lastAppointment: string;
  totalBookings: number;
  completedBookings: number;
  cancelledBookings: number;
  noShowCount: number;
  totalSpending: number;
  status: CustomerStatus;
  notes?: string;
  bookingHistory: {
    id: string;
    date: string;
    service: string;
    barber: string;
    status: string;
    price: number;
  }[];
}

export default function AdminCustomersPage() {
  const { t } = useI18n();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isNotesOpen, setIsNotesOpen] = useState(false);

  // Demo customers
  const [customers, setCustomers] = useState<Customer[]>([
    {
      id: '1',
      name: 'Ahmed Ben Ali',
      phone: '+216 71 123 456',
      email: 'ahmed.benali@email.com',
      firstAppointment: '2024-01-15',
      lastAppointment: '2024-12-10',
      totalBookings: 25,
      completedBookings: 22,
      cancelledBookings: 2,
      noShowCount: 1,
      totalSpending: 850,
      status: 'vip',
      notes: 'Client VIP, préfère les rendez-vous le samedi matin.',
      bookingHistory: [
        { id: 'BK001', date: '2024-12-10', service: 'Pack Complet', barber: 'Ahmed', status: 'completed', price: 80 },
        { id: 'BK002', date: '2024-11-25', service: 'Coupe Premium', barber: 'Youssef', status: 'completed', price: 45 },
        { id: 'BK003', date: '2024-11-10', service: 'Soin Barbe Complet', barber: 'Karim', status: 'completed', price: 35 },
      ],
    },
    {
      id: '2',
      name: 'Karim Tounsi',
      phone: '+216 72 234 567',
      email: 'karim.tounsi@email.com',
      firstAppointment: '2024-02-20',
      lastAppointment: '2024-12-08',
      totalBookings: 18,
      completedBookings: 15,
      cancelledBookings: 2,
      noShowCount: 1,
      totalSpending: 520,
      status: 'active',
      bookingHistory: [
        { id: 'BK004', date: '2024-12-08', service: 'Coupe Moderne', barber: 'Ahmed', status: 'completed', price: 35 },
        { id: 'BK005', date: '2024-11-20', service: 'Taillage de Barbe', barber: 'Karim', status: 'completed', price: 20 },
      ],
    },
    {
      id: '3',
      name: 'Youssef Hammami',
      phone: '+216 73 345 678',
      email: 'youssef.hammami@email.com',
      firstAppointment: '2024-03-10',
      lastAppointment: '2024-12-05',
      totalBookings: 12,
      completedBookings: 10,
      cancelledBookings: 1,
      noShowCount: 1,
      totalSpending: 380,
      status: 'active',
      bookingHistory: [
        { id: 'BK006', date: '2024-12-05', service: 'Soin Capillaire', barber: 'Youssef', status: 'completed', price: 40 },
        { id: 'BK007', date: '2024-11-15', service: 'Coupe Classique', barber: 'Mohamed', status: 'no-show', price: 25 },
      ],
    },
    {
      id: '4',
      name: 'Fatma Trabelsi',
      phone: '+216 76 678 901',
      email: 'fatma.trabelsi@email.com',
      firstAppointment: '2024-04-05',
      lastAppointment: '2024-12-12',
      totalBookings: 8,
      completedBookings: 7,
      cancelledBookings: 1,
      noShowCount: 0,
      totalSpending: 280,
      status: 'active',
      bookingHistory: [
        { id: 'BK008', date: '2024-12-12', service: 'Coupe Moderne', barber: 'Karim', status: 'completed', price: 35 },
        { id: 'BK009', date: '2024-11-28', service: 'Rasage Traditionnel', barber: 'Ahmed', status: 'completed', price: 30 },
      ],
    },
    {
      id: '5',
      name: 'Mohamed Kaddour',
      phone: '+216 74 456 789',
      email: 'mohamed.kaddour@email.com',
      firstAppointment: '2024-05-15',
      lastAppointment: '2024-11-30',
      totalBookings: 5,
      completedBookings: 2,
      cancelledBookings: 1,
      noShowCount: 2,
      totalSpending: 70,
      status: 'active',
      notes: 'Client avec plusieurs absences non justifiées.',
      bookingHistory: [
        { id: 'BK010', date: '2024-11-30', service: 'Coupe Classique', barber: 'Mohamed', status: 'no-show', price: 25 },
        { id: 'BK011', date: '2024-11-15', service: 'Coupe Classique', barber: 'Mohamed', status: 'no-show', price: 25 },
      ],
    },
    {
      id: '6',
      name: 'Samia Ben Salem',
      phone: '+216 75 567 890',
      email: 'samia.bensalem@email.com',
      firstAppointment: '2024-06-20',
      lastAppointment: '2024-12-14',
      totalBookings: 15,
      completedBookings: 14,
      cancelledBookings: 1,
      noShowCount: 0,
      totalSpending: 450,
      status: 'vip',
      bookingHistory: [
        { id: 'BK012', date: '2024-12-14', service: 'Pack Complet', barber: 'Youssef', status: 'completed', price: 80 },
        { id: 'BK013', date: '2024-12-01', service: 'Soin Barbe Complet', barber: 'Karim', status: 'completed', price: 35 },
      ],
    },
  ]);

  const statuses = [
    { value: 'all', label: 'Tous les statuts' },
    { value: 'active', label: 'Actif' },
    { value: 'vip', label: 'VIP' },
    { value: 'inactive', label: 'Inactif' },
    { value: 'blocked', label: 'Bloqué' },
  ];

  const stats = {
    total: customers.length,
    vip: customers.filter(c => c.status === 'vip').length,
    active: customers.filter(c => c.status === 'active').length,
    totalRevenue: customers.reduce((sum, c) => sum + c.totalSpending, 0),
    totalBookings: customers.reduce((sum, c) => sum + c.totalBookings, 0),
  };

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = 
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.phone.includes(searchQuery) ||
      (customer.email && customer.email.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesStatus = statusFilter === 'all' || customer.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusLabel = (status: CustomerStatus) => {
    return statuses.find(s => s.value === status)?.label || status;
  };

  const getStatusColor = (status: CustomerStatus) => {
    switch (status) {
      case 'vip': return 'bg-primary text-primary-foreground';
      case 'active': return 'bg-green-500 text-white';
      case 'inactive': return 'bg-gray-500 text-white';
      case 'blocked': return 'bg-red-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const handleViewDetails = (customer: Customer) => {
    setSelectedCustomer(customer);
    setIsDetailsOpen(true);
  };

  const handleEdit = (customer: Customer) => {
    setSelectedCustomer(customer);
    setIsEditOpen(true);
  };

  const handleEditNotes = (customer: Customer) => {
    setSelectedCustomer(customer);
    setIsNotesOpen(true);
  };

  const isFrequentCustomer = (customer: Customer) => {
    return customer.totalBookings >= 10;
  };

  const hasRepeatedNoShows = (customer: Customer) => {
    return customer.noShowCount >= 2;
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Clients</h1>
          <p className="text-muted-foreground mt-1">Gérez votre base de clients</p>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total</p>
                <p className="text-2xl font-bold text-foreground">{stats.total}</p>
              </div>
              <UserCheck className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">VIP</p>
                <p className="text-2xl font-bold text-primary">{stats.vip}</p>
              </div>
              <Star className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Rendez-vous</p>
                <p className="text-2xl font-bold text-blue-500">{stats.totalBookings}</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Revenus</p>
                <p className="text-2xl font-bold text-green-500">{stats.totalRevenue} DT</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-500" />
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
                  placeholder="Rechercher par nom, téléphone ou email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Statut" />
              </SelectTrigger>
              <SelectContent>
                {statuses.map(status => (
                  <SelectItem key={status.value} value={status.value}>{status.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Customers Table */}
      <Card className="border-border bg-card">
        <CardContent className="p-0">
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nom</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Rendez-vous</TableHead>
                  <TableHead>Dépenses</TableHead>
                  <TableHead>Indicateurs</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCustomers.map((customer) => (
                  <TableRow key={customer.id} className="hover:bg-muted/50">
                    <TableCell>
                      <div>
                        <p className="font-medium">{customer.name}</p>
                        <p className="text-sm text-muted-foreground">Premier: {customer.firstAppointment}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center gap-1 text-sm">
                          <Phone className="h-3 w-3 text-muted-foreground" />
                          {customer.phone}
                        </div>
                        {customer.email && (
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Mail className="h-3 w-3" />
                            {customer.email}
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(customer.status)}>
                        {getStatusLabel(customer.status)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1 text-sm">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3 text-muted-foreground" />
                          <span>{customer.totalBookings} total</span>
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <CheckCircle className="h-3 w-3 text-green-500" />
                          <span>{customer.completedBookings} complétés</span>
                        </div>
                        {customer.cancelledBookings > 0 && (
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <XCircle className="h-3 w-3 text-red-500" />
                            <span>{customer.cancelledBookings} annulés</span>
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 font-semibold text-primary">
                        <DollarSign className="h-4 w-4" />
                        {customer.totalSpending} DT
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {isFrequentCustomer(customer) && (
                          <Badge variant="secondary" className="text-xs">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            Fréquent
                          </Badge>
                        )}
                        {hasRepeatedNoShows(customer) && (
                          <Badge variant="destructive" className="text-xs">
                            <AlertCircle className="h-3 w-3 mr-1" />
                            Absences
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleViewDetails(customer)}>
                            <Eye className="mr-2 h-4 w-4" />
                            Voir le profil
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleEditNotes(customer)}>
                            <Edit className="mr-2 h-4 w-4" />
                            Modifier les notes
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleEdit(customer)}>
                            <Edit className="mr-2 h-4 w-4" />
                            Modifier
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

      {/* Customer Details Sheet */}
      <Sheet open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <SheetContent className="w-full md:w-[700px] overflow-y-auto">
          {selectedCustomer && (
            <>
              <SheetHeader>
                <SheetTitle>Profil client</SheetTitle>
                <SheetDescription>
                  Historique complet et informations du client
                </SheetDescription>
              </SheetHeader>
              <div className="space-y-6 py-6">
                {/* Customer Info */}
                <Card className="border-border bg-card">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-foreground">{selectedCustomer.name}</h3>
                        <Badge className={getStatusColor(selectedCustomer.status) + " mt-2"}>
                          {getStatusLabel(selectedCustomer.status)}
                        </Badge>
                      </div>
                      {isFrequentCustomer(selectedCustomer) && (
                        <Badge variant="secondary">
                          <TrendingUp className="h-3 w-3 mr-1" />
                          Client fréquent
                        </Badge>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mt-4">
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span>{selectedCustomer.phone}</span>
                      </div>
                      {selectedCustomer.email && (
                        <div className="flex items-center gap-2 text-sm">
                          <Mail className="h-4 w-4 text-muted-foreground" />
                          <span>{selectedCustomer.email}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>Premier: {selectedCustomer.firstAppointment}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>Dernier: {selectedCustomer.lastAppointment}</span>
                      </div>
                    </div>

                    {selectedCustomer.notes && (
                      <div className="mt-4 p-3 bg-muted rounded-lg">
                        <p className="text-sm text-muted-foreground">{selectedCustomer.notes}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Statistics */}
                <Card className="border-border bg-card">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-foreground mb-4">Statistiques</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 border rounded-lg">
                        <p className="text-sm text-muted-foreground">Total rendez-vous</p>
                        <p className="text-2xl font-bold text-foreground">{selectedCustomer.totalBookings}</p>
                      </div>
                      <div className="p-3 border rounded-lg">
                        <p className="text-sm text-muted-foreground">Complétés</p>
                        <p className="text-2xl font-bold text-green-500">{selectedCustomer.completedBookings}</p>
                      </div>
                      <div className="p-3 border rounded-lg">
                        <p className="text-sm text-muted-foreground">Annulés</p>
                        <p className="text-2xl font-bold text-orange-500">{selectedCustomer.cancelledBookings}</p>
                      </div>
                      <div className="p-3 border rounded-lg">
                        <p className="text-sm text-muted-foreground">Absences</p>
                        <p className="text-2xl font-bold text-red-500">{selectedCustomer.noShowCount}</p>
                      </div>
                      <div className="p-3 border rounded-lg col-span-2">
                        <p className="text-sm text-muted-foreground">Dépenses totales</p>
                        <p className="text-2xl font-bold text-primary">{selectedCustomer.totalSpending} DT</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Booking History */}
                <Card className="border-border bg-card">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-foreground mb-4">Historique des rendez-vous</h3>
                    <div className="space-y-3">
                      {selectedCustomer.bookingHistory.map((booking) => (
                        <div key={booking.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{booking.service}</span>
                              <Badge variant="outline" className="text-xs">{booking.barber}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">{booking.date}</p>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center gap-1 font-semibold text-primary">
                              <DollarSign className="h-4 w-4" />
                              {booking.price} DT
                            </div>
                            <Badge 
                              variant={booking.status === 'completed' ? 'default' : 'destructive'}
                              className="mt-1 text-xs"
                            >
                              {booking.status === 'completed' ? 'Complété' : booking.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      {/* Edit Notes Dialog */}
      <Dialog open={isNotesOpen} onOpenChange={setIsNotesOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Modifier les notes</DialogTitle>
            <DialogDescription>
              Ajoutez ou modifiez les notes internes pour ce client
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                defaultValue={selectedCustomer?.notes}
                placeholder="Notes internes sur le client..."
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsNotesOpen(false)}>
              Annuler
            </Button>
            <Button onClick={() => setIsNotesOpen(false)}>
              Enregistrer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Customer Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Modifier le client</DialogTitle>
            <DialogDescription>
              Modifiez les informations du client
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nom</Label>
              <Input id="name" defaultValue={selectedCustomer?.name} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Téléphone</Label>
              <Input id="phone" defaultValue={selectedCustomer?.phone} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue={selectedCustomer?.email} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">Statut</Label>
              <Select defaultValue={selectedCustomer?.status}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner un statut" />
                </SelectTrigger>
                <SelectContent>
                  {statuses.filter(s => s.value !== 'all').map(status => (
                    <SelectItem key={status.value} value={status.value}>{status.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditOpen(false)}>
              Annuler
            </Button>
            <Button onClick={() => setIsEditOpen(false)}>
              Enregistrer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
