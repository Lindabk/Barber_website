'use client';

import { useI18n } from '@/lib/i18n/context';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Clock, Scissors, Sparkles, Package, ArrowRight, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { formatCurrency, formatDuration } from '@/lib/utils/format';
import { useEffect, useState } from 'react';

interface Service {
  id: string;
  name_fr: string;
  name_ar: string;
  description_fr: string | null;
  description_ar: string | null;
  price: number;
  duration_minutes: number;
  service_categories: {
    id: string;
    name_fr: string;
    name_ar: string;
  };
}

interface ServiceCategory {
  id: string;
  name_fr: string;
  name_ar: string;
  services: Service[];
}

export default function ServicesPage() {
  const { t, language } = useI18n();
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchServices() {
      try {
        const response = await fetch('/api/public/data');
        if (!response.ok) throw new Error('Failed to fetch services');
        const data = await response.json();
        
        // Group services by category
        const grouped = data.services.reduce((acc: ServiceCategory[], service: Service) => {
          const catId = service.service_categories.id;
          let category = acc.find(c => c.id === catId);
          
          if (!category) {
            category = {
              id: catId,
              name_fr: service.service_categories.name_fr,
              name_ar: service.service_categories.name_ar,
              services: []
            };
            acc.push(category);
          }
          
          category.services.push(service);
          return acc;
        }, []);
        
        setCategories(grouped);
      } catch (err) {
        console.error('Error fetching services:', err);
        setError('Unable to load services. Please try again later.');
      } finally {
        setLoading(false);
      }
    }

    fetchServices();
  }, []);

  const iconMap: Record<string, any> = {
    'Coupe de cheveux': Scissors,
    'Barbe': Sparkles,
    'Rasage': Scissors,
    'Soins capillaires': Clock,
    'Packs et offres': Package,
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-barbershop-charcoal">
        <Loader2 className="h-8 w-8 animate-spin text-barbershop-gold" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-barbershop-charcoal">
        <p className="text-barbershop-gray">{error}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-24 bg-barbershop-black overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-barbershop-black via-barbershop-charcoal to-barbershop-black opacity-90" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-barbershop-gold/10 rounded-full blur-3xl" />
        
        <div className="relative container mx-auto px-4 text-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-barbershop-cream mb-6 tracking-tight">
              Nos Services
            </h1>
            <p className="text-xl md:text-2xl text-barbershop-gray mb-8 max-w-2xl mx-auto leading-relaxed">
              Découvrez notre gamme complète de services de coiffure premium
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-barbershop-charcoal">
        <div className="container mx-auto px-4">
          {categories.map((category, categoryIndex) => {
            const Icon = iconMap[category.name_fr] || Scissors;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                className="mb-20 last:mb-0"
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-16 h-16 bg-barbershop-gold/10 rounded-full flex items-center justify-center">
                    <Icon className="h-8 w-8 text-barbershop-gold" />
                  </div>
                  <div>
                    <h2 className="text-3xl md:text-4xl font-bold text-barbershop-cream">
                      {language === 'ar' ? category.name_ar : category.name_fr}
                    </h2>
                    <p className="text-barbershop-gray">{language === 'ar' ? category.name_fr : category.name_ar}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.services.map((service) => (
                    <motion.div
                      key={service.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5 }}
                    >
                      <Card className="bg-barbershop-black border-barbershop-gold/20 hover:border-barbershop-gold/50 transition-all duration-300 hover:transform hover:-translate-y-2 h-full">
                        <CardContent className="p-8">
                          <h3 className="text-xl font-semibold text-barbershop-cream mb-2">
                            {language === 'ar' ? service.name_ar : service.name_fr}
                          </h3>
                          <p className="text-barbershop-gold text-sm mb-3">{language === 'ar' ? service.name_fr : service.name_ar}</p>
                          <p className="text-barbershop-gray mb-6 leading-relaxed">
                            {language === 'ar' ? service.description_ar : service.description_fr}
                          </p>
                          
                          <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-2 text-barbershop-gray">
                              <Clock className="h-4 w-4" />
                              <span>{formatDuration(service.duration_minutes)}</span>
                            </div>
                            <div className="text-2xl font-bold text-barbershop-gold">
                              {formatCurrency(service.price)}
                            </div>
                          </div>

                          <Link href={`/booking?service=${service.id}`}>
                            <Button 
                              className="w-full bg-barbershop-gold hover:bg-barbershop-gold/90 text-white border-2 border-barbershop-gold transition-all duration-300"
                            >
                              Réserver
                              <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                          </Link>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-barbershop-black relative overflow-hidden">
        <div className="absolute inset-0 bg-barbershop-gold/5" />
        <div className="relative container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-barbershop-cream mb-6">
              Prêt à Réserver ?
            </h2>
            <p className="text-barbershop-gray text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
              Choisissez vos services et réservez votre rendez-vous en quelques clics.
            </p>
            <Link href="/booking">
              <Button 
                size="lg" 
                className="bg-barbershop-gold hover:bg-barbershop-gold/90 text-white text-lg px-10 py-7 rounded-none border-2 border-barbershop-gold transition-all duration-300 hover:scale-105"
              >
                Réserver Maintenant
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
