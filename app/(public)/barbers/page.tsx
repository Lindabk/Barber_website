'use client';

import { useI18n } from '@/lib/i18n/context';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Scissors, Award, Calendar, Star } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function BarbersPage() {
  const { t } = useI18n();

  const barbers = [
    {
      name: 'Ahmed Ben Ali',
      role: 'Maître Barbier',
      experience: '12 ans',
      specialties: ['Coupe Moderne', 'Barbe Traditionnelle', 'Rasage'],
      bio: 'Expert en coiffure masculine avec plus de 12 ans d\'expérience. Spécialisé dans les coupes modernes et le soin de la barbe traditionnelle.',
      rating: 4.9,
      reviews: 234,
    },
    {
      name: 'Karim Tounsi',
      role: 'Senior Styliste',
      experience: '8 ans',
      specialties: ['Rasage Traditionnel', 'Soin Barbe', 'Coupe Premium'],
      bio: 'Passionné par l\'art du rasage traditionnel et le soin de la barbe. Formé dans les meilleures écoles de coiffure d\'Europe.',
      rating: 4.8,
      reviews: 189,
    },
    {
      name: 'Youssef Hammami',
      role: 'Styliste Créatif',
      experience: '6 ans',
      specialties: ['Coupe Créative', 'Coloration', 'Soin Capillaire'],
      bio: 'Talent créatif avec un œil pour les tendances modernes. Expert en coupes créatives et en soins capillaires personnalisés.',
      rating: 4.9,
      reviews: 156,
    },
    {
      name: 'Mohamed Kaddour',
      role: 'Barber Expert',
      experience: '10 ans',
      specialties: ['Fade', 'Design', 'Barbe'],
      bio: 'Spécialiste des fades et des designs précis. Maîtrise parfaite des techniques de coupe moderne et de modelage.',
      rating: 4.7,
      reviews: 142,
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
              Notre Équipe
            </h1>
            <p className="text-xl md:text-2xl text-barbershop-gray mb-8 max-w-3xl mx-auto leading-relaxed">
              Rencontrez nos barbiers talentueux et passionnés
            </p>
          </motion.div>
        </div>
      </section>

      {/* Barbers Section */}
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
              Nos Experts
            </h2>
            <p className="text-barbershop-gray text-lg max-w-2xl mx-auto">
              Des professionnels dévoués à votre satisfaction
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {barbers.map((barber, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="bg-barbershop-black border-barbershop-gold/20 hover:border-barbershop-gold/50 transition-all duration-300 hover:transform hover:-translate-y-2 h-full overflow-hidden">
                  <div className="aspect-square bg-gradient-to-br from-barbershop-charcoal to-barbershop-black relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-32 h-32 bg-barbershop-gold/20 rounded-full flex items-center justify-center">
                        <Scissors className="h-16 w-16 text-barbershop-gold" />
                      </div>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-barbershop-gold fill-barbershop-gold" />
                        <span className="text-barbershop-cream font-semibold">{barber.rating}</span>
                        <span className="text-barbershop-gray text-sm">({barber.reviews})</span>
                      </div>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-barbershop-cream mb-1">{barber.name}</h3>
                    <p className="text-barbershop-gold text-sm mb-3">{barber.role}</p>
                    
                    <div className="flex items-center gap-2 text-barbershop-gray text-sm mb-4">
                      <Award className="h-4 w-4" />
                      <span>{barber.experience} d'expérience</span>
                    </div>
                    
                    <p className="text-barbershop-gray text-sm mb-4 leading-relaxed">
                      {barber.bio}
                    </p>
                    
                    <div className="mb-4">
                      <p className="text-barbershop-gold text-xs font-semibold mb-2">Spécialités:</p>
                      <div className="flex flex-wrap gap-2">
                        {barber.specialties.map((specialty, i) => (
                          <span 
                            key={i}
                            className="px-2 py-1 bg-barbershop-gold/10 text-barbershop-gold text-xs rounded"
                          >
                            {specialty}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <Link href="/booking" className="block">
                      <Button 
                        className="w-full bg-barbershop-gold hover:bg-barbershop-gold/90 text-white border-2 border-barbershop-gold transition-all duration-300"
                      >
                        Réserver
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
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
              Pourquoi Choisir Nos Barbiers
            </h2>
            <p className="text-barbershop-gray text-lg max-w-2xl mx-auto">
              L'excellence à chaque rendez-vous
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: 'Formation Continue',
                description: 'Nos barbiers suivent régulièrement des formations pour rester à jour avec les dernières tendances.',
              },
              {
                icon: Scissors,
                title: 'Expertise Technique',
                description: 'Maitrise parfaite des techniques traditionnelles et modernes de coiffure.',
              },
              {
                icon: Calendar,
                title: 'Ponctualité Garantie',
                description: 'Nous respectons votre temps avec des horaires fiables et des rendez-vous précis.',
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="bg-barbershop-charcoal border-barbershop-gold/20 hover:border-barbershop-gold/50 transition-all duration-300 h-full">
                    <CardContent className="p-8 text-center">
                      <div className="w-16 h-16 bg-barbershop-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Icon className="h-8 w-8 text-barbershop-gold" />
                      </div>
                      <h3 className="font-semibold text-barbershop-cream text-xl mb-3">{item.title}</h3>
                      <p className="text-barbershop-gray leading-relaxed">{item.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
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
              Réservez avec Votre Barbier Préféré
            </h2>
            <p className="text-barbershop-gray text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
              Choisissez votre barbier et réservez votre rendez-vous en quelques clics.
            </p>
            <Link href="/booking">
              <Button 
                size="lg" 
                className="bg-barbershop-gold hover:bg-barbershop-gold/90 text-white text-lg px-10 py-7 rounded-none border-2 border-barbershop-gold transition-all duration-300 hover:scale-105"
              >
                Réserver Maintenant
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
