'use client';

import { useI18n } from '@/lib/i18n/context';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Globe,
  Home,
  Info,
  Phone,
  Share2,
  MapPin,
  Palette,
  Save,
  Eye,
  Upload,
  Image as ImageIcon,
  Instagram,
  Facebook,
  MessageCircle,
  Mail,
  Star,
  Award,
  Clock,
  CheckCircle,
} from 'lucide-react';
import { useState } from 'react';

type TabValue = 'general' | 'homepage' | 'about' | 'contact' | 'social' | 'location' | 'appearance';

interface WebsiteContent {
  general: {
    businessNameFr: string;
    businessNameAr: string;
    descriptionFr: string;
    descriptionAr: string;
    sloganFr: string;
    sloganAr: string;
    logo?: string;
  };
  homepage: {
    heroTitleFr: string;
    heroTitleAr: string;
    heroSubtitleFr: string;
    heroSubtitleAr: string;
    heroImage?: string;
    ctaTextFr: string;
    ctaTextAr: string;
    featuredServices: string[];
    promotionalBanner?: string;
  };
  about: {
    storyFr: string;
    storyAr: string;
    valuesFr: string;
    valuesAr: string;
    experience: string;
    achievements: string;
  };
  contact: {
    phone: string;
    whatsapp: string;
    email?: string;
    descriptionFr: string;
    descriptionAr: string;
  };
  social: {
    instagram: string;
    facebook?: string;
    tiktok?: string;
    youtube?: string;
  };
  location: {
    mapLink1: string;
    mapLink2: string;
    primaryMap: '1' | '2';
    branchInfo?: string;
  };
  appearance: {
    heroImages: string[];
    galleryImages: string[];
    featuredSections: string[];
    publicContactPhone: string;
    publicContactWhatsapp: string;
  };
}

export default function AdminWebsitePage() {
  const { t } = useI18n();
  
  const [activeTab, setActiveTab] = useState<TabValue>('general');
  const [showPreview, setShowPreview] = useState(false);

  // Demo website content
  const [content, setContent] = useState<WebsiteContent>({
    general: {
      businessNameFr: 'VIP Salon de Coiff',
      businessNameAr: 'صالون الحلاقة VIP',
      descriptionFr: 'Le salon de coiffure premium pour hommes à Tunis',
      descriptionAr: 'صالون حلاقة راقٍ للرجال في تونس',
      sloganFr: 'L\'excellence au service de votre style',
      sloganAr: 'التميز في خدمة أناقتك',
    },
    homepage: {
      heroTitleFr: 'Transformez votre style',
      heroTitleAr: 'غيّر مظهرك',
      heroSubtitleFr: 'Découvrez l\'excellence de la coiffure masculine avec nos experts',
      heroSubtitleAr: 'اكتشف تميز الحلاقة للرجال مع خبرائنا',
      ctaTextFr: 'Réserver maintenant',
      ctaTextAr: 'احجز الآن',
      featuredServices: ['1', '2', '8'],
    },
    about: {
      storyFr: 'Fondé en 2010, VIP Salon de Coiff est devenu une référence en matière de coiffure masculine en Tunisie.',
      storyAr: 'تأسس في عام 2010، أصبح صالون الحلاقة VIP مرجعاً في مجال الحلاقة للرجال في تونس.',
      valuesFr: 'Qualité, professionnalisme, satisfaction client',
      valuesAr: 'الجودة، الاحترافية، رضا العملاء',
      experience: '14 ans d\'expérience',
      achievements: 'Plus de 10,000 clients satisfaits',
    },
    contact: {
      phone: '+216 53990412',
      whatsapp: '+216 53990412',
      email: 'contact@vipsalon.tn',
      descriptionFr: 'Contactez-nous pour prendre rendez-vous ou pour toute question',
      descriptionAr: 'اتصل بنا لحجز موعد أو لأي استفسار',
    },
    social: {
      instagram: 'https://www.instagram.com/vip_salon_de_coiff',
      facebook: '',
    },
    location: {
      mapLink1: 'https://maps.app.goo.gl/VAbMZhQwdAMBX8pN7',
      mapLink2: 'https://maps.app.goo.gl/qo7pPx7ts7y8RhjD7?g_st=ic',
      primaryMap: '1',
    },
    appearance: {
      heroImages: [],
      galleryImages: [],
      featuredSections: ['services', 'barbers', 'reviews'],
      publicContactPhone: '+216 53990412',
      publicContactWhatsapp: '+216 53990412',
    },
  });

  const handleSave = () => {
    // In production, this would save to Supabase
    console.log('Saving content:', content);
  };

  const tabs = [
    { value: 'general' as TabValue, label: 'Général', icon: Globe },
    { value: 'homepage' as TabValue, label: 'Accueil', icon: Home },
    { value: 'about' as TabValue, label: 'À propos', icon: Info },
    { value: 'contact' as TabValue, label: 'Contact', icon: Phone },
    { value: 'social' as TabValue, label: 'Réseaux sociaux', icon: Share2 },
    { value: 'location' as TabValue, label: 'Localisation', icon: MapPin },
    { value: 'appearance' as TabValue, label: 'Apparence', icon: Palette },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gestion du site</h1>
          <p className="text-muted-foreground mt-1">Gérez le contenu et les paramètres du site web</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setShowPreview(!showPreview)}>
            <Eye className="mr-2 h-4 w-4" />
            {showPreview ? 'Masquer' : 'Aperçu'}
          </Button>
          <Button onClick={handleSave} className="bg-primary hover:bg-primary/90">
            <Save className="mr-2 h-4 w-4" />
            Enregistrer
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Content Editor */}
        <Card className="border-border bg-card">
          <CardContent className="p-6">
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as TabValue)}>
              <TabsList className="grid grid-cols-7 w-full mb-6">
                {tabs.map((tab) => (
                  <TabsTrigger key={tab.value} value={tab.value} className="flex flex-col gap-1">
                    <tab.icon className="h-4 w-4" />
                    <span className="text-xs">{tab.label}</span>
                  </TabsTrigger>
                ))}
              </TabsList>

              {/* General Information */}
              <TabsContent value="general" className="space-y-4">
                <div className="space-y-2">
                  <Label>Logo</Label>
                  <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      Télécharger le logo
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="businessNameFr">Nom (Français)</Label>
                    <Input
                      id="businessNameFr"
                      value={content.general.businessNameFr}
                      onChange={(e) => setContent(prev => ({
                        ...prev,
                        general: { ...prev.general, businessNameFr: e.target.value }
                      }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="businessNameAr">Nom (Arabe)</Label>
                    <Input
                      id="businessNameAr"
                      value={content.general.businessNameAr}
                      onChange={(e) => setContent(prev => ({
                        ...prev,
                        general: { ...prev.general, businessNameAr: e.target.value }
                      }))}
                      dir="rtl"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="descriptionFr">Description (Français)</Label>
                  <Textarea
                    id="descriptionFr"
                    value={content.general.descriptionFr}
                    onChange={(e) => setContent(prev => ({
                      ...prev,
                      general: { ...prev.general, descriptionFr: e.target.value }
                    }))}
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="descriptionAr">Description (Arabe)</Label>
                  <Textarea
                    id="descriptionAr"
                    value={content.general.descriptionAr}
                    onChange={(e) => setContent(prev => ({
                      ...prev,
                      general: { ...prev.general, descriptionAr: e.target.value }
                    }))}
                    rows={3}
                    dir="rtl"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="sloganFr">Slogan (Français)</Label>
                    <Input
                      id="sloganFr"
                      value={content.general.sloganFr}
                      onChange={(e) => setContent(prev => ({
                        ...prev,
                        general: { ...prev.general, sloganFr: e.target.value }
                      }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sloganAr">Slogan (Arabe)</Label>
                    <Input
                      id="sloganAr"
                      value={content.general.sloganAr}
                      onChange={(e) => setContent(prev => ({
                        ...prev,
                        general: { ...prev.general, sloganAr: e.target.value }
                      }))}
                      dir="rtl"
                    />
                  </div>
                </div>
              </TabsContent>

              {/* Homepage */}
              <TabsContent value="homepage" className="space-y-4">
                <div className="space-y-2">
                  <Label>Image de la bannière</Label>
                  <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                    <ImageIcon className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      Télécharger l'image de la bannière
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="heroTitleFr">Titre héro (Français)</Label>
                    <Input
                      id="heroTitleFr"
                      value={content.homepage.heroTitleFr}
                      onChange={(e) => setContent(prev => ({
                        ...prev,
                        homepage: { ...prev.homepage, heroTitleFr: e.target.value }
                      }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="heroTitleAr">Titre héro (Arabe)</Label>
                    <Input
                      id="heroTitleAr"
                      value={content.homepage.heroTitleAr}
                      onChange={(e) => setContent(prev => ({
                        ...prev,
                        homepage: { ...prev.homepage, heroTitleAr: e.target.value }
                      }))}
                      dir="rtl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="heroSubtitleFr">Sous-titre (Français)</Label>
                    <Textarea
                      id="heroSubtitleFr"
                      value={content.homepage.heroSubtitleFr}
                      onChange={(e) => setContent(prev => ({
                        ...prev,
                        homepage: { ...prev.homepage, heroSubtitleFr: e.target.value }
                      }))}
                      rows={2}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="heroSubtitleAr">Sous-titre (Arabe)</Label>
                    <Textarea
                      id="heroSubtitleAr"
                      value={content.homepage.heroSubtitleAr}
                      onChange={(e) => setContent(prev => ({
                        ...prev,
                        homepage: { ...prev.homepage, heroSubtitleAr: e.target.value }
                      }))}
                      rows={2}
                      dir="rtl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="ctaTextFr">Texte CTA (Français)</Label>
                    <Input
                      id="ctaTextFr"
                      value={content.homepage.ctaTextFr}
                      onChange={(e) => setContent(prev => ({
                        ...prev,
                        homepage: { ...prev.homepage, ctaTextFr: e.target.value }
                      }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="ctaTextAr">Texte CTA (Arabe)</Label>
                    <Input
                      id="ctaTextAr"
                      value={content.homepage.ctaTextAr}
                      onChange={(e) => setContent(prev => ({
                        ...prev,
                        homepage: { ...prev.homepage, ctaTextAr: e.target.value }
                      }))}
                      dir="rtl"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Services en vedette</Label>
                  <p className="text-xs text-muted-foreground">Sélectionnez les services à afficher sur la page d'accueil</p>
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-muted-foreground">Sélection des services (à implémenter avec les services)</p>
                  </div>
                </div>
              </TabsContent>

              {/* About */}
              <TabsContent value="about" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="storyFr">Histoire (Français)</Label>
                  <Textarea
                    id="storyFr"
                    value={content.about.storyFr}
                    onChange={(e) => setContent(prev => ({
                      ...prev,
                      about: { ...prev.about, storyFr: e.target.value }
                    }))}
                    rows={4}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="storyAr">Histoire (Arabe)</Label>
                  <Textarea
                    id="storyAr"
                    value={content.about.storyAr}
                    onChange={(e) => setContent(prev => ({
                      ...prev,
                      about: { ...prev.about, storyAr: e.target.value }
                    }))}
                    rows={4}
                    dir="rtl"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="valuesFr">Valeurs (Français)</Label>
                    <Textarea
                      id="valuesFr"
                      value={content.about.valuesFr}
                      onChange={(e) => setContent(prev => ({
                        ...prev,
                        about: { ...prev.about, valuesFr: e.target.value }
                      }))}
                      rows={2}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="valuesAr">Valeurs (Arabe)</Label>
                    <Textarea
                      id="valuesAr"
                      value={content.about.valuesAr}
                      onChange={(e) => setContent(prev => ({
                        ...prev,
                        about: { ...prev.about, valuesAr: e.target.value }
                      }))}
                      rows={2}
                      dir="rtl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="experience">Expérience</Label>
                    <Input
                      id="experience"
                      value={content.about.experience}
                      onChange={(e) => setContent(prev => ({
                        ...prev,
                        about: { ...prev.about, experience: e.target.value }
                      }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="achievements">Réalisations</Label>
                    <Input
                      id="achievements"
                      value={content.about.achievements}
                      onChange={(e) => setContent(prev => ({
                        ...prev,
                        about: { ...prev.about, achievements: e.target.value }
                      }))}
                    />
                  </div>
                </div>
              </TabsContent>

              {/* Contact */}
              <TabsContent value="contact" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Téléphone</Label>
                  <Input
                    id="phone"
                    value={content.contact.phone}
                    onChange={(e) => setContent(prev => ({
                      ...prev,
                      contact: { ...prev.contact, phone: e.target.value }
                    }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="whatsapp">WhatsApp</Label>
                  <Input
                    id="whatsapp"
                    value={content.contact.whatsapp}
                    onChange={(e) => setContent(prev => ({
                      ...prev,
                      contact: { ...prev.contact, whatsapp: e.target.value }
                    }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email (optionnel)</Label>
                  <Input
                    id="email"
                    type="email"
                    value={content.contact.email}
                    onChange={(e) => setContent(prev => ({
                      ...prev,
                      contact: { ...prev.contact, email: e.target.value }
                    }))}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="contactDescFr">Description (Français)</Label>
                    <Textarea
                      id="contactDescFr"
                      value={content.contact.descriptionFr}
                      onChange={(e) => setContent(prev => ({
                        ...prev,
                        contact: { ...prev.contact, descriptionFr: e.target.value }
                      }))}
                      rows={2}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contactDescAr">Description (Arabe)</Label>
                    <Textarea
                      id="contactDescAr"
                      value={content.contact.descriptionAr}
                      onChange={(e) => setContent(prev => ({
                        ...prev,
                        contact: { ...prev.contact, descriptionAr: e.target.value }
                      }))}
                      rows={2}
                      dir="rtl"
                    />
                  </div>
                </div>
              </TabsContent>

              {/* Social Media */}
              <TabsContent value="social" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="instagram">Instagram</Label>
                  <div className="flex items-center gap-2">
                    <Instagram className="h-4 w-4 text-muted-foreground" />
                    <Input
                      id="instagram"
                      value={content.social.instagram}
                      onChange={(e) => setContent(prev => ({
                        ...prev,
                        social: { ...prev.social, instagram: e.target.value }
                      }))}
                      placeholder="https://www.instagram.com/..."
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="facebook">Facebook (optionnel)</Label>
                  <div className="flex items-center gap-2">
                    <Facebook className="h-4 w-4 text-muted-foreground" />
                    <Input
                      id="facebook"
                      value={content.social.facebook}
                      onChange={(e) => setContent(prev => ({
                        ...prev,
                        social: { ...prev.social, facebook: e.target.value }
                      }))}
                      placeholder="https://www.facebook.com/..."
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tiktok">TikTok (optionnel)</Label>
                  <div className="flex items-center gap-2">
                    <Share2 className="h-4 w-4 text-muted-foreground" />
                    <Input
                      id="tiktok"
                      value={content.social.tiktok}
                      onChange={(e) => setContent(prev => ({
                        ...prev,
                        social: { ...prev.social, tiktok: e.target.value }
                      }))}
                      placeholder="https://www.tiktok.com/..."
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="youtube">YouTube (optionnel)</Label>
                  <div className="flex items-center gap-2">
                    <Share2 className="h-4 w-4 text-muted-foreground" />
                    <Input
                      id="youtube"
                      value={content.social.youtube}
                      onChange={(e) => setContent(prev => ({
                        ...prev,
                        social: { ...prev.social, youtube: e.target.value }
                      }))}
                      placeholder="https://www.youtube.com/..."
                    />
                  </div>
                </div>
              </TabsContent>

              {/* Location */}
              <TabsContent value="location" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="mapLink1">Lien Google Maps 1</Label>
                  <Input
                    id="mapLink1"
                    value={content.location.mapLink1}
                    onChange={(e) => setContent(prev => ({
                      ...prev,
                      location: { ...prev.location, mapLink1: e.target.value }
                    }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="mapLink2">Lien Google Maps 2</Label>
                  <Input
                    id="mapLink2"
                    value={content.location.mapLink2}
                    onChange={(e) => setContent(prev => ({
                      ...prev,
                      location: { ...prev.location, mapLink2: e.target.value }
                    }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Carte principale</Label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="primaryMap"
                        value="1"
                        checked={content.location.primaryMap === '1'}
                        onChange={(e) => setContent(prev => ({
                          ...prev,
                          location: { ...prev.location, primaryMap: e.target.value as '1' | '2' }
                        }))}
                      />
                      <span>Lien 1</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="primaryMap"
                        value="2"
                        checked={content.location.primaryMap === '2'}
                        onChange={(e) => setContent(prev => ({
                          ...prev,
                          location: { ...prev.location, primaryMap: e.target.value as '1' | '2' }
                        }))}
                      />
                      <span>Lien 2</span>
                    </label>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="branchInfo">Informations de succursale (optionnel)</Label>
                  <Textarea
                    id="branchInfo"
                    value={content.location.branchInfo}
                    onChange={(e) => setContent(prev => ({
                      ...prev,
                      location: { ...prev.location, branchInfo: e.target.value }
                    }))}
                    placeholder="Informations supplémentaires sur l'emplacement..."
                    rows={2}
                  />
                </div>
              </TabsContent>

              {/* Appearance */}
              <TabsContent value="appearance" className="space-y-4">
                <div className="space-y-2">
                  <Label>Images de la bannière</Label>
                  <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      Télécharger les images de la bannière
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Images de la galerie</Label>
                  <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      Télécharger les images de la galerie
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Sections en vedette</Label>
                  <p className="text-xs text-muted-foreground">Sélectionnez les sections à afficher sur la page d'accueil</p>
                  <div className="space-y-2">
                    {['Services', 'Coiffeurs', 'Avis', 'Galerie'].map((section) => (
                      <div key={section} className="flex items-center justify-between p-3 border rounded-lg">
                        <span>{section}</span>
                        <Switch defaultChecked={content.appearance.featuredSections.includes(section.toLowerCase())} />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="publicPhone">Téléphone public</Label>
                  <Input
                    id="publicPhone"
                    value={content.appearance.publicContactPhone}
                    onChange={(e) => setContent(prev => ({
                      ...prev,
                      appearance: { ...prev.appearance, publicContactPhone: e.target.value }
                    }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="publicWhatsapp">WhatsApp public</Label>
                  <Input
                    id="publicWhatsapp"
                    value={content.appearance.publicContactWhatsapp}
                    onChange={(e) => setContent(prev => ({
                      ...prev,
                      appearance: { ...prev.appearance, publicContactWhatsapp: e.target.value }
                    }))}
                  />
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Live Preview */}
        {showPreview && (
          <Card className="border-border bg-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">Aperçu en direct</h3>
                <Badge variant="outline">Français</Badge>
              </div>
              
              <div className="space-y-4">
                {/* Hero Preview */}
                <div className="relative h-48 bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-center p-6">
                    <div>
                      <h2 className="text-2xl font-bold text-foreground">{content.homepage.heroTitleFr}</h2>
                      <p className="text-sm text-muted-foreground mt-2">{content.homepage.heroSubtitleFr}</p>
                      <Button className="mt-4 bg-primary hover:bg-primary/90">
                        {content.homepage.ctaTextFr}
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Business Info Preview */}
                <div className="p-4 border rounded-lg space-y-2">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-primary" />
                    <span className="font-semibold">{content.general.businessNameFr}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{content.general.sloganFr}</p>
                  <p className="text-sm text-muted-foreground">{content.general.descriptionFr}</p>
                </div>

                {/* Contact Preview */}
                <div className="p-4 border rounded-lg space-y-2">
                  <h4 className="font-semibold text-foreground flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    Contact
                  </h4>
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-3 w-3 text-muted-foreground" />
                    <span>{content.contact.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <MessageCircle className="h-3 w-3 text-green-500" />
                    <span>{content.contact.whatsapp}</span>
                  </div>
                  {content.contact.email && (
                    <div className="flex items-center gap-2 text-sm">
                      <Mail className="h-3 w-3 text-muted-foreground" />
                      <span>{content.contact.email}</span>
                    </div>
                  )}
                </div>

                {/* Social Preview */}
                <div className="p-4 border rounded-lg space-y-2">
                  <h4 className="font-semibold text-foreground flex items-center gap-2">
                    <Share2 className="h-4 w-4" />
                    Réseaux sociaux
                  </h4>
                  {content.social.instagram && (
                    <div className="flex items-center gap-2 text-sm">
                      <Instagram className="h-3 w-3 text-pink-500" />
                      <a href={content.social.instagram} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                        Instagram
                      </a>
                    </div>
                  )}
                  {content.social.facebook && (
                    <div className="flex items-center gap-2 text-sm">
                      <Facebook className="h-3 w-3 text-blue-500" />
                      <a href={content.social.facebook} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                        Facebook
                      </a>
                    </div>
                  )}
                </div>

                {/* About Preview */}
                <div className="p-4 border rounded-lg space-y-2">
                  <h4 className="font-semibold text-foreground flex items-center gap-2">
                    <Info className="h-4 w-4" />
                    À propos
                  </h4>
                  <p className="text-sm text-muted-foreground">{content.about.storyFr}</p>
                  <div className="flex items-center gap-4 text-sm mt-2">
                    <div className="flex items-center gap-1">
                      <Award className="h-3 w-3 text-primary" />
                      <span>{content.about.experience}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <CheckCircle className="h-3 w-3 text-green-500" />
                      <span>{content.about.achievements}</span>
                    </div>
                  </div>
                </div>

                {/* Location Preview */}
                <div className="p-4 border rounded-lg space-y-2">
                  <h4 className="font-semibold text-foreground flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Localisation
                  </h4>
                  <a 
                    href={content.location.primaryMap === '1' ? content.location.mapLink1 : content.location.mapLink2}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline"
                  >
                    Voir sur Google Maps
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
