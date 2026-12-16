'use client';

import { useI18n } from '@/lib/i18n/context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Calendar,
  Users,
  DollarSign,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  Plus,
  Scissors,
  UserPlus,
  Ban,
} from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function AdminOverviewPage() {
  const { t } = useI18n();

  // Demo statistics data
  const stats = [
    {
      title: "Rendez-vous du jour",
      value: "24",
      change: "+12%",
      icon: Calendar,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "Réservations en attente",
      value: "8",
      change: "+3",
      icon: Clock,
      color: "text-yellow-500",
      bgColor: "bg-yellow-500/10",
    },
    {
      title: "Rendez-vous confirmés",
      value: "16",
      change: "+4",
      icon: CheckCircle,
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      title: "Rendez-vous terminés",
      value: "18",
      change: "+2",
      icon: CheckCircle,
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
    },
    {
      title: "Revenus du jour",
      value: "1,250 DT",
      change: "+18%",
      icon: DollarSign,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Revenus mensuels",
      value: "32,450 DT",
      change: "+24%",
      icon: TrendingUp,
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
    {
      title: "Total clients",
      value: "487",
      change: "+15",
      icon: Users,
      color: "text-cyan-500",
      bgColor: "bg-cyan-500/10",
    },
    {
      title: "Taux d'annulation",
      value: "4.2%",
      change: "-0.8%",
      icon: XCircle,
      color: "text-red-500",
      bgColor: "bg-red-500/10",
    },
  ];

  const quickActions = [
    { href: '/admin/appointments', label: 'Ajouter un rendez-vous', icon: Plus },
    { href: '/admin/services', label: 'Ajouter un service', icon: Scissors },
    { href: '/admin/employees', label: 'Ajouter un coiffeur', icon: UserPlus },
    { href: '/admin/availability', label: 'Bloquer un créneau', icon: Ban },
  ];

  const recentAppointments = [
    { id: 1, customer: 'Ahmed Ben Ali', service: 'Coupe Premium', time: '09:00', status: 'confirmed', price: '45 DT' },
    { id: 2, customer: 'Karim Tounsi', service: 'Soin Barbe Complet', time: '10:30', status: 'pending', price: '35 DT' },
    { id: 3, customer: 'Youssef Hammami', service: 'Pack Complet', time: '14:00', status: 'confirmed', price: '80 DT' },
    { id: 4, customer: 'Mohamed Kaddour', service: 'Coupe Classique', time: '15:30', status: 'completed', price: '25 DT' },
    { id: 5, customer: 'Sami Ben Salem', service: 'Rasage Traditionnel', time: '16:00', status: 'cancelled', price: '30 DT' },
  ];

  const popularServices = [
    { name: 'Coupe Premium', bookings: 142, revenue: '6,390 DT' },
    { name: 'Pack Complet', bookings: 98, revenue: '7,840 DT' },
    { name: 'Soin Barbe Complet', bookings: 87, revenue: '3,045 DT' },
    { name: 'Coupe Classique', bookings: 76, revenue: '1,900 DT' },
    { name: 'Pack Relax', bookings: 54, revenue: '5,130 DT' },
  ];

  const upcomingAppointments = [
    { customer: 'Fatma Trabelsi', service: 'Coupe Moderne', time: 'Demain 09:00', barber: 'Ahmed' },
    { customer: 'Hédia Bouazizi', service: 'Soin Capillaire', time: 'Demain 10:30', barber: 'Karim' },
    { customer: 'Amira Ben Said', service: 'Taillage de Barbe', time: 'Demain 14:00', barber: 'Youssef' },
  ];

  const recentActivity = [
    { action: 'Nouvelle réservation', details: 'Ahmed Ben Ali - Coupe Premium', time: 'Il y a 5 min' },
    { action: 'Rendez-vous confirmé', details: 'Karim Tounsi - Soin Barbe', time: 'Il y a 12 min' },
    { action: 'Nouveau client', details: 'Sami Ben Salem inscrit', time: 'Il y a 25 min' },
    { action: 'Avis reçu', details: '5 étoiles - Youssef Hammami', time: 'Il y a 1 heure' },
    { action: 'Paiement reçu', details: '45 DT - Ahmed Ben Ali', time: 'Il y a 2 heures' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-500/10 text-green-500';
      case 'pending':
        return 'bg-yellow-500/10 text-yellow-500';
      case 'completed':
        return 'bg-blue-500/10 text-blue-500';
      case 'cancelled':
        return 'bg-red-500/ text-red-500';
      default:
        return 'bg-gray-500/10 text-gray-500';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'Confirmé';
      case 'pending':
        return 'En attente';
      case 'completed':
        return 'Terminé';
      case 'cancelled':
        return 'Annulé';
      default:
        return status;
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Vue d'ensemble</h1>
        <p className="text-muted-foreground mt-1">Bienvenue sur le tableau de bord VIP Salon de Coiff</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Card className="border-border bg-card hover:border-primary/50 transition-colors">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                    <Icon className={`h-4 w-4 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    <span className={stat.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}>
                      {stat.change}
                    </span>{' '}
                    par rapport à hier
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle>Actions rapides</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Link key={action.href} href={action.href}>
                  <Button
                    variant="outline"
                    className="w-full h-24 flex flex-col items-center justify-center gap-2 hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    <Icon className="h-6 w-6" />
                    <span className="text-sm">{action.label}</span>
                  </Button>
                </Link>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Charts and Tables Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Revenue Chart Placeholder */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle>Revenus hebdomadaires</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center text-muted-foreground border border-dashed rounded-lg">
              <div className="text-center">
                <TrendingUp className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>Graphique des revenus</p>
                <p className="text-sm">(À implémenter)</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Monthly Appointments Chart Placeholder */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle>Rendez-vous mensuels</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center text-muted-foreground border border-dashed rounded-lg">
              <div className="text-center">
                <Calendar className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>Graphique des rendez-vous</p>
                <p className="text-sm">(À implémenter)</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tables Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Appointments */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle>Rendez-vous récents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentAppointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{appointment.customer}</p>
                    <p className="text-sm text-muted-foreground">{appointment.service}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">{appointment.time}</p>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${getStatusColor(appointment.status)}`}
                    >
                      {getStatusLabel(appointment.status)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Popular Services */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle>Services les plus populaires</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {popularServices.map((service, index) => (
                <div
                  key={service.name}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{service.name}</p>
                      <p className="text-sm text-muted-foreground">{service.bookings} réservations</p>
                    </div>
                  </div>
                  <p className="font-semibold text-primary">{service.revenue}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Appointments */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle>Rendez-vous à venir</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingAppointments.map((appointment, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{appointment.customer}</p>
                    <p className="text-sm text-muted-foreground">{appointment.service}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">{appointment.time}</p>
                    <p className="text-xs text-muted-foreground">avec {appointment.barber}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle>Activité récente</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground text-sm">{activity.action}</p>
                    <p className="text-sm text-muted-foreground">{activity.details}</p>
                  </div>
                  <p className="text-xs text-muted-foreground whitespace-nowrap">{activity.time}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
