'use client';

import { useI18n } from '@/lib/i18n/context';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Scissors, Clock, Award, MapPin, ArrowRight, Star } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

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

  const testimonials = [
    {
      name: 'Mohamed K.',
      rating: 5,
      text: 'Excellent service, ambiance chaleureuse et professionnels à l\'écoute. Je recommande vivement !',
    },
    {
      name: 'Ahmed B.',
      rating: 5,
      text: 'La meilleure coupe que j\'ai eue à Tunis. Les barbiers sont vraiment talentueux.',
    },
    {
      name: 'Youssef M.',
      rating: 5,
      text: 'Service impeccable et prix très raisonnables pour la qualité proposée.',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-barbershop-black">
        {/* Background gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-barbershop-black via-barbershop-charcoal to-barbershop-black opacity-90" />
        
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-barbershop-gold/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-barbershop-gold/5 rounded-full blur-3xl" />
        
        <div className="relative container mx-auto px-4 text-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-barbershop-gold/10 border border-barbershop-gold/30 mb-8">
              <Star className="h-4 w-4 text-barbershop-gold fill-barbershop-gold" />
              <span className="text-barbershop-gold text-sm font-medium">Premium Barbershop</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-barbershop-cream mb-6 tracking-tight">
              {t('hero.title')}
            </h1>
            
            <p className="text-xl md:text-2xl lg:text-3xl text-barbershop-gray mb-12 max-w-3xl mx-auto leading-relaxed">
              {t('hero.subtitle')}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/booking">
                <Button 
                  size="lg" 
                  className="bg-barbershop-gold hover:bg-barbershop-gold/90 text-white text-lg px-8 py-6 rounded-none border-2 border-barbershop-gold transition-all duration-300 hover:scale-105"
                >
                  {t('hero.cta')}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/services">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-2 border-barbershop-gold text-barbershop-gold hover:bg-barbershop-gold/10 text-lg px-8 py-6 rounded-none transition-all duration-300"
                >
                  {t('nav.services')}
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-barbershop-gold/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-barbershop-gold rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-barbershop-charcoal">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-barbershop-cream mb-4">
              Pourquoi Nous Choisir
            </h2>
            <p className="text-barbershop-gray text-lg max-w-2xl mx-auto">
              Une expérience de coiffure d'exception dans un cadre élégant et moderne
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="bg-barbershop-black border-barbershop-gold/20 hover:border-barbershop-gold/50 transition-all duration-300 hover:transform hover:-translate-y-2 h-full">
                    <CardContent className="p-8 text-center">
                      <div className="w-16 h-16 bg-barbershop-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Icon className="h-8 w-8 text-barbershop-gold" />
                      </div>
                      <h3 className="font-semibold text-barbershop-cream text-xl mb-3">{feature.title}</h3>
                      <p className="text-barbershop-gray leading-relaxed">{feature.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-barbershop-black">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-barbershop-cream mb-4">
              Ce Que Disent Nos Clients
            </h2>
            <p className="text-barbershop-gray text-lg max-w-2xl mx-auto">
              Des avis authentiques de notre clientèle satisfaite
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="bg-barbershop-charcoal border-barbershop-gold/20 h-full">
                  <CardContent className="p-8">
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-barbershop-gold fill-barbershop-gold" />
                      ))}
                    </div>
                    <p className="text-barbershop-cream mb-6 leading-relaxed italic">"{testimonial.text}"</p>
                    <p className="text-barbershop-gold font-semibold">{testimonial.name}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-barbershop-charcoal to-barbershop-black relative overflow-hidden">
        <div className="absolute inset-0 bg-barbershop-gold/5" />
        <div className="relative container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-barbershop-cream mb-6">
              Prêt pour une Expérience Premium ?
            </h2>
            <p className="text-barbershop-gray text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
              Réservez votre rendez-vous en ligne en quelques clics et découvrez notre salon de coiffure d'exception.
            </p>
            <Link href="/booking">
              <Button 
                size="lg" 
                className="bg-barbershop-gold hover:bg-barbershop-gold/90 text-white text-lg px-10 py-7 rounded-none border-2 border-barbershop-gold transition-all duration-300 hover:scale-105"
              >
                {t('hero.cta')}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
