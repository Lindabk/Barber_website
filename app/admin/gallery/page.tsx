'use client';

import { useI18n } from '@/lib/i18n/context';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Image as ImageIcon,
  Upload,
  Trash2,
  Edit,
  Eye,
  Star,
  MoreHorizontal,
  Search,
  Filter,
  Grid,
  List,
  X,
  Check,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';
import { useState } from 'react';

type PhotoStatus = 'active' | 'inactive';

interface Photo {
  id: string;
  url: string;
  descriptionFr: string;
  descriptionAr: string;
  category: string;
  order: number;
  featured: boolean;
  status: PhotoStatus;
  uploadedAt: string;
}

export default function AdminGalleryPage() {
  const { t } = useI18n();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);

  // Demo photos
  const [photos, setPhotos] = useState<Photo[]>([
    {
      id: '1',
      url: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=400',
      descriptionFr: 'Coupe moderne',
      descriptionAr: 'قص عصري',
      category: 'haircuts',
      order: 1,
      featured: true,
      status: 'active',
      uploadedAt: '2024-12-01',
    },
    {
      id: '2',
      url: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=400',
      descriptionFr: 'Soin barbe',
      descriptionAr: 'عناية باللحية',
      category: 'beard',
      order: 2,
      featured: true,
      status: 'active',
      uploadedAt: '2024-12-02',
    },
    {
      id: '3',
      url: 'https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?w=400',
      descriptionFr: 'Rasage traditionnel',
      descriptionAr: 'حلاقة تقليدية',
      category: 'shaves',
      order: 3,
      featured: false,
      status: 'active',
      uploadedAt: '2024-12-03',
    },
    {
      id: '4',
      url: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400',
      descriptionFr: 'Pack complet',
      descriptionAr: 'باقة كاملة',
      category: 'packages',
      order: 4,
      featured: false,
      status: 'active',
      uploadedAt: '2024-12-04',
    },
    {
      id: '5',
      url: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400',
      descriptionFr: 'Coupe classique',
      descriptionAr: 'قص كلاسيكي',
      category: 'haircuts',
      order: 5,
      featured: false,
      status: 'inactive',
      uploadedAt: '2024-12-05',
    },
  ]);

  const categories = [
    { value: 'all', label: 'Toutes les catégories' },
    { value: 'haircuts', label: 'Coupes' },
    { value: 'beard', label: 'Barbe' },
    { value: 'shaves', label: 'Rasage' },
    { value: 'packages', label: 'Packs' },
    { value: 'salon', label: 'Salon' },
  ];

  const stats = {
    total: photos.length,
    active: photos.filter(p => p.status === 'active').length,
    featured: photos.filter(p => p.featured).length,
  };

  const filteredPhotos = photos.filter(photo => {
    const matchesSearch = 
      photo.descriptionFr.toLowerCase().includes(searchQuery.toLowerCase()) ||
      photo.descriptionAr.includes(searchQuery);
    
    const matchesCategory = categoryFilter === 'all' || photo.category === categoryFilter;
    
    return matchesSearch && matchesCategory;
  }).sort((a, b) => a.order - b.order);

  const getCategoryLabel = (category: string) => {
    return categories.find(c => c.value === category)?.label || category;
  };

  const handleToggleFeatured = (photo: Photo) => {
    setPhotos(photos.map(p => 
      p.id === photo.id ? { ...p, featured: !p.featured } : p
    ));
  };

  const handleToggleStatus = (photo: Photo) => {
    setPhotos(photos.map(p => 
      p.id === photo.id ? { ...p, status: p.status === 'active' ? 'inactive' : 'active' } : p
    ));
  };

  const handleDelete = (photo: Photo) => {
    setPhotos(photos.filter(p => p.id !== photo.id));
  };

  const handleEdit = (photo: Photo) => {
    setSelectedPhoto(photo);
    setIsEditDialogOpen(true);
  };

  const handleMoveUp = (photo: Photo) => {
    const currentIndex = photos.findIndex(p => p.id === photo.id);
    if (currentIndex > 0) {
      const newPhotos = [...photos];
      [newPhotos[currentIndex - 1], newPhotos[currentIndex]] = 
      [newPhotos[currentIndex], newPhotos[currentIndex - 1]];
      setPhotos(newPhotos.map((p, i) => ({ ...p, order: i + 1 })));
    }
  };

  const handleMoveDown = (photo: Photo) => {
    const currentIndex = photos.findIndex(p => p.id === photo.id);
    if (currentIndex < photos.length - 1) {
      const newPhotos = [...photos];
      [newPhotos[currentIndex], newPhotos[currentIndex + 1]] = 
      [newPhotos[currentIndex + 1], newPhotos[currentIndex]];
      setPhotos(newPhotos.map((p, i) => ({ ...p, order: i + 1 })));
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Galerie</h1>
          <p className="text-muted-foreground mt-1">Gérez vos photos et images</p>
        </div>
        <Button onClick={() => setIsUploadDialogOpen(true)} className="bg-primary hover:bg-primary/90">
          <Upload className="mr-2 h-4 w-4" />
          Télécharger
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total</p>
                <p className="text-2xl font-bold text-foreground">{stats.total}</p>
              </div>
              <ImageIcon className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Actives</p>
                <p className="text-2xl font-bold text-green-500">{stats.active}</p>
              </div>
              <Check className="h-8 w-8 text-green-500" />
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
      </div>

      {/* Filters */}
      <Card className="border-border bg-card">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Rechercher par description..."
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
                {categories.map(category => (
                  <SelectItem key={category.value} value={category.value}>{category.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="flex gap-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="icon"
                onClick={() => setViewMode('grid')}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="icon"
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Photos Grid/List */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredPhotos.map((photo) => (
            <Card key={photo.id} className="border-border bg-card overflow-hidden group">
              <div className="relative aspect-square">
                <img
                  src={photo.url}
                  alt={photo.descriptionFr}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <Button size="icon" variant="secondary" onClick={() => handleEdit(photo)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="secondary" onClick={() => handleToggleFeatured(photo)}>
                    <Star className={`h-4 w-4 ${photo.featured ? 'fill-primary text-primary' : ''}`} />
                  </Button>
                  <Button size="icon" variant="destructive" onClick={() => handleDelete(photo)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                {photo.featured && (
                  <div className="absolute top-2 right-2">
                    <Star className="h-5 w-5 fill-primary text-primary" />
                  </div>
                )}
                {photo.status === 'inactive' && (
                  <div className="absolute top-2 left-2">
                    <Badge variant="secondary" className="bg-gray-500 text-white">
                      Inactif
                    </Badge>
                  </div>
                )}
              </div>
              <CardContent className="p-3">
                <p className="font-medium text-sm text-foreground truncate">{photo.descriptionFr}</p>
                <p className="text-xs text-muted-foreground mt-1">{getCategoryLabel(photo.category)}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="border-border bg-card">
          <CardContent className="p-0">
            <div className="divide-y">
              {filteredPhotos.map((photo, index) => (
                <div key={photo.id} className="flex items-center gap-4 p-4 hover:bg-muted/50">
                  <img
                    src={photo.url}
                    alt={photo.descriptionFr}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{photo.descriptionFr}</p>
                    <p className="text-sm text-muted-foreground">{getCategoryLabel(photo.category)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleMoveUp(photo)}
                      disabled={index === 0}
                    >
                      <ArrowUp className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleMoveDown(photo)}
                      disabled={index === filteredPhotos.length - 1}
                    >
                      <ArrowDown className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex items-center gap-2">
                    {photo.featured && (
                      <Badge variant="secondary" className="bg-primary text-primary-foreground">
                        <Star className="h-3 w-3 mr-1 fill-current" />
                        Vedette
                      </Badge>
                    )}
                    {photo.status === 'active' ? (
                      <Badge className="bg-green-500 text-white">Actif</Badge>
                    ) : (
                      <Badge variant="secondary" className="bg-gray-500 text-white">Inactif</Badge>
                    )}
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleEdit(photo)}>
                        <Edit className="mr-2 h-4 w-4" />
                        Modifier
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleToggleFeatured(photo)}>
                        <Star className="mr-2 h-4 w-4" />
                        {photo.featured ? 'Retirer vedette' : 'Marquer vedette'}
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => handleToggleStatus(photo)}>
                        {photo.status === 'active' ? (
                          <>
                            <X className="mr-2 h-4 w-4" />
                            Désactiver
                          </>
                        ) : (
                          <>
                            <Check className="mr-2 h-4 w-4" />
                            Activer
                          </>
                        )}
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => handleDelete(photo)} className="text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Supprimer
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Upload Dialog */}
      <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Télécharger des photos</DialogTitle>
            <DialogDescription>
              Sélectionnez des photos à ajouter à votre galerie
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
              <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                Glissez-déposez vos photos ici ou cliquez pour sélectionner
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsUploadDialogOpen(false)}>
              Annuler
            </Button>
            <Button onClick={() => setIsUploadDialogOpen(false)}>
              Télécharger
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Modifier la photo</DialogTitle>
            <DialogDescription>
              Modifiez les informations de la photo
            </DialogDescription>
          </DialogHeader>
          {selectedPhoto && (
            <div className="space-y-4 py-4">
              <img
                src={selectedPhoto.url}
                alt={selectedPhoto.descriptionFr}
                className="w-full h-48 object-cover rounded"
              />
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="descFr">Description (Français)</Label>
                  <Input
                    id="descFr"
                    defaultValue={selectedPhoto.descriptionFr}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="descAr">Description (Arabe)</Label>
                  <Input
                    id="descAr"
                    defaultValue={selectedPhoto.descriptionAr}
                    dir="rtl"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Catégorie</Label>
                <Select defaultValue={selectedPhoto.category}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.filter(c => c.value !== 'all').map(category => (
                      <SelectItem key={category.value} value={category.value}>{category.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Annuler
            </Button>
            <Button onClick={() => setIsEditDialogOpen(false)}>
              Enregistrer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
