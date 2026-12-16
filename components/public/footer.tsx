'use client';

import Link from 'next/link';
import { useI18n } from '@/lib/i18n/context';
import { Facebook, Instagram, MapPin, Phone, Mail, Clock } from 'lucide-react';

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="border-t bg-muted/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="font-bold text-lg mb-4">Premium Barber</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Un salon de coiffure moderne et élégant au cœur de Tunis. 
              Nous offrons des services de coupe, rasage et soins capillaires de haute qualité.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Liens Rapides</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/services" className="text-sm text-muted-foreground hover:text-primary">
                  {t('nav.services')}
                </Link>
              </li>
              <li>
                <Link href="/booking" className="text-sm text-muted-foreground hover:text-primary">
                  {t('nav.booking')}
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-muted-foreground hover:text-primary">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-muted-foreground hover:text-primary">
                  {t('nav.contact')}
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="text-sm text-muted-foreground hover:text-primary">
                  {t('nav.reviews')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">{t('footer.contact')}</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                <span>123 Avenue Habib Bourguiba, Tunis</span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span dir="ltr">+216 71 234 567</span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span>contact@barbershop.tn</span>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="font-bold text-lg mb-4">{t('footer.openingHours')}</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center space-x-2">
                <Clock className="h-4 w-4 flex-shrink-0" />
                <div>
                  <p>Lun - Jeu: 09:00 - 19:00</p>
                  <p>Vendredi: 14:00 - 20:00</p>
                  <p>Samedi: 09:00 - 18:00</p>
                  <p>Dimanche: 09:00 - 14:00</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>{t('footer.allRightsReserved')} © {new Date().getFullYear()} Premium Barber</p>
        </div>
      </div>
    </footer>
  );
}
