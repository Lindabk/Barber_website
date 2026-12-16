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
  BarChart3,
  TrendingUp,
  Calendar,
  Download,
  DollarSign,
  Users,
  Clock,
  XCircle,
  CheckCircle,
  Scissors,
  UserCheck,
} from 'lucide-react';
import { useState } from 'react';

type DateRange = 'today' | 'week' | 'month' | 'year' | 'custom';

interface RevenueData {
  period: string;
  gross: number;
  discounts: number;
  net: number;
}

interface ServiceStats {
  name: string;
  bookings: number;
  revenue: number;
}

interface BarberPerformance {
  name: string;
  bookings: number;
  revenue: number;
  rating: number;
}

export default function AdminReportsPage() {
  const { t } = useI18n();
  
  const [dateRange, setDateRange] = useState<DateRange>('month');
  const [customStartDate, setCustomStartDate] = useState('');
  const [customEndDate, setCustomEndDate] = useState('');

  // Demo revenue data
  const revenueData: RevenueData[] = [
    { period: 'Jan', gross: 4500, discounts: 225, net: 4275 },
    { period: 'Fév', gross: 5200, discounts: 260, net: 4940 },
    { period: 'Mar', gross: 4800, discounts: 240, net: 4560 },
    { period: 'Avr', gross: 5100, discounts: 255, net: 4845 },
    { period: 'Mai', gross: 5600, discounts: 280, net: 5320 },
    { period: 'Juin', gross: 5400, discounts: 270, net: 5130 },
    { period: 'Juil', gross: 4900, discounts: 245, net: 4655 },
    { period: 'Août', gross: 4700, discounts: 235, net: 4465 },
    { period: 'Sep', gross: 5300, discounts: 265, net: 5035 },
    { period: 'Oct', gross: 5500, discounts: 275, net: 5225 },
    { period: 'Nov', gross: 5800, discounts: 290, net: 5510 },
    { period: 'Déc', gross: 6200, discounts: 310, net: 5890 },
  ];

  // Demo service stats
  const serviceStats: ServiceStats[] = [
    { name: 'Pack Complet', bookings: 145, revenue: 6525 },
    { name: 'Coupe Moderne', bookings: 128, revenue: 4480 },
    { name: 'Soin Barbe Complet', bookings: 98, revenue: 2940 },
    { name: 'Coupe Classique', bookings: 87, revenue: 2175 },
    { name: 'Taillage de Barbe', bookings: 76, revenue: 1520 },
  ];

  // Demo barber performance
  const barberPerformance: BarberPerformance[] = [
    { name: 'Ahmed', bookings: 156, revenue: 8940, rating: 4.8 },
    { name: 'Mohamed', bookings: 142, revenue: 7850, rating: 4.7 },
    { name: 'Youssef', bookings: 128, revenue: 6720, rating: 4.6 },
  ];

  const stats = {
    dailyRevenue: 185,
    weeklyRevenue: 1295,
    monthlyRevenue: 5890,
    yearlyRevenue: 63000,
    totalAppointments: 534,
    completedAppointments: 487,
    cancelledAppointments: 47,
    cancellationRate: 8.8,
    noShowRate: 4.3,
    newCustomers: 89,
  };

  const handleExportCSV = () => {
    console.log('Exporting CSV for date range:', dateRange);
  };

  const maxRevenue = Math.max(...revenueData.map(d => d.gross));

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Rapports</h1>
          <p className="text-muted-foreground mt-1">Consultez vos rapports et statistiques</p>
        </div>
        <Button onClick={handleExportCSV} className="bg-primary hover:bg-primary/90">
          <Download className="mr-2 h-4 w-4" />
          Exporter CSV
        </Button>
      </div>

      {/* Date Range Filter */}
      <Card className="border-border bg-card">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1">
              <Label htmlFor="dateRange">Période</Label>
              <Select value={dateRange} onValueChange={(value: DateRange) => setDateRange(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Aujourd'hui</SelectItem>
                  <SelectItem value="week">Cette semaine</SelectItem>
                  <SelectItem value="month">Ce mois</SelectItem>
                  <SelectItem value="year">Cette année</SelectItem>
                  <SelectItem value="custom">Personnalisé</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {dateRange === 'custom' && (
              <>
                <div>
                  <Label htmlFor="startDate">Date de début</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={customStartDate}
                    onChange={(e) => setCustomStartDate(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="endDate">Date de fin</Label>
                  <Input
                    id="endDate"
                    type="date"
                    value={customEndDate}
                    onChange={(e) => setCustomEndDate(e.target.value)}
                  />
                </div>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Revenue Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Revenu journalier</p>
                <p className="text-2xl font-bold text-foreground">{stats.dailyRevenue} DT</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Revenu hebdo</p>
                <p className="text-2xl font-bold text-foreground">{stats.weeklyRevenue} DT</p>
              </div>
              <TrendingUp className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Revenu mensuel</p>
                <p className="text-2xl font-bold text-foreground">{stats.monthlyRevenue} DT</p>
              </div>
              <BarChart3 className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Revenu annuel</p>
                <p className="text-2xl font-bold text-foreground">{stats.yearlyRevenue} DT</p>
              </div>
              <DollarSign className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Revenue Chart */}
      <Card className="border-border bg-card">
        <CardContent className="p-6">
          <h3 className="font-semibold text-foreground mb-6">Revenu mensuel</h3>
          <div className="space-y-4">
            {revenueData.map((data) => (
              <div key={data.period} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{data.period}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-foreground font-medium">{data.net} DT</span>
                    <span className="text-xs text-muted-foreground">
                      (Brut: {data.gross} DT - Remises: {data.discounts} DT)
                    </span>
                  </div>
                </div>
                <div className="flex gap-1">
                  <div className="flex-1 h-8 bg-muted rounded-l overflow-hidden">
                    <div
                      className="h-full bg-green-500"
                      style={{ width: `${(data.net / maxRevenue) * 100}%` }}
                    />
                  </div>
                  <div className="w-1 h-8 bg-red-500 rounded-r" style={{ height: `${(data.discounts / maxRevenue) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-6 mt-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded" />
              <span>Revenu net</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded" />
              <span>Remises</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Appointment Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="border-border bg-card">
          <CardContent className="p-6">
            <h3 className="font-semibold text-foreground mb-4">Statistiques des rendez-vous</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-muted-foreground" />
                  <span className="text-foreground">Total rendez-vous</span>
                </div>
                <span className="font-bold text-foreground">{stats.totalAppointments}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-foreground">Complétés</span>
                </div>
                <span className="font-bold text-green-500">{stats.completedAppointments}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <XCircle className="h-5 w-5 text-red-500" />
                  <span className="text-foreground">Annulés</span>
                </div>
                <span className="font-bold text-red-500">{stats.cancelledAppointments}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-yellow-500" />
                  <span className="text-foreground">Taux d'annulation</span>
                </div>
                <span className="font-bold text-yellow-500">{stats.cancellationRate}%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <XCircle className="h-5 w-5 text-orange-500" />
                  <span className="text-foreground">Taux de non-présence</span>
                </div>
                <span className="font-bold text-orange-500">{stats.noShowRate}%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardContent className="p-6">
            <h3 className="font-semibold text-foreground mb-4">Clients</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-muted-foreground" />
                  <span className="text-foreground">Nouveaux clients</span>
                </div>
                <span className="font-bold text-primary">{stats.newCustomers}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <UserCheck className="h-5 w-5 text-green-500" />
                  <span className="text-foreground">Clients fidèles</span>
                </div>
                <span className="font-bold text-green-500">245</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-blue-500" />
                  <span className="text-foreground">Total clients</span>
                </div>
                <span className="font-bold text-blue-500">334</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Most Popular Services */}
      <Card className="border-border bg-card">
        <CardContent className="p-6">
          <h3 className="font-semibold text-foreground mb-4">Services les plus populaires</h3>
          <div className="space-y-4">
            {serviceStats.map((service, index) => (
              <div key={service.name} className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-foreground">{service.name}</span>
                    <span className="text-sm text-muted-foreground">{service.bookings} réservations</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden mr-4">
                      <div
                        className="h-full bg-primary"
                        style={{ width: `${(service.bookings / serviceStats[0].bookings) * 100}%` }}
                      />
                    </div>
                    <span className="font-bold text-foreground">{service.revenue} DT</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Barber Performance */}
      <Card className="border-border bg-card">
        <CardContent className="p-6">
          <h3 className="font-semibold text-foreground mb-4">Performance des coiffeurs</h3>
          <div className="space-y-4">
            {barberPerformance.map((barber) => (
              <div key={barber.name} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <Scissors className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{barber.name}</p>
                      <div className="flex items-center gap-1 text-sm text-yellow-500">
                        <span>★</span>
                        <span>{barber.rating}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-foreground">{barber.revenue} DT</p>
                    <p className="text-sm text-muted-foreground">{barber.bookings} rendez-vous</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
