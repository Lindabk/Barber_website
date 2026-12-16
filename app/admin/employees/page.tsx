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
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import {
  Users,
  Search,
  Plus,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  Grid,
  List,
  Image as ImageIcon,
  Star,
  CheckCircle,
  XCircle,
  Upload,
  Calendar,
  Scissors,
  Award,
  Mail,
  Phone,
  MapPin,
  Clock,
  Shield,
  UserPlus,
} from 'lucide-react';
import { useState } from 'react';

type ViewMode = 'table' | 'cards';
type StaffRole = 'owner' | 'barber' | 'staff';
type WorkingDay = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

interface Barber {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  jobTitle: string;
  specialties: string[];
  experience: number; // years
  bio: string;
  photo?: string;
  active: boolean;
  assignedServices: string[];
  rating: number;
  totalAppointments: number;
  email?: string;
  phone?: string;
  role: StaffRole;
  schedule: {
    [key in WorkingDay]: {
      enabled: boolean;
      startTime: string;
      endTime: string;
    };
  };
}

export default function AdminEmployeesPage() {
  const { t } = useI18n();
  
  const [viewMode, setViewMode] = useState<ViewMode>('cards');
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [selectedBarber, setSelectedBarber] = useState<Barber | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [barberToDelete, setBarberToDelete] = useState<string | null>(null);
  const [isStaffAccountOpen, setIsStaffAccountOpen] = useState(false);

  // Demo barbers
  const [barbers, setBarbers] = useState<Barber[]>([
    {
      id: '1',
      firstName: 'Ahmed',
      lastName: 'Ben Ali',
      fullName: 'Ahmed Ben Ali',
      jobTitle: 'Maître Coiffeur',
      specialties: ['Coupe Classique', 'Coupe Moderne', 'Rasage Traditionnel'],
      experience: 12,
      bio: 'Expert en coiffure masculine avec plus de 12 ans d\'expérience. Spécialisé dans les coupes classiques et modernes.',
      active: true,
      assignedServices: ['1', '2', '3', '6'],
      rating: 4.8,
      totalAppointments: 1250,
      email: 'ahmed@vipsalon.tn',
      phone: '+216 71 123 456',
      role: 'barber',
      schedule: {
        monday: { enabled: true, startTime: '08:00', endTime: '19:00' },
        tuesday: { enabled: true, startTime: '08:00', endTime: '19:00' },
        wednesday: { enabled: true, startTime: '08:00', endTime: '19:00' },
        thursday: { enabled: true, startTime: '08:00', endTime: '19:00' },
        friday: { enabled: true, startTime: '08:00', endTime: '19:00' },
        saturday: { enabled: true, startTime: '08:00', endTime: '19:00' },
        sunday: { enabled: false, startTime: '08:00', endTime: '19:00' },
      },
    },
    {
      id: '2',
      firstName: 'Karim',
      lastName: 'Tounsi',
      fullName: 'Karim Tounsi',
      jobTitle: 'Barbier Expert',
      specialties: ['Taillage de Barbe', 'Soin Barbe Complet', 'Coupe Moderne'],
      experience: 8,
      bio: 'Spécialiste de la barbe et des soins capillaires. Passionné par les tendances modernes.',
      active: true,
      assignedServices: ['2', '4', '5'],
      rating: 4.9,
      totalAppointments: 980,
      email: 'karim@vipsalon.tn',
      phone: '+216 72 234 567',
      role: 'barber',
      schedule: {
        monday: { enabled: true, startTime: '09:00', endTime: '18:00' },
        tuesday: { enabled: true, startTime: '09:00', endTime: '18:00' },
        wednesday: { enabled: true, startTime: '09:00', endTime: '18:00' },
        thursday: { enabled: true, startTime: '09:00', endTime: '18:00' },
        friday: { enabled: true, startTime: '09:00', endTime: '18:00' },
        saturday: { enabled: true, startTime: '09:00', endTime: '18:00' },
        sunday: { enabled: false, startTime: '09:00', endTime: '18:00' },
      },
    },
    {
      id: '3',
      firstName: 'Youssef',
      lastName: 'Hammami',
      fullName: 'Youssef Hammami',
      jobTitle: 'Coiffeur Senior',
      specialties: ['Coupe Premium', 'Soin Capillaire', 'Pack Complet'],
      experience: 6,
      bio: 'Coiffeur senior avec une expertise en soins capillaires et packs complets.',
      active: true,
      assignedServices: ['3', '7', '8'],
      rating: 4.7,
      totalAppointments: 750,
      email: 'youssef@vipsalon.tn',
      phone: '+216 73 345 678',
      role: 'barber',
      schedule: {
        monday: { enabled: true, startTime: '08:00', endTime: '19:00' },
        tuesday: { enabled: true, startTime: '08:00', endTime: '19:00' },
        wednesday: { enabled: false, startTime: '08:00', endTime: '19:00' },
        thursday: { enabled: true, startTime: '08:00', endTime: '19:00' },
        friday: { enabled: true, startTime: '08:00', endTime: '19:00' },
        saturday: { enabled: true, startTime: '08:00', endTime: '19:00' },
        sunday: { enabled: false, startTime: '08:00', endTime: '19:00' },
      },
    },
    {
      id: '4',
      firstName: 'Mohamed',
      lastName: 'Kaddour',
      fullName: 'Mohamed Kaddour',
      jobTitle: 'Coiffeur Junior',
      specialties: ['Coupe Classique', 'Taillage de Barbe'],
      experience: 2,
      bio: 'Coiffeur junior motivé et en formation continue.',
      active: true,
      assignedServices: ['1', '4'],
      rating: 4.5,
      totalAppointments: 320,
      email: 'mohamed@vipsalon.tn',
      phone: '+216 74 456 789',
      role: 'staff',
      schedule: {
        monday: { enabled: true, startTime: '10:00', endTime: '18:00' },
        tuesday: { enabled: true, startTime: '10:00', endTime: '18:00' },
        wednesday: { enabled: true, startTime: '10:00', endTime: '18:00' },
        thursday: { enabled: true, startTime: '10:00', endTime: '18:00' },
        friday: { enabled: true, startTime: '10:00', endTime: '18:00' },
        saturday: { enabled: true, startTime: '10:00', endTime: '18:00' },
        sunday: { enabled: false, startTime: '10:00', endTime: '18:00' },
      },
    },
  ]);

  const roles = [
    { value: 'owner', label: 'Propriétaire' },
    { value: 'barber', label: 'Coiffeur' },
    { value: 'staff', label: 'Personnel' },
  ];

  const specialties = [
    'Coupe Classique',
    'Coupe Moderne',
    'Coupe Premium',
    'Taillage de Barbe',
    'Soin Barbe Complet',
    'Rasage Traditionnel',
    'Soin Capillaire',
    'Pack Complet',
  ];

  const daysOfWeek = [
    { value: 'monday', label: 'Lundi' },
    { value: 'tuesday', label: 'Mardi' },
    { value: 'wednesday', label: 'Mercredi' },
    { value: 'thursday', label: 'Jeudi' },
    { value: 'friday', label: 'Vendredi' },
    { value: 'saturday', label: 'Samedi' },
    { value: 'sunday', label: 'Dimanche' },
  ];

  const stats = {
    total: barbers.length,
    active: barbers.filter(b => b.active).length,
    barbers: barbers.filter(b => b.role === 'barber').length,
    totalAppointments: barbers.reduce((sum, b) => sum + b.totalAppointments, 0),
  };

  const filteredBarbers = barbers.filter(barber => {
    const matchesSearch = 
      barber.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      barber.jobTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      barber.specialties.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesRole = roleFilter === 'all' || barber.role === roleFilter;
    
    return matchesSearch && matchesRole;
  });

  const getRoleLabel = (role: StaffRole) => {
    return roles.find(r => r.value === role)?.label || role;
  };

  const handleToggleActive = (id: string) => {
    setBarbers(barbers.map(b => 
      b.id === id ? { ...b, active: !b.active } : b
    ));
  };

  const handleEdit = (barber: Barber) => {
    setSelectedBarber(barber);
    setIsEditOpen(true);
  };

  const handleDelete = (id: string) => {
    setBarberToDelete(id);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (barberToDelete) {
      setBarbers(barbers.filter(b => b.id !== barberToDelete));
    }
    setIsDeleteDialogOpen(false);
    setBarberToDelete(null);
  };

  const handlePreview = (barber: Barber) => {
    setSelectedBarber(barber);
    setIsPreviewOpen(true);
  };

  const handleAddNew = () => {
    setSelectedBarber(null);
    setIsEditOpen(true);
  };

  const handleInviteStaff = () => {
    setIsStaffAccountOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Coiffeurs & Personnel</h1>
          <p className="text-muted-foreground mt-1">Gérez votre équipe</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleInviteStaff}>
            <UserPlus className="mr-2 h-4 w-4" />
            Inviter du personnel
          </Button>
          <Button onClick={handleAddNew} className="bg-primary hover:bg-primary/90">
            <Plus className="mr-2 h-4 w-4" />
            Nouveau coiffeur
          </Button>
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
              <Users className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Actifs</p>
                <p className="text-2xl font-bold text-green-500">{stats.active}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Coiffeurs</p>
                <p className="text-2xl font-bold text-primary">{stats.barbers}</p>
              </div>
              <Scissors className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Rendez-vous</p>
                <p className="text-2xl font-bold text-blue-500">{stats.totalAppointments}</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-500" />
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
                  placeholder="Rechercher par nom, titre ou spécialité..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Rôle" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les rôles</SelectItem>
                {roles.map(role => (
                  <SelectItem key={role.value} value={role.value}>{role.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="flex bg-muted rounded-lg p-1">
              <Button
                variant={viewMode === 'table' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('table')}
              >
                <List className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'cards' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('cards')}
              >
                <Grid className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Barbers Display */}
      {viewMode === 'table' ? (
        <Card className="border-border bg-card">
          <CardContent className="p-0">
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Photo</TableHead>
                    <TableHead>Nom</TableHead>
                    <TableHead>Titre</TableHead>
                    <TableHead>Spécialités</TableHead>
                    <TableHead>Expérience</TableHead>
                    <TableHead>Note</TableHead>
                    <TableHead>Rendez-vous</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredBarbers.map((barber) => (
                    <TableRow key={barber.id} className="hover:bg-muted/50">
                      <TableCell>
                        {barber.photo ? (
                          <div className="h-12 w-12 rounded-full bg-muted overflow-hidden">
                            <img src={barber.photo} alt={barber.fullName} className="h-full w-full object-cover" />
                          </div>
                        ) : (
                          <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                            <Users className="h-5 w-5 text-muted-foreground" />
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{barber.fullName}</p>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Mail className="h-3 w-3" />
                            {barber.email}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{barber.jobTitle}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1 max-w-[200px]">
                          {barber.specialties.slice(0, 2).map((spec, i) => (
                            <Badge key={i} variant="secondary" className="text-xs">
                              {spec}
                            </Badge>
                          ))}
                          {barber.specialties.length > 2 && (
                            <Badge variant="secondary" className="text-xs">
                              +{barber.specialties.length - 2}
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Award className="h-4 w-4" />
                          {barber.experience} ans
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-primary" />
                          <span className="font-semibold">{barber.rating}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          {barber.totalAppointments}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Switch
                          checked={barber.active}
                          onCheckedChange={() => handleToggleActive(barber.id)}
                        />
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handlePreview(barber)}>
                              <Eye className="mr-2 h-4 w-4" />
                              Aperçu
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleEdit(barber)}>
                              <Edit className="mr-2 h-4 w-4" />
                              Modifier
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => handleDelete(barber.id)} className="text-destructive">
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
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBarbers.map((barber) => (
            <Card key={barber.id} className="border-border bg-card hover:border-primary/50 transition-colors overflow-hidden">
              <div className="relative h-32 bg-gradient-to-br from-primary/20 to-primary/5">
                {barber.photo ? (
                  <img src={barber.photo} alt={barber.fullName} className="h-full w-full object-cover opacity-50" />
                ) : (
                  <div className="h-full w-full flex items-center justify-center">
                    <Users className="h-16 w-16 text-muted-foreground/50" />
                  </div>
                )}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background to-transparent">
                  <div className="flex items-center justify-between">
                    <Badge variant={barber.active ? 'default' : 'secondary'}>
                      {barber.active ? 'Actif' : 'Inactif'}
                    </Badge>
                    <div className="flex items-center gap-1 text-sm">
                      <Star className="h-4 w-4 text-primary" />
                      <span className="font-semibold">{barber.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
              <CardContent className="p-4">
                <div className="flex items-start gap-4 -mt-12 mb-4">
                  {barber.photo ? (
                    <div className="h-20 w-20 rounded-full bg-muted overflow-hidden border-4 border-card flex-shrink-0">
                      <img src={barber.photo} alt={barber.fullName} className="h-full w-full object-cover" />
                    </div>
                  ) : (
                    <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center border-4 border-card flex-shrink-0">
                      <Users className="h-8 w-8 text-muted-foreground" />
                    </div>
                  )}
                  <div className="flex-1 pt-10">
                    <h3 className="font-bold text-foreground">{barber.fullName}</h3>
                    <p className="text-sm text-muted-foreground">{barber.jobTitle}</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Award className="h-4 w-4" />
                    <span>{barber.experience} ans d'expérience</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{barber.totalAppointments} rendez-vous</span>
                  </div>
                  
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Spécialités</p>
                    <div className="flex flex-wrap gap-1">
                      {barber.specialties.slice(0, 3).map((spec, i) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {spec}
                        </Badge>
                      ))}
                      {barber.specialties.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{barber.specialties.length - 3}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-4 pt-4 border-t">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">Actif:</span>
                    <Switch
                      checked={barber.active}
                      onCheckedChange={() => handleToggleActive(barber.id)}
                    />
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handlePreview(barber)}>
                        <Eye className="mr-2 h-4 w-4" />
                        Aperçu
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleEdit(barber)}>
                        <Edit className="mr-2 h-4 w-4" />
                        Modifier
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => handleDelete(barber.id)} className="text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Supprimer
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Edit/Add Barber Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selectedBarber ? 'Modifier le coiffeur' : 'Nouveau coiffeur'}</DialogTitle>
            <DialogDescription>
              {selectedBarber ? 'Modifiez les informations du coiffeur' : 'Créez un nouveau coiffeur'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            {/* Profile Photo */}
            <div className="space-y-2">
              <Label>Photo de profil</Label>
              <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  Cliquez pour télécharger ou glissez-déposez une photo
                </p>
              </div>
            </div>

            {/* Personal Information */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">Prénom</Label>
                <Input id="firstName" defaultValue={selectedBarber?.firstName} placeholder="Ahmed" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Nom</Label>
                <Input id="lastName" defaultValue={selectedBarber?.lastName} placeholder="Ben Ali" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="jobTitle">Titre du poste</Label>
              <Input id="jobTitle" defaultValue={selectedBarber?.jobTitle} placeholder="Maître Coiffeur" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue={selectedBarber?.email} placeholder="ahmed@vipsalon.tn" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Téléphone</Label>
                <Input id="phone" defaultValue={selectedBarber?.phone} placeholder="+216 71 123 456" />
              </div>
            </div>

            {/* Role */}
            <div className="space-y-2">
              <Label htmlFor="role">Rôle</Label>
              <Select defaultValue={selectedBarber?.role}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner un rôle" />
                </SelectTrigger>
                <SelectContent>
                  {roles.map(role => (
                    <SelectItem key={role.value} value={role.value}>{role.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Bio */}
            <div className="space-y-2">
              <Label htmlFor="bio">Biographie</Label>
              <Textarea
                id="bio"
                defaultValue={selectedBarber?.bio}
                placeholder="Description du coiffeur..."
                rows={3}
              />
            </div>

            {/* Experience */}
            <div className="space-y-2">
              <Label htmlFor="experience">Expérience (années)</Label>
              <Input id="experience" type="number" defaultValue={selectedBarber?.experience} placeholder="5" />
            </div>

            {/* Specialties */}
            <div className="space-y-2">
              <Label>Spécialités</Label>
              <div className="flex flex-wrap gap-2">
                {specialties.map(spec => (
                  <Badge key={spec} variant="outline" className="cursor-pointer hover:bg-primary/20">
                    {spec}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Working Schedule */}
            <div className="space-y-3 p-4 border rounded-lg">
              <h4 className="font-semibold text-foreground flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Horaires de travail
              </h4>
              <div className="space-y-2">
                {daysOfWeek.map(day => (
                  <div key={day.value} className="flex items-center gap-4">
                    <div className="w-24 text-sm">{day.label}</div>
                    <Switch defaultChecked={selectedBarber?.schedule[day.value as WorkingDay]?.enabled} />
                    <Input 
                      type="time" 
                      defaultValue={selectedBarber?.schedule[day.value as WorkingDay]?.startTime}
                      className="w-28"
                    />
                    <span className="text-muted-foreground">-</span>
                    <Input 
                      type="time" 
                      defaultValue={selectedBarber?.schedule[day.value as WorkingDay]?.endTime}
                      className="w-28"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Active Status */}
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <Label htmlFor="active">Compte actif</Label>
                <p className="text-sm text-muted-foreground">Visible pour les clients</p>
              </div>
              <Switch id="active" defaultChecked={selectedBarber?.active ?? true} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditOpen(false)}>
              Annuler
            </Button>
            <Button onClick={() => setIsEditOpen(false)}>
              {selectedBarber ? 'Enregistrer' : 'Créer'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Barber Preview Sheet */}
      <Sheet open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
        <SheetContent className="w-full md:w-[600px] overflow-y-auto">
          {selectedBarber && (
            <>
              <SheetHeader>
                <SheetTitle>Profil du coiffeur</SheetTitle>
                <SheetDescription>
                  Comment les clients verront ce coiffeur
                </SheetDescription>
              </SheetHeader>
              <div className="space-y-6 py-6">
                {/* Profile Card Preview */}
                <Card className="border-border bg-card overflow-hidden">
                  <div className="relative h-48 bg-gradient-to-br from-primary/20 to-primary/5">
                    {selectedBarber.photo ? (
                      <img src={selectedBarber.photo} alt={selectedBarber.fullName} className="h-full w-full object-cover opacity-50" />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center">
                        <Users className="h-20 w-20 text-muted-foreground/50" />
                      </div>
                    )}
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4 -mt-16 mb-4">
                      {selectedBarber.photo ? (
                        <div className="h-28 w-28 rounded-full bg-muted overflow-hidden border-4 border-card flex-shrink-0">
                          <img src={selectedBarber.photo} alt={selectedBarber.fullName} className="h-full w-full object-cover" />
                        </div>
                      ) : (
                        <div className="h-28 w-28 rounded-full bg-muted flex items-center justify-center border-4 border-card flex-shrink-0">
                          <Users className="h-12 w-12 text-muted-foreground" />
                        </div>
                      )}
                      <div className="flex-1 pt-14">
                        <h3 className="text-xl font-bold text-foreground">{selectedBarber.fullName}</h3>
                        <p className="text-muted-foreground">{selectedBarber.jobTitle}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 text-primary" />
                            <span className="font-semibold">{selectedBarber.rating}</span>
                          </div>
                          <span className="text-muted-foreground">•</span>
                          <span className="text-muted-foreground">{selectedBarber.totalAppointments} rendez-vous</span>
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground mb-4">{selectedBarber.bio}</p>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <Award className="h-4 w-4 text-primary" />
                        <span>{selectedBarber.experience} ans d'expérience</span>
                      </div>
                      {selectedBarber.email && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Mail className="h-4 w-4" />
                          <span>{selectedBarber.email}</span>
                        </div>
                      )}
                      {selectedBarber.phone && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Phone className="h-4 w-4" />
                          <span>{selectedBarber.phone}</span>
                        </div>
                      )}
                    </div>

                    <div className="mt-4">
                      <p className="text-sm font-semibold mb-2">Spécialités</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedBarber.specialties.map((spec, i) => (
                          <Badge key={i} variant="outline">
                            {spec}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Schedule Preview */}
                <Card className="border-border bg-card">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      Horaires de travail
                    </h3>
                    <div className="space-y-2">
                      {daysOfWeek.map(day => {
                        const schedule = selectedBarber.schedule[day.value as WorkingDay];
                        return (
                          <div key={day.value} className="flex items-center justify-between text-sm">
                            <span className={schedule.enabled ? 'text-foreground' : 'text-muted-foreground'}>
                              {day.label}
                            </span>
                            {schedule.enabled ? (
                              <span className="text-muted-foreground">
                                {schedule.startTime} - {schedule.endTime}
                              </span>
                            ) : (
                              <span className="text-muted-foreground">Fermé</span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>

                {/* Details */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-foreground">Détails</h3>
                  <div className="space-y-2 pl-4">
                    <p><span className="text-muted-foreground">Rôle:</span> {getRoleLabel(selectedBarber.role)}</p>
                    <p><span className="text-muted-foreground">Statut:</span> {selectedBarber.active ? 'Actif' : 'Inactif'}</p>
                    <p><span className="text-muted-foreground">Services assignés:</span> {selectedBarber.assignedServices.length}</p>
                  </div>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmer la suppression</DialogTitle>
            <DialogDescription>
              Êtes-vous sûr de vouloir supprimer ce coiffeur ? Cette action est irréversible.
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

      {/* Staff Account Invitation Dialog */}
      <Dialog open={isStaffAccountOpen} onOpenChange={setIsStaffAccountOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Inviter du personnel</DialogTitle>
            <DialogDescription>
              Envoyez une invitation par email pour créer un compte personnel
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="inviteEmail">Email</Label>
              <Input id="inviteEmail" type="email" placeholder="email@exemple.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="inviteRole">Rôle</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner un rôle" />
                </SelectTrigger>
                <SelectContent>
                  {roles.filter(r => r.value !== 'owner').map(role => (
                    <SelectItem key={role.value} value={role.value}>{role.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 p-4 border rounded-lg">
              <h4 className="font-semibold text-foreground flex items-center gap-2">
                <Shield className="h-4 w-4" />
                Permissions
              </h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>• Voir les rendez-vous assignés</p>
                <p>• Gérer son propre calendrier</p>
                <p>• Accès limité aux paramètres</p>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsStaffAccountOpen(false)}>
              Annuler
            </Button>
            <Button onClick={() => setIsStaffAccountOpen(false)}>
              Envoyer l'invitation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
