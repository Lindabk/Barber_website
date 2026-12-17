'use client';

import { useI18n } from '@/lib/i18n/context';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { MapPin, Phone, Mail, Clock, Send, Instagram, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface Barbershop {
  name: string;
  address: string;
  city: string;
  phone: string;
  whatsapp_number: string | null;
  email: string | null;
  instagram_url: string | null;
  facebook_url: string | null;
  google_maps_url_1: string | null;
  google_maps_url_2: string | null;
  primary_map_url: string | null;
}

interface BusinessSettings {
  currency: string;
  timezone: string;
}

export default function ContactPage() {
  const { t, language } = useI18n();
  const [barbershop, setBarbershop] = useState<Barbershop | null>(null);
  const [settings, setSettings] = useState<BusinessSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchContactInfo() {
      try {
        const response = await fetch('/api/public/data');
        if (!response.ok) throw new Error('Failed to fetch contact info');
        const data = await response.json();
        setBarbershop(data.barbershop);
        setSettings(data.settings);
      } catch (err) {
        console.error('Error fetching contact info:', err);
        setError('Unable to load contact information. Please try again later.');
      } finally {
        setLoading(false);
      }
    }

    fetchContactInfo();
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

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Adresse',
      value: barbershop ? `${barbershop.address}, ${barbershop.city}` : '123 Avenue Habib Bourguiba, Tunis',
    },
    {
      icon: Phone,
      title: 'Téléphone',
      value: barbershop?.phone || '+216 50 891 089',
    },
    {
      icon: Mail,
      title: 'Email',
      value: barbershop?.email || 'contact@barbershop.tn',
    },
  ];

  const openingHours = [
    { day: 'Lundi - Jeudi', hours: '09:00 - 19:00' },
    { day: 'Vendredi', hours: '14:00 - 20:00' },
    { day: 'Samedi', hours: '09:00 - 18:00' },
    { day: 'Dimanche', hours: '09:00 - 14:00' },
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
              Contactez-Nous
            </h1>
            <p className="text-xl md:text-2xl text-barbershop-gray mb-8 max-w-3xl mx-auto leading-relaxed">
              Nous serons ravis de répondre à vos questions
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="py-24 bg-barbershop-charcoal">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold text-barbershop-cream mb-8">
                Informations de Contact
              </h2>
              
              <div className="space-y-6 mb-12">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-start gap-4"
                    >
                      <div className="w-12 h-12 bg-barbershop-gold/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Icon className="h-6 w-6 text-barbershop-gold" />
                      </div>
                      <div>
                        <h3 className="text-barbershop-gold font-semibold mb-1">{info.title}</h3>
                        <p className="text-barbershop-gray">{info.value}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <div className="flex gap-4">
                {barbershop?.instagram_url && (
                  <a 
                    href={barbershop.instagram_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-barbershop-gold/10 rounded-full flex items-center justify-center hover:bg-barbershop-gold/20 transition-colors"
                  >
                    <Instagram className="h-6 w-6 text-barbershop-gold" />
                  </a>
                )}
                {barbershop?.facebook_url && (
                  <a 
                    href={barbershop.facebook_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-barbershop-gold/10 rounded-full flex items-center justify-center hover:bg-barbershop-gold/20 transition-colors"
                  >
                    <Instagram className="h-6 w-6 text-barbershop-gold" />
                  </a>
                )}
              </div>
            </motion.div>

            {/* Opening Hours */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="bg-barbershop-black border-barbershop-gold/20">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-barbershop-gold/10 rounded-full flex items-center justify-center">
                      <Clock className="h-6 w-6 text-barbershop-gold" />
                    </div>
                    <h2 className="text-2xl font-bold text-barbershop-cream">Horaires d'Ouverture</h2>
                  </div>
                  
                  <div className="space-y-4">
                    {openingHours.map((schedule, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="flex justify-between items-center py-3 border-b border-barbershop-gold/10 last:border-0"
                      >
                        <span className="text-barbershop-cream">{schedule.day}</span>
                        <span className="text-barbershop-gold font-semibold">{schedule.hours}</span>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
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
              Envoyez-nous un Message
            </h2>
            <p className="text-barbershop-gray text-lg max-w-2xl mx-auto">
              Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus brefs délais
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto"
          >
            <Card className="bg-barbershop-charcoal border-barbershop-gold/20">
              <CardContent className="p-8">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-barbershop-cream">Nom</Label>
                      <Input 
                        id="name" 
                        placeholder="Votre nom" 
                        className="bg-barbershop-black border-barbershop-gold/30 text-barbershop-cream placeholder:text-barbershop-gray/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-barbershop-cream">Email</Label>
                      <Input 
                        id="email" 
                        type="email" 
                        placeholder="votre@email.com" 
                        className="bg-barbershop-black border-barbershop-gold/30 text-barbershop-cream placeholder:text-barbershop-gray/50"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-barbershop-cream">Sujet</Label>
                    <Input 
                      id="subject" 
                      placeholder="Sujet de votre message" 
                      className="bg-barbershop-black border-barbershop-gold/30 text-barbershop-cream placeholder:text-barbershop-gray/50"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-barbershop-cream">Message</Label>
                    <textarea
                      id="message"
                      rows={6}
                      placeholder="Votre message..."
                      className="w-full px-4 py-2 bg-barbershop-black border border-barbershop-gold/30 rounded-md text-barbershop-cream placeholder:text-barbershop-gray/50 focus:outline-none focus:ring-2 focus:ring-barbershop-gold/50"
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-barbershop-gold hover:bg-barbershop-gold/90 text-white border-2 border-barbershop-gold transition-all duration-300 hover:scale-105"
                  >
                    <Send className="mr-2 h-5 w-5" />
                    Envoyer le Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Map Section */}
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
              Nous Trouver
            </h2>
            <p className="text-barbershop-gray text-lg max-w-2xl mx-auto">
              Situé au cœur de Tunis, facile d'accès
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="aspect-video bg-barbershop-black border-2 border-barbershop-gold/30 rounded-none flex items-center justify-center relative overflow-hidden"
          >
            {barbershop?.primary_map_url ? (
              <a 
                href={barbershop.primary_map_url}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 flex items-center justify-center bg-barbershop-charcoal hover:bg-barbershop-charcoal/80 transition-colors group"
              >
                <div className="text-center">
                  <MapPin className="h-16 w-16 text-barbershop-gold mx-auto mb-4 group-hover:scale-110 transition-transform" />
                  <p className="text-barbershop-cream text-lg">Voir sur Google Maps</p>
                  <p className="text-barbershop-gray">{barbershop.address}, {barbershop.city}</p>
                </div>
              </a>
            ) : (
              <div className="text-center">
                <MapPin className="h-16 w-16 text-barbershop-gold mx-auto mb-4" />
                <p className="text-barbershop-cream text-lg">Carte interactive</p>
                <p className="text-barbershop-gray">{barbershop?.address || '123 Avenue Habib Bourguiba'}, {barbershop?.city || 'Tunis'}</p>
              </div>
            )}
          </motion.div>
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
              Prêt à Nous Rendre Visite ?
            </h2>
            <p className="text-barbershop-gray text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
              Réservez votre rendez-vous en ligne ou passez nous voir directement.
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
