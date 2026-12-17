'use client';

import { useI18n } from '@/lib/i18n/context';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Scissors, Award, Calendar, Star, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Employee {
  id: string;
  name: string;
  bio_fr: string | null;
  bio_ar: string | null;
  photo_url: string | null;
  specializations: string[];
  is_active: boolean;
}

export default function BarbersPage() {
  const { t, language } = useI18n();
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchEmployees() {
      try {
        const response = await fetch('/api/public/data');
        if (!response.ok) throw new Error('Failed to fetch employees');
        const data = await response.json();
        setEmployees(data.employees || []);
      } catch (err) {
        console.error('Error fetching employees:', err);
        setError('Unable to load team information. Please try again later.');
      } finally {
        setLoading(false);
      }
    }

    fetchEmployees();
  }, []);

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

  if (employees.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-barbershop-charcoal">
        <p className="text-barbershop-gray">No team members available at this time.</p>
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
              Une équipe de professionnels dévoués à votre satisfaction
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {employees.map((barber, index) => (
              <motion.div
                key={barber.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="bg-barbershop-black border-barbershop-gold/20 hover:border-barbershop-gold/50 transition-all duration-300 hover:transform hover:-translate-y-2 h-full">
                  <CardContent className="p-6">
                    <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-barbershop-gold/10 flex items-center justify-center overflow-hidden">
                      {barber.photo_url ? (
                        <img 
                          src={barber.photo_url} 
                          alt={barber.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Scissors className="h-16 w-16 text-barbershop-gold" />
                      )}
                    </div>
                    
                    <h3 className="text-xl font-semibold text-barbershop-cream text-center mb-2">
                      {barber.name}
                    </h3>
                    
                    <div className="flex items-center justify-center gap-1 mb-4">
                      <Star className="h-4 w-4 text-barbershop-gold fill-barbershop-gold" />
                      <span className="text-barbershop-gray text-sm">Expert</span>
                    </div>
                    
                    <p className="text-barbershop-gray text-sm mb-4 leading-relaxed text-center">
                      {language === 'ar' ? barber.bio_ar : barber.bio_fr}
                    </p>
                    
                    {barber.specializations && barber.specializations.length > 0 && (
                      <div className="flex flex-wrap gap-2 justify-center">
                        {barber.specializations.slice(0, 3).map((spec, i) => (
                          <span 
                            key={i}
                            className="text-xs bg-barbershop-gold/10 text-barbershop-gold px-2 py-1 rounded"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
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
              Réservez avec Votre Barbier Préféré
            </h2>
            <p className="text-barbershop-gray text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
              Choisissez votre expert et réservez votre rendez-vous en quelques clics.
            </p>
            <Link href="/booking">
              <Button 
                size="lg" 
                className="bg-barbershop-gold hover:bg-barbershop-gold/90 text-white text-lg px-10 py-7 rounded-none border-2 border-barbershop-gold transition-all duration-300 hover:scale-105"
              >
                Réserver Maintenant
                <Calendar className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
