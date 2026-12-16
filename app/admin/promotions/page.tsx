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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Megaphone,
  Plus,
  Trash2,
  Edit,
  Eye,
  MoreHorizontal,
  Percent,
  DollarSign,
  Calendar,
  Tag,
  Check,
  X,
  Clock,
  Zap,
} from 'lucide-react';
import { useState } from 'react';

type DiscountType = 'percentage' | 'fixed';
type PromotionStatus = 'active' | 'expired' | 'scheduled';

interface Promotion {
  id: string;
  nameFr: string;
  nameAr: string;
  descriptionFr: string;
  descriptionAr: string;
  discountType: DiscountType;
  discountValue: number;
  discountCode?: string;
  eligibleServices: string[];
  startDate: string;
  endDate: string;
  usageLimit?: number;
  usedCount: number;
  status: PromotionStatus;
  active: boolean;
}

export default function AdminPromotionsPage() {
  const { t } = useI18n();
  
  const [viewMode, setViewMode] = useState<'all' | 'active' | 'expired'>('all');
  const [selectedPromotion, setSelectedPromotion] = useState<Promotion | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isPreviewDialogOpen, setIsPreviewDialogOpen] = useState(false);

  // Demo promotions
  const [promotions, setPromotions] = useState<Promotion[]>([
    {
      id: '1',
      nameFr: 'Pack Complet -20%',
      nameAr: 'باقة كاملة -20%',
      descriptionFr: 'Profitez de 20% de réduction sur notre pack complet',
      descriptionAr: 'استفد من خصم 20% على باقتنا الكاملة',
      discountType: 'percentage',
      discountValue: 20,
      discountCode: 'VIP20',
      eligibleServices: ['1', '2', '8'],
      startDate: '2024-12-01',
      endDate: '2024-12-31',
      usageLimit: 100,
      usedCount: 45,
      status: 'active',
      active: true,
    },
    {
      id: '2',
      nameFr: '-10 DT Première visite',
      nameAr: '-10 دت أول زيارة',
      descriptionFr: '10 DT de réduction pour votre première visite',
      descriptionAr: 'خصم 10 دت لأول زيارة لك',
      discountType: 'fixed',
      discountValue: 10,
      discountCode: 'NEW10',
      eligibleServices: ['1', '3'],
      startDate: '2024-11-01',
      endDate: '2025-01-31',
      usageLimit: 50,
      usedCount: 32,
      status: 'active',
      active: true,
    },
    {
      id: '3',
      nameFr: 'Soin Barbe -15%',
      nameAr: 'عناية باللحية -15%',
      descriptionFr: '15% de réduction sur tous les soins de barbe',
      descriptionAr: 'خصم 15% على جميع عنايات اللحية',
      discountType: 'percentage',
      discountValue: 15,
      discountCode: 'BEARD15',
      eligibleServices: ['5', '6'],
      startDate: '2025-01-01',
      endDate: '2025-01-31',
      usageLimit: 200,
      usedCount: 0,
      status: 'scheduled',
      active: true,
    },
    {
      id: '4',
      nameFr: 'Offre Été 2024',
      nameAr: 'عرض صيف 2024',
      descriptionFr: 'Promotion estivale expirée',
      descriptionAr: 'عرض صيفي منتهي',
      discountType: 'percentage',
      discountValue: 25,
      discountCode: 'SUMMER24',
      eligibleServices: ['1', '2', '3', '4'],
      startDate: '2024-06-01',
      endDate: '2024-08-31',
      usageLimit: 500,
      usedCount: 487,
      status: 'expired',
      active: false,
    },
  ]);

  const services = [
    { value: '1', label: 'Coupe Classique' },
    { value: '2', label: 'Coupe Moderne' },
    { value: '3', label: 'Coupe Premium' },
    { value: '4', label: 'Pack Complet' },
    { value: '5', label: 'Taillage de Barbe' },
    { value: '6', label: 'Soin Barbe Complet' },
    { value: '8', label: 'Rasage Traditionnel' },
  ];

  const stats = {
    total: promotions.length,
    active: promotions.filter(p => p.status === 'active' && p.active).length,
    scheduled: promotions.filter(p => p.status === 'scheduled').length,
    expired: promotions.filter(p => p.status === 'expired').length,
  };

  const filteredPromotions = promotions.filter(promotion => {
    if (viewMode === 'all') return true;
    if (viewMode === 'active') return promotion.status === 'active' && promotion.active;
    if (viewMode === 'expired') return promotion.status === 'expired';
    return true;
  });

  const getStatusLabel = (status: PromotionStatus) => {
    switch (status) {
      case 'active': return 'Active';
      case 'scheduled': return 'Planifiée';
      case 'expired': return 'Expirée';
      default: return status;
    }
  };

  const getStatusColor = (status: PromotionStatus) => {
    switch (status) {
      case 'active': return 'bg-green-500 text-white';
      case 'scheduled': return 'bg-blue-500 text-white';
      case 'expired': return 'bg-gray-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const handleToggleActive = (promotion: Promotion) => {
    setPromotions(promotions.map(p => 
      p.id === promotion.id ? { ...p, active: !p.active } : p
    ));
  };

  const handleDelete = (promotion: Promotion) => {
    setPromotions(promotions.filter(p => p.id !== promotion.id));
  };

  const handleEdit = (promotion: Promotion) => {
    setSelectedPromotion(promotion);
    setIsEditDialogOpen(true);
  };

  const handlePreview = (promotion: Promotion) => {
    setSelectedPromotion(promotion);
    setIsPreviewDialogOpen(true);
  };

  const renderDiscount = (promotion: Promotion) => {
    if (promotion.discountType === 'percentage') {
      return (
        <div className="flex items-center gap-1">
          <Percent className="h-4 w-4" />
          <span>{promotion.discountValue}%</span>
        </div>
      );
    } else {
      return (
        <div className="flex items-center gap-1">
          <DollarSign className="h-4 w-4" />
          <span>{promotion.discountValue} DT</span>
        </div>
      );
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Promotions</h1>
          <p className="text-muted-foreground mt-1">Gérez vos offres et promotions</p>
        </div>
        <Button onClick={() => setIsCreateDialogOpen(true)} className="bg-primary hover:bg-primary/90">
          <Plus className="mr-2 h-4 w-4" />
          Créer une promotion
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
              <Megaphone className="h-8 w-8 text-muted-foreground" />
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
              <Zap className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Planifiées</p>
                <p className="text-2xl font-bold text-blue-500">{stats.scheduled}</p>
              </div>
              <Clock className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Expirées</p>
                <p className="text-2xl font-bold text-gray-500">{stats.expired}</p>
              </div>
              <X className="h-8 w-8 text-gray-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* View Toggle */}
      <Card className="border-border bg-card">
        <CardContent className="p-4">
          <div className="flex gap-2">
            <Button
              variant={viewMode === 'all' ? 'default' : 'outline'}
              onClick={() => setViewMode('all')}
            >
              Toutes
            </Button>
            <Button
              variant={viewMode === 'active' ? 'default' : 'outline'}
              onClick={() => setViewMode('active')}
            >
              Actives
            </Button>
            <Button
              variant={viewMode === 'expired' ? 'default' : 'outline'}
              onClick={() => setViewMode('expired')}
            >
              Expirées
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Promotions List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredPromotions.map((promotion) => (
          <Card key={promotion.id} className="border-border bg-card">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{promotion.nameFr}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{promotion.nameAr}</p>
                </div>
                <Badge className={getStatusColor(promotion.status)}>
                  {getStatusLabel(promotion.status)}
                </Badge>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-2 text-sm">
                  <div className="font-semibold text-primary text-lg">
                    {renderDiscount(promotion)}
                  </div>
                  {promotion.discountCode && (
                    <Badge variant="outline" className="text-xs">
                      <Tag className="h-3 w-3 mr-1" />
                      {promotion.discountCode}
                    </Badge>
                  )}
                </div>

                <p className="text-sm text-muted-foreground">{promotion.descriptionFr}</p>

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  <span>{promotion.startDate} - {promotion.endDate}</span>
                </div>

                {promotion.usageLimit && (
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>Utilisation: {promotion.usedCount}/{promotion.usageLimit}</span>
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary"
                        style={{ width: `${(promotion.usedCount / promotion.usageLimit) * 100}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between pt-4 border-t">
                <Switch
                  checked={promotion.active}
                  onCheckedChange={() => handleToggleActive(promotion)}
                  disabled={promotion.status === 'expired'}
                />
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => handlePreview(promotion)}>
                      <Eye className="mr-2 h-4 w-4" />
                      Aperçu
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleEdit(promotion)}>
                      <Edit className="mr-2 h-4 w-4" />
                      Modifier
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => handleDelete(promotion)} className="text-destructive">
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

      {/* Create Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Créer une promotion</DialogTitle>
            <DialogDescription>
              Configurez une nouvelle promotion pour vos clients
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4 max-h-[60vh] overflow-y-auto">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="nameFr">Nom (Français)</Label>
                <Input id="nameFr" placeholder="Pack Complet -20%" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="nameAr">Nom (Arabe)</Label>
                <Input id="nameAr" placeholder="باقة كاملة -20%" dir="rtl" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="descFr">Description (Français)</Label>
                <Textarea id="descFr" placeholder="Description de la promotion..." rows={2} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="descAr">Description (Arabe)</Label>
                <Textarea id="descAr" placeholder="وصف العرض..." rows={2} dir="rtl" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="discountType">Type de réduction</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="percentage">Pourcentage (%)</SelectItem>
                    <SelectItem value="fixed">Montant fixe (DT)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="discountValue">Valeur</Label>
                <Input id="discountValue" type="number" placeholder="20" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="discountCode">Code de réduction (optionnel)</Label>
              <Input id="discountCode" placeholder="VIP20" />
            </div>

            <div className="space-y-2">
              <Label>Services éligibles</Label>
              <div className="grid grid-cols-2 gap-2">
                {services.map(service => (
                  <label key={service.value} className="flex items-center gap-2 p-2 border rounded cursor-pointer hover:bg-muted/50">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">{service.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startDate">Date de début</Label>
                <Input id="startDate" type="date" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="endDate">Date de fin</Label>
                <Input id="endDate" type="date" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="usageLimit">Limite d'utilisation (optionnel)</Label>
              <Input id="usageLimit" type="number" placeholder="100" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
              Annuler
            </Button>
            <Button onClick={() => setIsCreateDialogOpen(false)}>
              Créer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Modifier la promotion</DialogTitle>
            <DialogDescription>
              Modifiez les détails de la promotion
            </DialogDescription>
          </DialogHeader>
          {selectedPromotion && (
            <div className="space-y-4 py-4 max-h-[60vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="editNameFr">Nom (Français)</Label>
                  <Input id="editNameFr" defaultValue={selectedPromotion.nameFr} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="editNameAr">Nom (Arabe)</Label>
                  <Input id="editNameAr" defaultValue={selectedPromotion.nameAr} dir="rtl" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="editDescFr">Description (Français)</Label>
                  <Textarea id="editDescFr" defaultValue={selectedPromotion.descriptionFr} rows={2} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="editDescAr">Description (Arabe)</Label>
                  <Textarea id="editDescAr" defaultValue={selectedPromotion.descriptionAr} rows={2} dir="rtl" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="editDiscountType">Type de réduction</Label>
                  <Select defaultValue={selectedPromotion.discountType}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="percentage">Pourcentage (%)</SelectItem>
                      <SelectItem value="fixed">Montant fixe (DT)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="editDiscountValue">Valeur</Label>
                  <Input id="editDiscountValue" type="number" defaultValue={selectedPromotion.discountValue} />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="editDiscountCode">Code de réduction</Label>
                <Input id="editDiscountCode" defaultValue={selectedPromotion.discountCode} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="editStartDate">Date de début</Label>
                  <Input id="editStartDate" type="date" defaultValue={selectedPromotion.startDate} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="editEndDate">Date de fin</Label>
                  <Input id="editEndDate" type="date" defaultValue={selectedPromotion.endDate} />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="editUsageLimit">Limite d'utilisation</Label>
                <Input id="editUsageLimit" type="number" defaultValue={selectedPromotion.usageLimit} />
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

      {/* Preview Dialog */}
      <Dialog open={isPreviewDialogOpen} onOpenChange={setIsPreviewDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Aperçu de la promotion</DialogTitle>
            <DialogDescription>
              Comment la promotion apparaîtra sur le site public
            </DialogDescription>
          </DialogHeader>
          {selectedPromotion && (
            <div className="space-y-4 py-4">
              <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 p-6 border-2 border-primary/30">
                <div className="absolute top-2 right-2">
                  <Badge className="bg-primary text-primary-foreground">
                    {getStatusLabel(selectedPromotion.status)}
                  </Badge>
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-foreground mb-2">{selectedPromotion.nameFr}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{selectedPromotion.nameAr}</p>
                  
                  <div className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full text-3xl font-bold mb-4">
                    {renderDiscount(selectedPromotion)}
                  </div>

                  <p className="text-sm text-foreground mb-4">{selectedPromotion.descriptionFr}</p>

                  {selectedPromotion.discountCode && (
                    <div className="inline-flex items-center gap-2 bg-muted px-4 py-2 rounded-lg">
                      <Tag className="h-4 w-4" />
                      <span className="font-mono font-semibold">{selectedPromotion.discountCode}</span>
                    </div>
                  )}

                  <div className="mt-4 text-xs text-muted-foreground">
                    <div className="flex items-center justify-center gap-2">
                      <Calendar className="h-3 w-3" />
                      <span>{selectedPromotion.startDate} - {selectedPromotion.endDate}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 border rounded-lg space-y-2">
                <h4 className="font-semibold text-foreground">Détails</h4>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Type:</span>
                    <span>{selectedPromotion.discountType === 'percentage' ? 'Pourcentage' : 'Montant fixe'}</span>
                  </div>
                  {selectedPromotion.usageLimit && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Utilisation:</span>
                      <span>{selectedPromotion.usedCount}/{selectedPromotion.usageLimit}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Statut:</span>
                    <span>{selectedPromotion.active ? 'Active' : 'Inactive'}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsPreviewDialogOpen(false)}>
              Fermer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
