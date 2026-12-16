'use client';

import { useI18n } from '@/lib/i18n/context';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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
  Star,
  Search,
  MoreHorizontal,
  Check,
  X,
  Eye,
  EyeOff,
  Trash2,
  TrendingUp,
  BarChart3,
} from 'lucide-react';
import { useState } from 'react';

type ReviewStatus = 'pending' | 'approved' | 'hidden';

interface Review {
  id: string;
  customerName: string;
  rating: number;
  reviewText: string;
  date: string;
  service?: string;
  status: ReviewStatus;
}

export default function AdminReviewsPage() {
  const { t } = useI18n();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [ratingFilter, setRatingFilter] = useState<string>('all');
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);

  // Demo reviews (not real testimonials)
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: '1',
      customerName: 'Client Démo 1',
      rating: 5,
      reviewText: 'Service excellent, très professionnel.',
      date: '2024-12-10',
      service: 'Pack Complet',
      status: 'approved',
    },
    {
      id: '2',
      customerName: 'Client Démo 2',
      rating: 4,
      reviewText: 'Bonne coupe, ambiance agréable.',
      date: '2024-12-08',
      service: 'Coupe Moderne',
      status: 'approved',
    },
    {
      id: '3',
      customerName: 'Client Démo 3',
      rating: 5,
      reviewText: 'Expérience incroyable, je recommande vivement.',
      date: '2024-12-05',
      service: 'Soin Barbe Complet',
      status: 'pending',
    },
    {
      id: '4',
      customerName: 'Client Démo 4',
      rating: 3,
      reviewText: 'Service correct mais un peu cher.',
      date: '2024-12-03',
      service: 'Coupe Classique',
      status: 'approved',
    },
    {
      id: '5',
      customerName: 'Client Démo 5',
      rating: 5,
      reviewText: 'Les coiffeurs sont très talentueux.',
      date: '2024-12-01',
      status: 'pending',
    },
    {
      id: '6',
      customerName: 'Client Démo 6',
      rating: 2,
      reviewText: 'Délai d\'attente trop long.',
      date: '2024-11-28',
      service: 'Rasage Traditionnel',
      status: 'hidden',
    },
  ]);

  const statuses = [
    { value: 'all', label: 'Tous les statuts' },
    { value: 'pending', label: 'En attente' },
    { value: 'approved', label: 'Approuvés' },
    { value: 'hidden', label: 'Masqués' },
  ];

  const ratings = [
    { value: 'all', label: 'Toutes les notes' },
    { value: '5', label: '5 étoiles' },
    { value: '4', label: '4 étoiles' },
    { value: '3', label: '3 étoiles' },
    { value: '2', label: '2 étoiles' },
    { value: '1', label: '1 étoile' },
  ];

  const stats = {
    total: reviews.length,
    approved: reviews.filter(r => r.status === 'approved').length,
    pending: reviews.filter(r => r.status === 'pending').length,
    averageRating: (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1),
  };

  const ratingDistribution = [5, 4, 3, 2, 1].map(rating => ({
    rating,
    count: reviews.filter(r => r.rating === rating).length,
    percentage: reviews.length > 0 
      ? (reviews.filter(r => r.rating === rating).length / reviews.length * 100).toFixed(0)
      : 0,
  }));

  const filteredReviews = reviews.filter(review => {
    const matchesSearch = 
      review.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      review.reviewText.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || review.status === statusFilter;
    const matchesRating = ratingFilter === 'all' || review.rating === parseInt(ratingFilter);
    
    return matchesSearch && matchesStatus && matchesRating;
  });

  const getStatusLabel = (status: ReviewStatus) => {
    return statuses.find(s => s.value === status)?.label || status;
  };

  const getStatusColor = (status: ReviewStatus) => {
    switch (status) {
      case 'approved': return 'bg-green-500 text-white';
      case 'pending': return 'bg-yellow-500 text-white';
      case 'hidden': return 'bg-gray-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const handleApprove = (review: Review) => {
    setReviews(reviews.map(r => 
      r.id === review.id ? { ...r, status: 'approved' as ReviewStatus } : r
    ));
  };

  const handleHide = (review: Review) => {
    setReviews(reviews.map(r => 
      r.id === review.id ? { ...r, status: 'hidden' as ReviewStatus } : r
    ));
  };

  const handleDelete = (review: Review) => {
    setReviews(reviews.filter(r => r.id !== review.id));
  };

  const handleView = (review: Review) => {
    setSelectedReview(review);
    setIsViewDialogOpen(true);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < rating ? 'fill-primary text-primary' : 'text-muted-foreground'}`}
      />
    ));
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Avis</h1>
          <p className="text-muted-foreground mt-1">Gérez les avis clients</p>
        </div>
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
              <Star className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Approuvés</p>
                <p className="text-2xl font-bold text-green-500">{stats.approved}</p>
              </div>
              <Check className="h-8 w-8 text-green-500" />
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
              <TrendingUp className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Note moyenne</p>
                <p className="text-2xl font-bold text-primary">{stats.averageRating}</p>
              </div>
              <BarChart3 className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Rating Distribution */}
      <Card className="border-border bg-card">
        <CardContent className="p-6">
          <h3 className="font-semibold text-foreground mb-4">Distribution des notes</h3>
          <div className="space-y-3">
            {ratingDistribution.map(({ rating, count, percentage }) => (
              <div key={rating} className="flex items-center gap-4">
                <div className="flex items-center gap-1 w-20">
                  <span className="text-sm">{rating}</span>
                  <Star className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <div className="w-16 text-sm text-muted-foreground text-right">
                  {count} ({percentage}%)
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card className="border-border bg-card">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Rechercher par nom ou texte..."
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
            <Select value={ratingFilter} onValueChange={setRatingFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Note" />
              </SelectTrigger>
              <SelectContent>
                {ratings.map(rating => (
                  <SelectItem key={rating.value} value={rating.value}>{rating.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Reviews List */}
      <Card className="border-border bg-card">
        <CardContent className="p-0">
          <div className="divide-y">
            {filteredReviews.map((review) => (
              <div key={review.id} className="p-4 hover:bg-muted/50">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <p className="font-medium text-foreground">{review.customerName}</p>
                      <Badge className={getStatusColor(review.status)}>
                        {getStatusLabel(review.status)}
                      </Badge>
                      <div className="flex items-center gap-1">
                        {renderStars(review.rating)}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{review.reviewText}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>{review.date}</span>
                      {review.service && <span>• {review.service}</span>}
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleView(review)}>
                        <Eye className="mr-2 h-4 w-4" />
                        Voir détails
                      </DropdownMenuItem>
                      {review.status !== 'approved' && (
                        <DropdownMenuItem onClick={() => handleApprove(review)}>
                          <Check className="mr-2 h-4 w-4" />
                          Approuver
                        </DropdownMenuItem>
                      )}
                      {review.status !== 'hidden' && (
                        <DropdownMenuItem onClick={() => handleHide(review)}>
                          <EyeOff className="mr-2 h-4 w-4" />
                          Masquer
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => handleDelete(review)} className="text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Supprimer
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* View Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Détails de l'avis</DialogTitle>
            <DialogDescription>
              Informations complètes sur l'avis client
            </DialogDescription>
          </DialogHeader>
          {selectedReview && (
            <div className="space-y-4 py-4">
              <div className="flex items-center gap-3">
                <p className="font-semibold text-foreground">{selectedReview.customerName}</p>
                <Badge className={getStatusColor(selectedReview.status)}>
                  {getStatusLabel(selectedReview.status)}
                </Badge>
              </div>
              <div className="flex items-center gap-1">
                {renderStars(selectedReview.rating)}
                <span className="ml-2 text-sm text-muted-foreground">({selectedReview.rating}/5)</span>
              </div>
              <p className="text-foreground">{selectedReview.reviewText}</p>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p>Date: {selectedReview.date}</p>
                {selectedReview.service && <p>Service: {selectedReview.service}</p>}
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
