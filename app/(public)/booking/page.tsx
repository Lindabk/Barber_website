'use client';

import { useI18n } from '@/lib/i18n/context';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Calendar, Clock, User, Scissors, Check, ArrowRight, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

function BookingContent() {
  const { t } = useI18n();
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get('service');

  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState<number[]>([]);
  const [selectedBarber, setSelectedBarber] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    notes: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [bookingReference, setBookingReference] = useState('');

  const services = [
    { id: 1, name: 'Coupe Classique', nameAr: 'قص كلاسيكي', price: 25, duration: 30, category: 'haircuts' },
    { id: 2, name: 'Coupe Moderne', nameAr: 'قص عصري', price: 35, duration: 45, category: 'haircuts' },
    { id: 3, name: 'Coupe Premium', nameAr: 'قص متميز', price: 45, duration: 60, category: 'haircuts' },
    { id: 4, name: 'Taillage de Barbe', nameAr: 'تقليم اللحية', price: 20, duration: 30, category: 'beard' },
    { id: 5, name: 'Soin Barbe Complet', nameAr: 'عناية كاملة باللحية', price: 35, duration: 45, category: 'beard' },
    { id: 6, name: 'Rasage Traditionnel', nameAr: 'حلاقة تقليدية', price: 30, duration: 30, category: 'shave' },
    { id: 7, name: 'Rasage de Tête', nameAr: 'حلاقة الرأس', price: 40, duration: 45, category: 'shave' },
    { id: 8, name: 'Lavage et Coiffage', nameAr: 'غسل وتصفيف', price: 15, duration: 20, category: 'haircare' },
    { id: 9, name: 'Soin Capillaire', nameAr: 'عناية بالشعر', price: 40, duration: 40, category: 'haircare' },
    { id: 10, name: 'Pack Complet', nameAr: 'الباقة الكاملة', price: 80, duration: 90, category: 'packages' },
    { id: 11, name: 'Pack Relax', nameAr: 'باقة الاسترخاء', price: 95, duration: 105, category: 'packages' },
  ];

  const barbers = [
    { id: 0, name: "N'importe quel coiffeur", nameAr: 'أي حلاق متاح', role: '', rating: null },
    { id: 1, name: 'Ahmed Ben Ali', nameAr: 'أحمد بن علي', role: 'Maître Barbier', rating: 4.9 },
    { id: 2, name: 'Karim Tounsi', nameAr: 'كريم التونسي', role: 'Senior Styliste', rating: 4.8 },
    { id: 3, name: 'Youssef Hammami', nameAr: 'يوسف الحمامي', role: 'Styliste Créatif', rating: 4.9 },
    { id: 4, name: 'Mohamed Kaddour', nameAr: 'محمد قدور', role: 'Barber Expert', rating: 4.7 },
  ];

  const dates = Array.from({ length: 14 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i + 1);
    return date;
  });

  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00', '18:30'
  ];

  const totalDuration = selectedServices.reduce((sum, id) => {
    const service = services.find(s => s.id === id);
    return sum + (service?.duration || 0);
  }, 0);

  const totalPrice = selectedServices.reduce((sum, id) => {
    const service = services.find(s => s.id === id);
    return sum + (service?.price || 0);
  }, 0);

  useEffect(() => {
    if (preselectedService) {
      const serviceId = parseInt(preselectedService);
      if (services.find(s => s.id === serviceId)) {
        setSelectedServices([serviceId]);
      }
    }
  }, [preselectedService]);

  const handleServiceToggle = (serviceId: number) => {
    setSelectedServices(prev =>
      prev.includes(serviceId)
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const handleSubmit = () => {
    const ref = 'BK' + Date.now().toString(36).toUpperCase();
    setBookingReference(ref);
    setIsSubmitted(true);
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}min`;
    }
    return `${mins} min`;
  };

  const formatDate = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', day: 'numeric', month: 'long' };
    return date.toLocaleDateString('fr-FR', options);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen py-24 bg-barbershop-charcoal">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto"
          >
            <Card className="bg-barbershop-black border-barbershop-gold/20">
              <CardContent className="p-12 text-center">
                <div className="w-20 h-20 bg-barbershop-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check className="h-10 w-10 text-barbershop-gold" />
                </div>
                <h2 className="text-3xl font-bold text-barbershop-cream mb-4">
                  {t('booking.bookingSuccess')}
                </h2>
                <p className="text-barbershop-gray mb-6">
                  {t('booking.bookingConfirmed')}
                </p>
                <div className="bg-barbershop-charcoal border border-barbershop-gold/20 rounded-none p-6 mb-6">
                  <p className="text-barbershop-gold text-sm mb-2">{t('booking.bookingReference')}</p>
                  <p className="text-2xl font-bold text-barbershop-cream">{bookingReference}</p>
                </div>
                <Button
                  onClick={() => (window.location.href = '/')}
                  className="bg-barbershop-gold hover:bg-barbershop-gold/90 text-white border-2 border-barbershop-gold"
                >
                  Retour à l'accueil
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-24 bg-barbershop-charcoal">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-barbershop-cream mb-4 text-center">
            {t('booking.title')}
          </h1>
          <p className="text-barbershop-gray text-center mb-12">
            Suivez les étapes pour réserver votre rendez-vous
          </p>

          {/* Progress Steps */}
          <div className="flex justify-between mb-12">
            {[1, 2, 3, 4, 5].map((s) => (
              <div key={s} className="flex-1 flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    step >= s ? 'bg-barbershop-gold text-barbershop-black' : 'bg-barbershop-black text-barbershop-gray border border-barbershop-gold/30'
                  }`}
                >
                  {step > s ? <Check className="h-5 w-5" /> : s}
                </div>
                {s < 5 && <div className={`flex-1 h-0.5 mx-2 ${step > s ? 'bg-barbershop-gold' : 'bg-barbershop-gold/30'}`} />}
              </div>
            ))}
          </div>

          <Card className="bg-barbershop-black border-barbershop-gold/20">
            <CardContent className="p-8">
              <AnimatePresence mode="wait">
                {/* Step 1: Services */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h2 className="text-2xl font-bold text-barbershop-cream mb-6 flex items-center gap-3">
                      <Scissors className="h-6 w-6 text-barbershop-gold" />
                      {t('booking.step1')}
                    </h2>
                    <p className="text-barbershop-gray mb-6">{t('booking.selectServices')}</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {services.map((service) => (
                        <motion.div key={service.id} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                          <div
                            onClick={() => handleServiceToggle(service.id)}
                            className={`p-4 border-2 rounded-none cursor-pointer transition-all ${
                              selectedServices.includes(service.id)
                                ? 'border-barbershop-gold bg-barbershop-gold/10'
                                : 'border-barbershop-gold/20 hover:border-barbershop-gold/50'
                            }`}
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h3 className="font-semibold text-barbershop-cream">{service.name}</h3>
                                <p className="text-barbershop-gold text-sm">{service.nameAr}</p>
                                <div className="flex items-center gap-4 mt-2 text-sm text-barbershop-gray">
                                  <span className="flex items-center gap-1">
                                    <Clock className="h-4 w-4" />
                                    {formatDuration(service.duration)}
                                  </span>
                                  <span className="font-semibold text-barbershop-cream">{service.price} DT</span>
                                </div>
                              </div>
                              <Checkbox checked={selectedServices.includes(service.id)} className="mt-1" />
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Barber */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h2 className="text-2xl font-bold text-barbershop-cream mb-6 flex items-center gap-3">
                      <User className="h-6 w-6 text-barbershop-gold" />
                      {t('booking.step2')}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {barbers.map((barber) => (
                        <motion.div key={barber.id} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                          <div
                            onClick={() => setSelectedBarber(barber.id)}
                            className={`p-4 border-2 rounded-none cursor-pointer transition-all ${
                              selectedBarber === barber.id
                                ? 'border-barbershop-gold bg-barbershop-gold/10'
                                : 'border-barbershop-gold/20 hover:border-barbershop-gold/50'
                            }`}
                          >
                            <div className="flex items-start justify-between">
                              <div>
                                <h3 className="font-semibold text-barbershop-cream">{barber.name}</h3>
                                <p className="text-barbershop-gold text-sm">{barber.nameAr}</p>
                                {barber.role && <p className="text-barbershop-gray text-sm">{barber.role}</p>}
                                {barber.rating && <p className="text-barbershop-gold text-sm">★ {barber.rating}</p>}
                              </div>
                              <Checkbox checked={selectedBarber === barber.id} className="mt-1" />
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Date */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h2 className="text-2xl font-bold text-barbershop-cream mb-6 flex items-center gap-3">
                      <Calendar className="h-6 w-6 text-barbershop-gold" />
                      {t('booking.step3')}
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
                      {dates.map((date) => {
                        const dateStr = date.toISOString().split('T')[0];
                        return (
                          <motion.button
                            key={dateStr}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setSelectedDate(dateStr)}
                            className={`p-4 border-2 rounded-none transition-all ${
                              selectedDate === dateStr
                                ? 'border-barbershop-gold bg-barbershop-gold/10'
                                : 'border-barbershop-gold/20 hover:border-barbershop-gold/50'
                            }`}
                          >
                            <div className="text-barbershop-cream font-semibold">{date.getDate()}</div>
                            <div className="text-barbershop-gray text-xs">{date.toLocaleDateString('fr-FR', { month: 'short' })}</div>
                            <div className="text-barbershop-gold text-xs">{date.toLocaleDateString('fr-FR', { weekday: 'short' })}</div>
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* Step 4: Time */}
                {step === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h2 className="text-2xl font-bold text-barbershop-cream mb-6 flex items-center gap-3">
                      <Clock className="h-6 w-6 text-barbershop-gold" />
                      {t('booking.step4')}
                    </h2>
                    <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                      {timeSlots.map((time) => (
                        <motion.button
                          key={time}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setSelectedTime(time)}
                          className={`p-4 border-2 rounded-none transition-all ${
                            selectedTime === time
                              ? 'border-barbershop-gold bg-barbershop-gold/10'
                              : 'border-barbershop-gold/20 hover:border-barbershop-gold/50'
                          }`}
                        >
                          <div className="text-barbershop-cream font-semibold">{time}</div>
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Step 5: Form & Summary */}
                {step === 5 && (
                  <motion.div
                    key="step5"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h2 className="text-2xl font-bold text-barbershop-cream mb-6 flex items-center gap-3">
                      <User className="h-6 w-6 text-barbershop-gold" />
                      {t('booking.step5')}
                    </h2>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      {/* Form */}
                      <div className="space-y-4">
                        <div>
                          <Label className="text-barbershop-cream">{t('booking.fullName')}</Label>
                          <Input
                            value={formData.fullName}
                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                            className="bg-barbershop-charcoal border-barbershop-gold/30 text-barbershop-cream"
                            placeholder="Votre nom complet"
                          />
                        </div>
                        <div>
                          <Label className="text-barbershop-cream">{t('booking.phone')}</Label>
                          <Input
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="bg-barbershop-charcoal border-barbershop-gold/30 text-barbershop-cream"
                            placeholder="+216 XX XXX XXX"
                          />
                        </div>
                        <div>
                          <Label className="text-barbershop-cream">{t('booking.notes')}</Label>
                          <textarea
                            value={formData.notes}
                            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                            className="w-full px-4 py-2 bg-barbershop-charcoal border border-barbershop-gold/30 rounded-none text-barbershop-cream placeholder:text-barbershop-gray/50 focus:outline-none focus:border-barbershop-gold"
                            rows={3}
                            placeholder="Notes optionnelles..."
                          />
                        </div>
                      </div>

                      {/* Summary */}
                      <div className="bg-barbershop-charcoal border border-barbershop-gold/20 p-6">
                        <h3 className="text-xl font-bold text-barbershop-cream mb-4">{t('booking.summary')}</h3>

                        <div className="space-y-3 mb-6">
                          <div>
                            <p className="text-barbershop-gold text-sm">Services</p>
                            {selectedServices.map((id) => {
                              const service = services.find((s) => s.id === id);
                                  return <p key={id} className="text-barbershop-cream">{service?.name}</p>;
                                })}
                          </div>
                          <div>
                            <p className="text-barbershop-gold text-sm">Coiffeur</p>
                            <p className="text-barbershop-cream">{barbers.find((b) => b.id === selectedBarber)?.name}</p>
                          </div>
                          <div>
                            <p className="text-barbershop-gold text-sm">Date</p>
                            <p className="text-barbershop-cream">{selectedDate && formatDate(new Date(selectedDate))}</p>
                          </div>
                          <div>
                            <p className="text-barbershop-gold text-sm">Heure</p>
                            <p className="text-barbershop-cream">{selectedTime}</p>
                          </div>
                        </div>

                        <div className="border-t border-barbershop-gold/20 pt-4 space-y-2">
                          <div className="flex justify-between">
                            <span className="text-barbershop-gray">{t('booking.totalDuration')}</span>
                            <span className="text-barbershop-cream">{formatDuration(totalDuration)}</span>
                          </div>
                          <div className="flex justify-between text-lg font-bold">
                            <span className="text-barbershop-gray">{t('booking.totalPrice')}</span>
                            <span className="text-barbershop-gold">{totalPrice} DT</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8 pt-6 border-t border-barbershop-gold/20">
                <Button
                  variant="outline"
                  onClick={() => setStep(step - 1)}
                  disabled={step === 1}
                  className="border-barbershop-gold text-barbershop-gold hover:bg-barbershop-gold/10"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Précédent
                </Button>
                <Button
                  onClick={() => {
                    if (step === 5) {
                      handleSubmit();
                    } else {
                      setStep(step + 1);
                    }
                  }}
                  disabled={
                    (step === 1 && selectedServices.length === 0) ||
                    (step === 2 && selectedBarber === null) ||
                    (step === 3 && selectedDate === null) ||
                    (step === 4 && selectedTime === null) ||
                    (step === 5 && (!formData.fullName || !formData.phone))
                  }
                  className="bg-barbershop-gold hover:bg-barbershop-gold/90 text-white border-2 border-barbershop-gold"
                >
                  {step === 5 ? t('booking.confirmBooking') : 'Suivant'}
                  {step < 5 && <ArrowRight className="ml-2 h-4 w-4" />}
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen py-24 bg-barbershop-charcoal flex items-center justify-center"><div className="text-barbershop-cream">Chargement...</div></div>}>
      <BookingContent />
    </Suspense>
  );
}
