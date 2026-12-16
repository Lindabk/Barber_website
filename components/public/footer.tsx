'use client';

import Link from 'next/link';
import { useI18n } from '@/lib/i18n/context';
import { Facebook, Instagram, MapPin, Phone, Mail, Clock, Scissors, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export function Footer() {
  const { t } = useI18n();
  const [currentYear, setCurrentYear] = useState(2024);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const quickLinks = [
    { href: '/services', label: t('nav.services') },
    { href: '/booking', label: t('nav.booking') },
    { href: '/about', label: t('nav.about') },
    { href: '/barbers', label: t('nav.barbers') },
    { href: '/gallery', label: t('nav.gallery') },
    { href: '/reviews', label: t('nav.reviews') },
    { href: '/contact', label: t('nav.contact') },
  ];

  return (
    <footer className="border-t border-barbershop-gold/20 bg-barbershop-black">
      {/* Newsletter Section */}
      <div className="bg-barbershop-charcoal py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-barbershop-cream mb-4">
              Restez Informé
            </h3>
            <p className="text-barbershop-gray mb-6">
              Inscrivez-vous pour recevoir nos offres exclusives et promotions
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Votre email"
                className="flex-1 px-4 py-3 bg-barbershop-black border border-barbershop-gold/30 rounded-none text-barbershop-cream placeholder:text-barbershop-gray/50 focus:outline-none focus:border-barbershop-gold"
              />
              <button className="px-6 py-3 bg-barbershop-gold hover:bg-barbershop-gold/90 text-white border-2 border-barbershop-gold rounded-none transition-all duration-300 hover:scale-105">
                S'inscrire
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center space-x-2 mb-6">
              <Scissors className="h-8 w-8 text-barbershop-gold" />
              <span className="font-bold text-2xl text-barbershop-cream">Premium Barber</span>
            </Link>
            <p className="text-barbershop-gray mb-6 leading-relaxed">
              Un salon de coiffure moderne et élégant au cœur de Tunis. 
              Nous offrons des services de coupe, rasage et soins capillaires de haute qualité.
            </p>
            <div className="flex gap-4">
              <motion.a
                href="#"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 bg-barbershop-gold/10 rounded-full flex items-center justify-center text-barbershop-gold hover:bg-barbershop-gold hover:text-barbershop-black transition-all duration-300"
              >
                <Facebook className="h-5 w-5" />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 bg-barbershop-gold/10 rounded-full flex items-center justify-center text-barbershop-gold hover:bg-barbershop-gold hover:text-barbershop-black transition-all duration-300"
              >
                <Instagram className="h-5 w-5" />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg text-barbershop-cream mb-6">Navigation</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Link 
                    href={link.href}
                    className="text-barbershop-gray hover:text-barbershop-gold transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight className="h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg text-barbershop-cream mb-6">Contact</h3>
            <ul className="space-y-4">
              <motion.li
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className="flex items-start gap-3 text-barbershop-gray"
              >
                <MapPin className="h-5 w-5 text-barbershop-gold mt-1 flex-shrink-0" />
                <span>123 Avenue Habib Bourguiba, Tunis</span>
              </motion.li>
              <motion.li
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.2 }}
                className="flex items-center gap-3 text-barbershop-gray"
              >
                <Phone className="h-5 w-5 text-barbershop-gold flex-shrink-0" />
                <span dir="ltr">+216 71 234 567</span>
              </motion.li>
              <motion.li
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.3 }}
                className="flex items-center gap-3 text-barbershop-gray"
              >
                <Mail className="h-5 w-5 text-barbershop-gold flex-shrink-0" />
                <span>contact@barbershop.tn</span>
              </motion.li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="font-bold text-lg text-barbershop-cream mb-6">Horaires</h3>
            <ul className="space-y-3 text-barbershop-gray">
              <motion.li
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className="flex items-center gap-3"
              >
                <Clock className="h-5 w-5 text-barbershop-gold flex-shrink-0" />
                <div>
                  <p>Lun - Jeu: 09:00 - 19:00</p>
                  <p>Vendredi: 14:00 - 20:00</p>
                  <p>Samedi: 09:00 - 18:00</p>
                  <p>Dimanche: 09:00 - 14:00</p>
                </div>
              </motion.li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-barbershop-gold/20 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-barbershop-gray text-sm">
              © {currentYear} Premium Barber. {t('footer.allRightsReserved')}
            </p>
            <div className="flex gap-6 text-sm text-barbershop-gray">
              <Link href="#" className="hover:text-barbershop-gold transition-colors">
                Politique de Confidentialité
              </Link>
              <Link href="#" className="hover:text-barbershop-gold transition-colors">
                Conditions d'Utilisation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
