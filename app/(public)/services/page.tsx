'use client';

import { useI18n } from '@/lib/i18n/context';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Clock, Scissors, Sparkles, Package, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { formatCurrency, formatDuration } from '@/lib/utils/format';

export default function ServicesPage() {
  const { t } = useI18n();

  const serviceCategories = [
    {
      id: 'haircuts',
      name: 'Coupe de Cheveux',
      nameAr: 'قص الشعر',
      icon: Scissors,
      services: [
        { id: 1, name: 'Coupe Classique', nameAr: 'قص كلاسيكي', price: 25, duration: 30, description: 'Coupe de cheveux classique avec finition soignée' },
        { id: 2, name: 'Coupe Moderne', nameAr: 'قص عصري', price: 35, duration: 45, description: 'Coupe de cheveux tendance et stylée' },
        { id: 3, name: 'Coupe Premium', nameAr: 'قص متميز', price: 45, duration: 60, description: 'Coupe de cheveux avec lavage et coiffage' },
      ],
    },
    {
      id: 'beard',
      name: 'Barbe',
      nameAr: 'اللحية',
      icon: Sparkles,
      services: [
        { id: 4, name: 'Taillage de Barbe', nameAr: 'تقليم اللحية', price: 20, duration: 30, description: 'Taillage et modelage de la barbe' },
        { id: 5, name: 'Soin Barbe Complet', nameAr: 'عناية كاملة باللحية', price: 35, duration: 45, description: 'Taillage, massage et soins pour la barbe' },
      ],
    },
    {
      id: 'shave',
      name: 'Rasage',
      nameAr: 'الحلاقة',
      icon: Scissors,
      services: [
        { id: 6, name: 'Rasage Traditionnel', nameAr: 'حلاقة تقليدية', price: 30, duration: 30, description: 'Rasage à la serviette chaude' },
        { id: 7, name: 'Rasage de Tête', nameAr: 'حلاقة الرأس', price: 40, duration: 45, description: 'Rasage complet de la tête' },
      ],
    },
    {
      id: 'haircare',
      name: 'Soins Capillaires',
      nameAr: 'العناية بالشعر',
      icon: Clock,
      services: [
        { id: 8, name: 'Lavage et Coiffage', nameAr: 'غسل وتصفيف', price: 15, duration: 20, description: 'Lavage des cheveux et coiffage' },
        { id: 9, name: 'Soin Capillaire', nameAr: 'عناية بالشعر', price: 40, duration: 40, description: 'Traitement nourrissant pour les cheveux' },
      ],
    },
    {
      id: 'packages',
      name: 'Packs et Offres',
      nameAr: 'الباقات والعروض',
      icon: Package,
      services: [
        { id: 10, name: 'Pack Complet', nameAr: 'الباقة الكاملة', price: 80, duration: 90, description: 'Coupe + Barbe + Rasage' },
        { id: 11, name: 'Pack Relax', nameAr: 'باقة الاسترخاء', price: 95, duration: 105, description: 'Coupe + Soin + Massage' },
      ],
    },
  ];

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
          {serviceCategories.map((category, categoryIndex) => {
            const Icon = category.icon;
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
                      {category.name}
                    </h2>
                    <p className="text-barbershop-gray">{category.nameAr}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.services.map((service, serviceIndex) => (
                    <motion.div
                      key={serviceIndex}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: serviceIndex * 0.1 }}
                    >
                      <Card className="bg-barbershop-black border-barbershop-gold/20 hover:border-barbershop-gold/50 transition-all duration-300 hover:transform hover:-translate-y-2 h-full">
                        <CardContent className="p-8">
                          <h3 className="text-xl font-semibold text-barbershop-cream mb-2">
                            {service.name}
                          </h3>
                          <p className="text-barbershop-gold text-sm mb-3">{service.nameAr}</p>
                          <p className="text-barbershop-gray mb-6 leading-relaxed">
                            {service.description}
                          </p>
                          
                          <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-2 text-barbershop-gray">
                              <Clock className="h-4 w-4" />
                              <span>{formatDuration(service.duration)}</span>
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
