'use client';

import { useI18n } from '@/lib/i18n/context';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, ZoomIn } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function GalleryPage() {
  const { t } = useI18n();
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const galleryImages = [
    { id: 1, category: 'Intérieur', title: 'Notre Salon', description: 'Vue intérieure du salon' },
    { id: 2, category: 'Coupe', title: 'Coupe Moderne', description: 'Style fade moderne' },
    { id: 3, category: 'Barbe', title: 'Soin Barbe', description: 'Taillage et modelage' },
    { id: 4, category: 'Outils', title: 'Outils Pro', description: 'Équipements professionnels' },
    { id: 5, category: 'Coupe', title: 'Coupe Classique', description: 'Style classique élégant' },
    { id: 6, category: 'Barbe', title: 'Rasage', description: 'Rasage traditionnel' },
    { id: 7, category: 'Intérieur', title: 'Espace Détente', description: 'Zone d\'attente confortable' },
    { id: 8, category: 'Coupe', title: 'Design Précis', description: 'Design créatif' },
    { id: 9, category: 'Barbe', title: 'Barbe Soignée', description: 'Finition parfaite' },
    { id: 10, category: 'Intérieur', title: 'Poste de Travail', description: 'Espace de travail moderne' },
    { id: 11, category: 'Coupe', title: 'Style Tendance', description: 'Dernières tendances' },
    { id: 12, category: 'Barbe', title: 'Soin Complet', description: 'Traitement complet' },
  ];

  const categories = ['Tout', 'Intérieur', 'Coupe', 'Barbe'];
  const [selectedCategory, setSelectedCategory] = useState('Tout');

  const filteredImages = selectedCategory === 'Tout' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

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
              Notre Galerie
            </h1>
            <p className="text-xl md:text-2xl text-barbershop-gray mb-8 max-w-3xl mx-auto leading-relaxed">
              Découvrez notre salon et nos réalisations
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-barbershop-charcoal border-b border-barbershop-gold/20">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-2 rounded-none border-2 transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-barbershop-gold text-white border-barbershop-gold'
                    : 'bg-transparent text-barbershop-gray border-barbershop-gold/30 hover:border-barbershop-gold/60'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-24 bg-barbershop-charcoal">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="relative group cursor-pointer"
                onClick={() => setSelectedImage(image.id)}
              >
                <Card className="bg-barbershop-black border-barbershop-gold/20 overflow-hidden h-full">
                  <div className="aspect-square bg-gradient-to-br from-barbershop-charcoal to-barbershop-black relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-20 h-20 bg-barbershop-gold/20 rounded-full flex items-center justify-center mx-auto mb-4">
                          <ZoomIn className="h-10 w-10 text-barbershop-gold" />
                        </div>
                        <p className="text-barbershop-gold text-sm font-medium">{image.category}</p>
                      </div>
                    </div>
                    
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-barbershop-gold/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="text-center p-4">
                        <h3 className="text-barbershop-cream font-bold text-lg mb-2">{image.title}</h3>
                        <p className="text-barbershop-black text-sm">{image.description}</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.9 }}
            className="relative max-w-4xl max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-barbershop-cream hover:text-barbershop-gold transition-colors"
            >
              Fermer
            </button>
            <div className="aspect-video bg-gradient-to-br from-barbershop-charcoal to-barbershop-black rounded-none border-2 border-barbershop-gold/30 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-32 h-32 bg-barbershop-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <ZoomIn className="h-16 w-16 text-barbershop-gold" />
                </div>
                <h3 className="text-barbershop-cream font-bold text-2xl mb-2">
                  {galleryImages.find(img => img.id === selectedImage)?.title}
                </h3>
                <p className="text-barbershop-gold mb-4">
                  {galleryImages.find(img => img.id === selectedImage)?.category}
                </p>
                <p className="text-barbershop-gray">
                  {galleryImages.find(img => img.id === selectedImage)?.description}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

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
              Prêt à Nous Visiter ?
            </h2>
            <p className="text-barbershop-gray text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
              Venez découvrir notre salon en personne et vivre l'expérience Premium Barber.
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
