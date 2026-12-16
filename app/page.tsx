'use client';

import { useI18n } from '@/lib/i18n/context';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Scissors, Clock, Award, MapPin } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const { t } = useI18n();

  const features = [
    {
      icon: Scissors,
      title: 'Expertise',
      description: 'Nos barbiers professionnels sont experts dans les dernières tendances',
    },
    {
      icon: Clock,
      title: 'Ponctualité',
      description: 'Nous respectons votre temps avec des rendez-vous précis',
    },
    {
      icon: Award,
      title: 'Qualité',
      description: 'Produits premium et techniques de pointe pour un résultat parfait',
    },
    {
      icon: MapPin,
      title: 'Emplacement',
      description: 'Situé au cœur de Tunis, facile d\'accès',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-b from-barbershop-black to-barbershop-charcoal">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-barbershop-cream mb-6">
            {t('hero.title')}
          </h1>
          <p className="text-xl md:text-2xl text-barbershop-gray mb-8 max-w-2xl mx-auto">
            {t('hero.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/booking">
              <Button size="lg" className="bg-barbershop-gold hover:bg-barbershop-gold/90 text-white">
                {t('hero.cta')}
              </Button>
            </Link>
            <Link href="/services">
              <Button size="lg" variant="outline" className="border-barbershop-gold text-barbershop-gold hover:bg-barbershop-gold/10">
                {t('nav.services')}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-barbershop-charcoal">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="bg-barbershop-black border-barbershop-gold/20">
                  <CardContent className="p-6 text-center">
                    <Icon className="h-12 w-12 text-barbershop-gold mx-auto mb-4" />
                    <h3 className="font-semibold text-barbershop-cream mb-2">{feature.title}</h3>
                    <p className="text-sm text-barbershop-gray">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-barbershop-black">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-barbershop-cream mb-4">
            Prêt pour une expérience premium ?
          </h2>
          <p className="text-barbershop-gray mb-8 max-w-xl mx-auto">
            Réservez votre rendez-vous en ligne en quelques clics et découvrez notre salon de coiffure.
          </p>
          <Link href="/booking">
            <Button size="lg" className="bg-barbershop-gold hover:bg-barbershop-gold/90 text-white">
              {t('hero.cta')}
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
