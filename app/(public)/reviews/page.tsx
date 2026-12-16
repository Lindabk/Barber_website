'use client';

import { useI18n } from '@/lib/i18n/context';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Star, Quote, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function ReviewsPage() {
  const { t } = useI18n();

  const testimonials = [
    {
      name: 'Mohamed K.',
      rating: 5,
      date: 'Décembre 2024',
      service: 'Coupe Premium',
      text: 'Excellent service, ambiance chaleureuse et professionnels à l\'écoute. Je recommande vivement ! La coupe était parfaite et le personnel très accueillant.',
    },
    {
      name: 'Ahmed B.',
      rating: 5,
      date: 'Novembre 2024',
      service: 'Soin Barbe Complet',
      text: 'La meilleure coupe que j\'ai eue à Tunis. Les barbiers sont vraiment talentueux et prennent le temps de comprendre ce que vous voulez.',
    },
    {
      name: 'Youssef M.',
      rating: 5,
      date: 'Novembre 2024',
      service: 'Pack Complet',
      text: 'Service impeccable et prix très raisonnables pour la qualité proposée. Le pack complet est une excellente valeur pour l\'argent.',
    },
    {
      name: 'Karim S.',
      rating: 5,
      date: 'Octobre 2024',
      service: 'Rasage Traditionnel',
      text: 'Rasage traditionnel incroyable. La serviette chaude et le massage du visage étaient un vrai moment de détente.',
    },
    {
      name: 'Hamza L.',
      rating: 4,
      date: 'Octobre 2024',
      service: 'Coupe Moderne',
      text: 'Très bon travail, ambiance professionnelle. J\'aurais aimé un peu plus de temps pour la discussion mais le résultat est parfait.',
    },
    {
      name: 'Omar T.',
      rating: 5,
      date: 'Septembre 2024',
      service: 'Soin Capillaire',
      text: 'Mon traitement capillaire a transformé mes cheveux. Les produits utilisés sont de haute qualité et les conseils précieux.',
    },
    {
      name: 'Sami R.',
      rating: 5,
      date: 'Septembre 2024',
      service: 'Coupe Classique',
      text: 'C\'est mon barbier depuis 3 ans maintenant. Toujours ponctuel, toujours professionnel. Je ne changerai pour rien au monde.',
    },
    {
      name: 'Nabil H.',
      rating: 5,
      date: 'Août 2024',
      service: 'Pack Relax',
      text: 'Le pack relax vaut chaque dinar. Coupe, soin et massage - un vrai moment de luxe et de détente.',
    },
    {
      name: 'Walid D.',
      rating: 4,
      date: 'Août 2024',
      service: 'Taillage Barbe',
      text: 'Excellent travail sur ma barbe. Le barbier a pris le temps de comprendre le style que je voulais. Très satisfait.',
    },
  ];

  const stats = [
    { value: '4.9', label: 'Note Moyenne' },
    { value: '500+', label: 'Avis Clients' },
    { value: '98%', label: 'Satisfaction' },
    { value: '9+', label: 'Années d\'Excellence' },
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
              Avis Clients
            </h1>
            <p className="text-xl md:text-2xl text-barbershop-gray mb-8 max-w-3xl mx-auto leading-relaxed">
              Découvrez ce que nos clients disent de nous
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-barbershop-charcoal">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-barbershop-gold mb-2">{stat.value}</div>
                <div className="text-barbershop-gray">{stat.label}</div>
              </motion.div>
            ))}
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
              Témoignages
            </h2>
            <p className="text-barbershop-gray text-lg max-w-2xl mx-auto">
              Des avis authentiques de notre clientèle satisfaite
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <Card className="bg-barbershop-charcoal border-barbershop-gold/20 hover:border-barbershop-gold/50 transition-all duration-300 hover:transform hover:-translate-y-2 h-full">
                  <CardContent className="p-8">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex gap-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 text-barbershop-gold fill-barbershop-gold" />
                        ))}
                      </div>
                      <Quote className="h-8 w-8 text-barbershop-gold/30" />
                    </div>
                    
                    <p className="text-barbershop-cream mb-6 leading-relaxed italic">
                      "{testimonial.text}"
                    </p>
                    
                    <div className="border-t border-barbershop-gold/20 pt-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-barbershop-gold font-semibold">{testimonial.name}</p>
                          <p className="text-barbershop-gray text-sm">{testimonial.service}</p>
                        </div>
                        <p className="text-barbershop-gray text-sm">{testimonial.date}</p>
                      </div>
                    </div>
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
              Partagez Votre Expérience
            </h2>
            <p className="text-barbershop-gray text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
              Après votre rendez-vous, n\'hésitez pas à laisser votre avis et aider d\'autres clients à nous découvrir.
            </p>
            <Link href="/booking">
              <Button 
                size="lg" 
                className="bg-barbershop-gold hover:bg-barbershop-gold/90 text-white text-lg px-10 py-7 rounded-none border-2 border-barbershop-gold transition-all duration-300 hover:scale-105"
              >
                Réserver Votre Rendez-vous
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
