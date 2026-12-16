'use client';

import { useI18n } from '@/lib/i18n/context';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Award, Clock, Heart, Target, Users, Zap } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function AboutPage() {
  const { t } = useI18n();

  const values = [
    {
      icon: Award,
      title: 'Excellence',
      description: 'Nous nous engageons à fournir un service de la plus haute qualité à chaque visite.',
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'Notre amour pour l\'art de la coiffure se reflète dans chaque coupe que nous créons.',
    },
    {
      icon: Users,
      title: 'Client d\'abord',
      description: 'Votre satisfaction est notre priorité absolue. Nous écoutons et nous adaptons.',
    },
    {
      icon: Clock,
      title: 'Ponctualité',
      description: 'Nous respectons votre temps précieux avec des horaires fiables et des rendez-vous ponctuels.',
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'Nous restons à jour avec les dernières tendances et techniques de l\'industrie.',
    },
    {
      icon: Target,
      title: 'Engagement',
      description: 'Un engagement total envers votre satisfaction et votre fidélité.',
    },
  ];

  const timeline = [
    {
      year: '2015',
      title: 'La Création',
      description: 'Ouverture de notre premier salon avec une vision : offrir une expérience de coiffure premium.',
    },
    {
      year: '2018',
      title: 'L\'Expansion',
      description: 'Agrandissement de notre espace et ajout de nouveaux services pour mieux servir notre clientèle.',
    },
    {
      year: '2021',
      title: 'L\'Innovation',
      description: 'Introduction de technologies modernes et de produits de soin de haute qualité.',
    },
    {
      year: '2024',
      title: 'L\'Excellence',
      description: 'Devenus une référence dans le domaine de la coiffure premium à Tunis.',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-24 bg-barbershop-black overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-barbershop-black via-barbershop-charcoal to-barbershop-black opacity-90" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-barbershop-gold/10 rounded-full blur-3xl" />
        
        <div className="relative container mx-auto px-4 text-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-barbershop-cream mb-6 tracking-tight">
              Notre Histoire
            </h1>
            <p className="text-xl md:text-2xl text-barbershop-gray mb-8 max-w-3xl mx-auto leading-relaxed">
              Une passion pour l\'excellence, un engagement envers la qualité
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-barbershop-charcoal">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-barbershop-cream mb-6">
                Notre Vision
              </h2>
              <p className="text-barbershop-gray text-lg leading-relaxed mb-6">
                Depuis notre création, nous avons eu une vision claire : offrir une expérience de coiffure 
                exceptionnelle qui dépasse les attentes de nos clients. Nous croyons que chaque visite 
                chez nous doit être un moment de détente et de transformation.
              </p>
              <p className="text-barbershop-gray text-lg leading-relaxed mb-6">
                Notre salon est bien plus qu\'un simple endroit pour se faire couper les cheveux. 
                C\'est un espace où l\'art rencontre la tradition, où le style rencontre la substance, 
                et où chaque client est traité avec le respect et l\'attention qu\'il mérite.
              </p>
              <p className="text-barbershop-gray text-lg leading-relaxed">
                Nous nous engageons à maintenir les plus hauts standards de qualité, d\'hygiène et 
                de service, tout en créant une ambiance chaleureuse et accueillante.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-square bg-barbershop-black border-2 border-barbershop-gold/30 rounded-none relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-barbershop-gold/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl font-bold text-barbershop-gold mb-2">9+</div>
                    <div className="text-barbershop-cream text-xl">Années d'Excellence</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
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
              Nos Valeurs
            </h2>
            <p className="text-barbershop-gray text-lg max-w-2xl mx-auto">
              Les principes qui guident chaque aspect de notre travail
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="bg-barbershop-charcoal border-barbershop-gold/20 hover:border-barbershop-gold/50 transition-all duration-300 hover:transform hover:-translate-y-2 h-full">
                    <CardContent className="p-8 text-center">
                      <div className="w-16 h-16 bg-barbershop-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Icon className="h-8 w-8 text-barbershop-gold" />
                      </div>
                      <h3 className="font-semibold text-barbershop-cream text-xl mb-3">{value.title}</h3>
                      <p className="text-barbershop-gray leading-relaxed">{value.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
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
              Notre Parcours
            </h2>
            <p className="text-barbershop-gray text-lg max-w-2xl mx-auto">
              Les étapes clés de notre histoire
            </p>
          </motion.div>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-barbershop-gold/30 hidden md:block" />
            
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className="flex-1 w-full md:w-1/2 p-4">
                    <Card className="bg-barbershop-black border-barbershop-gold/20">
                      <CardContent className="p-6">
                        <div className="text-3xl font-bold text-barbershop-gold mb-2">{item.year}</div>
                        <h3 className="text-xl font-semibold text-barbershop-cream mb-3">{item.title}</h3>
                        <p className="text-barbershop-gray">{item.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                  
                  <div className="hidden md:flex items-center justify-center w-12 h-12 bg-barbershop-gold rounded-full z-10">
                    <div className="w-4 h-4 bg-barbershop-black rounded-full" />
                  </div>
                  
                  <div className="flex-1 w-full md:w-1/2 p-4" />
                </motion.div>
              ))}
            </div>
          </div>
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
              Rejoignez Notre Histoire
            </h2>
            <p className="text-barbershop-gray text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
              Venez découvrir pourquoi tant de clients nous font confiance depuis des années.
            </p>
            <Link href="/booking">
              <Button 
                size="lg" 
                className="bg-barbershop-gold hover:bg-barbershop-gold/90 text-white text-lg px-10 py-7 rounded-none border-2 border-barbershop-gold transition-all duration-300 hover:scale-105"
              >
                Réserver Votre Rendez-vous
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
