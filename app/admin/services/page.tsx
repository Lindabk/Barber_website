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
  Scissors,
  Search,
  Plus,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  Grid,
  List,
  Image as ImageIcon,
  DollarSign,
  Clock,
  Star,
  CheckCircle,
  XCircle,
  Upload,
  X,
} from 'lucide-react';
import { useState } from 'react';

type ServiceCategory = 'haircuts' | 'beard' | 'shaving' | 'haircare' | 'packages';
type ViewMode = 'table' | 'cards';

interface Service {
  id: string;
  nameFr: string;
  nameAr: string;
  descriptionFr: string;
  descriptionAr: string;
  category: ServiceCategory;
  price: number;
  duration: number;
  image?: string;
  active: boolean;
  featured: boolean;
  eligibleBarbers: string[];
  isPackage: boolean;
  packageServices?: string[];
}

export default function AdminServicesPage() {
  const { t } = useI18n();
  
  const [viewMode, setViewMode] = useState<ViewMode>('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [serviceToDelete, setServiceToDelete] = useState<string | null>(null);

  // Demo services
  const [services, setServices] = useState<Service[]>([
    {
      id: '1',
      nameFr: 'Coupe Classique',
      nameAr: 'قص كلاسيكي',
      descriptionFr: 'Coupe de cheveux classique avec finition soignée',
      descriptionAr: 'قص شعر كلاسيكي مع تشطيب أنيق',
      category: 'haircuts',
      price: 25,
      duration: 30,
      active: true,
      featured: true,
      eligibleBarbers: ['Ahmed', 'Karim', 'Youssef', 'Mohamed'],
      isPackage: false,
    },
    {
      id: '2',
      nameFr: 'Coupe Moderne',
      nameAr: 'قص عصري',
      descriptionFr: 'Coupe de cheveux tendance et stylée',
      descriptionAr: 'قص شعر عصري وأنيق',
      category: 'haircuts',
      price: 35,
      duration: 45,
      active: true,
      featured: true,
      eligibleBarbers: ['Ahmed', 'Karim', 'Youssef'],
      isPackage: false,
    },
    {
      id: '3',
      nameFr: 'Coupe Premium',
      nameAr: 'قص متميز',
      descriptionFr: 'Coupe de cheveux avec lavage et coiffage',
      descriptionAr: 'قص شعر مع غسل وتصفيف',
      category: 'haircuts',
      price: 45,
      duration: 60,
      active: true,
      featured: false,
      eligibleBarbers: ['Ahmed', 'Youssef'],
      isPackage: false,
    },
    {
      id: '4',
      nameFr: 'Taillage de Barbe',
      nameAr: 'تقليم اللحية',
      descriptionFr: 'Taillage précis de la barbe avec ciseaux',
      descriptionAr: 'تقليم دقيق للحي بالسكاكين',
      category: 'beard',
      price: 20,
      duration: 30,
      active: true,
      featured: false,
      eligibleBarbers: ['Karim', 'Mohamed'],
      isPackage: false,
    },
    {
      id: '5',
      nameFr: 'Soin Barbe Complet',
      nameAr: 'عناية كاملة باللحية',
      descriptionFr: 'Taillage, massage et huile à barbe',
      descriptionAr: 'تقليم، تدليك وزيت لحية',
      category: 'beard',
      price: 35,
      duration: 45,
      active: true,
      featured: true,
      eligibleBarbers: ['Karim'],
      isPackage: false,
    },
    {
      id: '6',
      nameFr: 'Rasage Traditionnel',
      nameAr: 'حلاقة تقليدية',
      descriptionFr: 'Rasage à la serviette chaude',
      descriptionAr: 'حلاقة بالمنشفة الساخنة',
      category: 'shaving',
      price: 30,
      duration: 30,
      active: true,
      featured: false,
      eligibleBarbers: ['Ahmed', 'Mohamed'],
      isPackage: false,
    },
    {
      id: '7',
      nameFr: 'Soin Capillaire',
      nameAr: 'عناية بالشعر',
      descriptionFr: 'Traitement profond et massage du cuir chevelu',
      descriptionAr: 'علاج عميق وتدليك فروة الرأس',
      category: 'haircare',
      price: 40,
      duration: 40,
      active: true,
      featured: false,
      eligibleBarbers: ['Youssef'],
      isPackage: false,
    },
    {
      id: '8',
      nameFr: 'Pack Complet',
      nameAr: 'باقة كاملة',
      descriptionFr: 'Coupe + Barbe + Soin capillaire',
      descriptionAr: 'قص + لحية + عناية بالشعر',
      category: 'packages',
      price: 80,
      duration: 90,
      active: true,
      featured: true,
      eligibleBarbers: ['Ahmed', 'Youssef'],
      isPackage: true,
      packageServices: ['1', '5', '7'],
    },
  ]);

  const categories = [
    { value: 'haircuts', label: 'Coupe de cheveux' },
    { value: 'beard', label: 'Barbe' },
    { value: 'shaving', label: 'Rasage' },
    { value: 'haircare', label: 'Soins capillaires' },
    { value: 'packages', label: 'Packs et offres' },
  ];

  const barbers = ['Ahmed', 'Karim', 'Youssef', 'Mohamed'];

  const stats = {
    total: services.length,
    active: services.filter(s => s.active).length,
    featured: services.filter(s => s.featured).length,
    packages: services.filter(s => s.isPackage).length,
  };

  const filteredServices = services.filter(service => {
    const matchesSearch = 
      service.nameFr.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.nameAr.includes(searchQuery) ||
      service.descriptionFr.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = categoryFilter === 'all' || service.category === categoryFilter;
    
    return matchesSearch && matchesCategory;
  });

  const getCategoryLabel = (category: ServiceCategory) => {
    return categories.find(c => c.value === category)?.label || category;
  };

  const handleToggleActive = (id: string) => {
    setServices(services.map(s => 
      s.id === id ? { ...s, active: !s.active } : s
    ));
  };

  const handleToggleFeatured = (id: string) => {
    setServices(services.map(s => 
      s.id === id ? { ...s, featured: !s.featured } : s
    ));
  };

  const handleEdit = (service: Service) => {
    setSelectedService(service);
    setIsEditOpen(true);
  };

  const handleDelete = (id: string) => {
    setServiceToDelete(id);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (serviceToDelete) {
      setServices(services.filter(s => s.id !== serviceToDelete));
    }
    setIsDeleteDialogOpen(false);
    setServiceToDelete(null);
  };

  const handlePreview = (service: Service) => {
    setSelectedService(service);
    setIsPreviewOpen(true);
  };

  const handleAddNew = () => {
    setSelectedService(null);
    setIsEditOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Services</h1>
          <p className="text-muted-foreground mt-1">Gérez vos services et tarifs</p>
        </div>
        <Button onClick={handleAddNew} className="bg-primary hover:bg-primary/90">
          <Plus className="mr-2 h-4 w-4" />
          Nouveau service
        </Button>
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
              <Scissors className="h-8 w-8 text-muted-foreground" />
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
                <p className="text-sm text-muted-foreground">En vedette</p>
                <p className="text-2xl font-bold text-primary">{stats.featured}</p>
              </div>
              <Star className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Packs</p>
                <p className="text-2xl font-bold text-blue-500">{stats.packages}</p>
              </div>
              <DollarSign className="h-8 w-8 text-blue-500" />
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
                  placeholder="Rechercher par nom ou description..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Catégorie" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les catégories</SelectItem>
                {categories.map(cat => (
                  <SelectItem key={cat.value} value={cat.value}>{cat.label}</SelectItem>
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

      {/* Services Display */}
      {viewMode === 'table' ? (
        <Card className="border-border bg-card">
          <CardContent className="p-0">
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Image</TableHead>
                    <TableHead>Nom (FR/AR)</TableHead>
                    <TableHead>Catégorie</TableHead>
                    <TableHead>Prix</TableHead>
                    <TableHead>Durée</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead>En vedette</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredServices.map((service) => (
                    <TableRow key={service.id} className="hover:bg-muted/50">
                      <TableCell>
                        {service.image ? (
                          <div className="h-12 w-12 rounded bg-muted overflow-hidden">
                            <img src={service.image} alt={service.nameFr} className="h-full w-full object-cover" />
                          </div>
                        ) : (
                          <div className="h-12 w-12 rounded bg-muted flex items-center justify-center">
                            <ImageIcon className="h-5 w-5 text-muted-foreground" />
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{service.nameFr}</p>
                          <p className="text-sm text-muted-foreground">{service.nameAr}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{getCategoryLabel(service.category)}</Badge>
                      </TableCell>
                      <TableCell className="font-semibold">
                        <div className="flex items-center gap-1">
                          <DollarSign className="h-4 w-4 text-primary" />
                          {service.price} DT
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          {service.duration} min
                        </div>
                      </TableCell>
                      <TableCell>
                        <Switch
                          checked={service.active}
                          onCheckedChange={() => handleToggleActive(service.id)}
                        />
                      </TableCell>
                      <TableCell>
                        <Switch
                          checked={service.featured}
                          onCheckedChange={() => handleToggleFeatured(service.id)}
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
                            <DropdownMenuItem onClick={() => handlePreview(service)}>
                              <Eye className="mr-2 h-4 w-4" />
                              Aperçu
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleEdit(service)}>
                              <Edit className="mr-2 h-4 w-4" />
                              Modifier
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => handleDelete(service.id)} className="text-destructive">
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredServices.map((service) => (
            <Card key={service.id} className="border-border bg-card hover:border-primary/50 transition-colors">
              <CardContent className="p-4">
                <div className="flex gap-4">
                  {service.image ? (
                    <div className="h-24 w-24 rounded-lg bg-muted overflow-hidden flex-shrink-0">
                      <img src={service.image} alt={service.nameFr} className="h-full w-full object-cover" />
                    </div>
                  ) : (
                    <div className="h-24 w-24 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                      <ImageIcon className="h-8 w-8 text-muted-foreground" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-semibold text-foreground truncate">{service.nameFr}</h3>
                        <p className="text-sm text-muted-foreground truncate">{service.nameAr}</p>
                      </div>
                      {service.featured && (
                        <Star className="h-4 w-4 text-primary flex-shrink-0" />
                      )}
                    </div>
                    <Badge variant="outline" className="mt-2 text-xs">
                      {getCategoryLabel(service.category)}
                    </Badge>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex items-center gap-1 font-semibold text-primary">
                        <DollarSign className="h-3 w-3" />
                        {service.price} DT
                      </div>
                      <div className="flex items-center gap-1 text-muted-foreground text-sm">
                        <Clock className="h-3 w-3" />
                        {service.duration} min
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-4 pt-4 border-t">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">Actif:</span>
                    <Switch
                      checked={service.active}
                      onCheckedChange={() => handleToggleActive(service.id)}
                    />
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handlePreview(service)}>
                        <Eye className="mr-2 h-4 w-4" />
                        Aperçu
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleEdit(service)}>
                        <Edit className="mr-2 h-4 w-4" />
                        Modifier
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => handleDelete(service.id)} className="text-destructive">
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

      {/* Edit/Add Service Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selectedService ? 'Modifier le service' : 'Nouveau service'}</DialogTitle>
            <DialogDescription>
              {selectedService ? 'Modifiez les informations du service' : 'Créez un nouveau service'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            {/* Image Upload */}
            <div className="space-y-2">
              <Label>Image</Label>
              <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  Cliquez pour télécharger ou glissez-déposez une image
                </p>
              </div>
            </div>

            {/* French Content */}
            <div className="space-y-3 p-4 border rounded-lg">
              <h4 className="font-semibold text-foreground">Contenu Français</h4>
              <div className="space-y-2">
                <Label htmlFor="nameFr">Nom</Label>
                <Input id="nameFr" defaultValue={selectedService?.nameFr} placeholder="Nom du service en français" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="descriptionFr">Description</Label>
                <Textarea
                  id="descriptionFr"
                  defaultValue={selectedService?.descriptionFr}
                  placeholder="Description du service en français"
                  rows={3}
                />
              </div>
            </div>

            {/* Arabic Content */}
            <div className="space-y-3 p-4 border rounded-lg">
              <h4 className="font-semibold text-foreground">المحتوى العربي</h4>
              <div className="space-y-2">
                <Label htmlFor="nameAr">الاسم</Label>
                <Input id="nameAr" defaultValue={selectedService?.nameAr} placeholder="اسم الخدمة بالعربية" dir="rtl" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="descriptionAr">الوصف</Label>
                <Textarea
                  id="descriptionAr"
                  defaultValue={selectedService?.descriptionAr}
                  placeholder="وصف الخدمة بالعربية"
                  rows={3}
                  dir="rtl"
                />
              </div>
            </div>

            {/* Pricing and Duration */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="price">Prix (DT)</Label>
                <Input id="price" type="number" defaultValue={selectedService?.price} placeholder="25" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="duration">Durée (minutes)</Label>
                <Input id="duration" type="number" defaultValue={selectedService?.duration} placeholder="30" />
              </div>
            </div>

            {/* Category */}
            <div className="space-y-2">
              <Label htmlFor="category">Catégorie</Label>
              <Select defaultValue={selectedService?.category}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner une catégorie" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(cat => (
                    <SelectItem key={cat.value} value={cat.value}>{cat.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Eligible Barbers */}
            <div className="space-y-2">
              <Label>Coiffeurs éligibles</Label>
              <div className="flex flex-wrap gap-2">
                {barbers.map(barber => (
                  <Badge key={barber} variant="outline" className="cursor-pointer hover:bg-primary/20">
                    {barber}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Options */}
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <Label htmlFor="featured">Service en vedette</Label>
                <p className="text-sm text-muted-foreground">Afficher en avant sur le site public</p>
              </div>
              <Switch id="featured" defaultChecked={selectedService?.featured} />
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <Label htmlFor="active">Service actif</Label>
                <p className="text-sm text-muted-foreground">Visible pour les clients</p>
              </div>
              <Switch id="active" defaultChecked={selectedService?.active ?? true} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditOpen(false)}>
              Annuler
            </Button>
            <Button onClick={() => setIsEditOpen(false)}>
              {selectedService ? 'Enregistrer' : 'Créer'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Service Preview Sheet */}
      <Sheet open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
        <SheetContent className="w-full md:w-[600px] overflow-y-auto">
          {selectedService && (
            <>
              <SheetHeader>
                <SheetTitle>Aperçu du service</SheetTitle>
                <SheetDescription>
                  Comment les clients verront ce service
                </SheetDescription>
              </SheetHeader>
              <div className="space-y-6 py-6">
                {/* Service Card Preview */}
                <Card className="border-border bg-card overflow-hidden">
                  {selectedService.image ? (
                    <div className="h-48 bg-muted">
                      <img src={selectedService.image} alt={selectedService.nameFr} className="h-full w-full object-cover" />
                    </div>
                  ) : (
                    <div className="h-48 bg-muted flex items-center justify-center">
                      <ImageIcon className="h-16 w-16 text-muted-foreground" />
                    </div>
                  )}
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-bold text-foreground">{selectedService.nameFr}</h3>
                      {selectedService.featured && (
                        <Star className="h-5 w-5 text-primary" />
                      )}
                    </div>
                    <p className="text-muted-foreground mb-4">{selectedService.descriptionFr}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-5 w-5 text-primary" />
                        <span className="text-2xl font-bold text-primary">{selectedService.price} DT</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>{selectedService.duration} min</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Arabic Version Preview */}
                <Card className="border-border bg-card overflow-hidden">
                  <CardContent className="p-6" dir="rtl">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-bold text-foreground">{selectedService.nameAr}</h3>
                      {selectedService.featured && (
                        <Star className="h-5 w-5 text-primary" />
                      )}
                    </div>
                    <p className="text-muted-foreground mb-4">{selectedService.descriptionAr}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-5 w-5 text-primary" />
                        <span className="text-2xl font-bold text-primary">{selectedService.price} DT</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>{selectedService.duration} min</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Service Details */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-foreground">Détails</h3>
                  <div className="space-y-2 pl-4">
                    <p><span className="text-muted-foreground">Catégorie:</span> {getCategoryLabel(selectedService.category)}</p>
                    <p><span className="text-muted-foreground">Statut:</span> {selectedService.active ? 'Actif' : 'Inactif'}</p>
                    <p><span className="text-muted-foreground">En vedette:</span> {selectedService.featured ? 'Oui' : 'Non'}</p>
                    <p><span className="text-muted-foreground">Pack:</span> {selectedService.isPackage ? 'Oui' : 'Non'}</p>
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
              Êtes-vous sûr de vouloir supprimer ce service ? Cette action est irréversible.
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
