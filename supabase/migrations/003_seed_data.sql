-- ============================================
-- SEED DATA FOR TUNISIAN BARBERSHOP
-- ============================================

-- Note: This migration should be run AFTER initial schema
-- and AFTER creating an admin user via Supabase Auth

-- ============================================
-- BARBERSHOP (Single instance)
-- ============================================
INSERT INTO public.barbershops (id, name, description, address, city, phone, whatsapp_number, email, website, latitude, longitude, instagram_url, google_maps_url_1, google_maps_url_2, primary_map_url)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'VIP Salon de Coiff',
  'Un salon de coiffure moderne et élégant au cœur de Tunis. Nous offrons des services de coupe, rasage et soins capillaires de haute qualité.',
  '123 Avenue Habib Bourguiba',
  'Tunis',
  '+21650891089',
  '+21650891089',
  'contact@barbershop.tn',
  'https://barbershop.tn',
  36.8065,
  10.1815,
  'https://www.instagram.com/vip_salon_de_coiff',
  'https://maps.app.goo.gl/VAbMZhQwdAMBX8pN7',
  'https://maps.app.goo.gl/qo7pPx7ts7y8RhjD7?g_st=ic',
  'https://maps.app.goo.gl/VAbMZhQwdAMBX8pN7'
) ON CONFLICT DO NOTHING;

-- ============================================
-- BUSINESS SETTINGS
-- ============================================
INSERT INTO public.business_settings (barbershop_id, default_language, currency, timezone, booking_buffer_minutes, cancellation_deadline_hours, max_booking_days_ahead, whatsapp_enabled)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'fr',
  'TND',
  'Africa/Tunis',
  15,
  24,
  30,
  false
) ON CONFLICT DO NOTHING;

-- ============================================
-- SERVICE CATEGORIES
-- ============================================
INSERT INTO public.service_categories (id, name_fr, name_ar, description_fr, description_ar, display_order, is_active) VALUES
('10000000-0000-0000-0000-000000000001', 'Coupe de cheveux', 'قص الشعر', 'Différents styles de coupe pour hommes', 'أنماط مختلفة من القص للرجال', 1, true),
('10000000-0000-0000-0000-000000000002', 'Barbe', 'اللحية', 'Soins et taillage de barbe', 'العناية وتقليم اللحية', 2, true),
('10000000-0000-0000-0000-000000000003', 'Rasage', 'الحلاقة', 'Rasage traditionnel et moderne', 'الحلاقة التقليدية والحديثة', 3, true),
('10000000-0000-0000-0000-000000000004', 'Soins capillaires', 'العناية بالشعر', 'Traitements et soins pour les cheveux', 'العلاجات والعناية بالشعر', 4, true),
('10000000-0000-0000-0000-000000000005', 'Packs et offres', 'الباقات والعروض', 'Forfaits combinés à prix réduit', 'باقات مجتمعة بأسعار مخفضة', 5, true)
ON CONFLICT DO NOTHING;

-- ============================================
-- SERVICES
-- ============================================
INSERT INTO public.services (id, category_id, name_fr, name_ar, description_fr, description_ar, price, duration_minutes, display_order, is_active) VALUES
-- Coupe de cheveux
('20000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001', 'Coupe classique', 'قص كلاسيكي', 'Coupe de cheveux classique avec finition soignée', 'قص شعر كلاسيكي مع تشطيب أنيق', 25.000, 30, 1, true),
('20000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000001', 'Coupe moderne', 'قص عصري', 'Coupe de cheveux tendance et stylée', 'قص شعر عصري وأنيق', 35.000, 45, 2, true),
('20000000-0000-0000-0000-000000000003', '10000000-0000-0000-0000-000000000001', 'Coupe premium', 'قص متميز', 'Coupe de cheveux avec lavage et coiffage', 'قص شعر مع غسل وتصفيف', 45.000, 60, 3, true),

-- Barbe
('20000000-0000-0000-0000-000000000004', '10000000-0000-0000-0000-000000000002', 'Taillage de barbe', 'تقليم اللحية', 'Taillage et modelage de la barbe', 'تقليم وتشكيل اللحية', 20.000, 30, 4, true),
('20000000-0000-0000-0000-000000000005', '10000000-0000-0000-0000-000000000002', 'Soin barbe complet', 'عناية كاملة باللحية', 'Taillage, massage et soins pour la barbe', 'تقليم وتمسيد وعناية باللحية', 35.000, 45, 5, true),

-- Rasage
('20000000-0000-0000-0000-000000000006', '10000000-0000-0000-0000-000000000003', 'Rasage traditionnel', 'حلاقة تقليدية', 'Rasage à la serviette chaude', 'حلاقة بالمنشفة الساخنة', 30.000, 30, 6, true),
('20000000-0000-0000-0000-000000000007', '10000000-0000-0000-0000-000000000003', 'Rasage de tête', 'حلاقة الرأس', 'Rasage complet de la tête', 'حلاقة كاملة للرأس', 40.000, 45, 7, true),

-- Soins capillaires
('20000000-0000-0000-0000-000000000008', '10000000-0000-0000-0000-000000000004', 'Lavage et coiffage', 'غسل وتصفيف', 'Lavage des cheveux et coiffage', 'غسل الشعر وتصفيفه', 15.000, 20, 8, true),
('20000000-0000-0000-0000-000000000009', '10000000-0000-0000-0000-000000000004', 'Soin capillaire', 'عناية بالشعر', 'Traitement nourrissant pour les cheveux', 'علاج مغذي للشعر', 40.000, 40, 9, true),

-- Packs
('20000000-0000-0000-0000-000000000010', '10000000-0000-0000-0000-000000000005', 'Pack Complet', 'الباقة الكاملة', 'Coupe + Barbe + Rasage', 'قص + لحية + حلاقة', 80.000, 90, 10, true),
('20000000-0000-0000-0000-000000000011', '10000000-0000-0000-0000-000000000005', 'Pack Relax', 'باقة الاسترخاء', 'Coupe + Soin + Massage', 'قص + عناية + مساج', 95.000, 105, 11, true)
ON CONFLICT DO NOTHING;

-- ============================================
-- EMPLOYEES (Sample barbers)
-- ============================================
-- Note: These employees don't have profile_id (optional for demo)
INSERT INTO public.employees (id, barbershop_id, name, bio_fr, bio_ar, specializations, display_order, is_active) VALUES
('30000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', 'Ahmed Ben Ali', 'Expert en coiffure masculine avec plus de 10 ans d''expérience', 'خبير في قص الشعر للرجال بأكثر من 10 سنوات خبرة', ARRAY['20000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000003'], 1, true),
('30000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001', 'Karim Tounsi', 'Spécialiste du rasage traditionnel et de la barbe', 'متخصص في الحلاقة التقليدية واللحية', ARRAY['20000000-0000-0000-0000-000000000004', '20000000-0000-0000-0000-000000000005', '20000000-0000-0000-0000-000000000006'], 2, true),
('30000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000001', 'Youssef Hammami', 'Passionné des styles modernes et des soins capillaires', 'شغوف بالأنماط العصرية والعناية بالشعر', ARRAY['20000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000008', '20000000-0000-0000-0000-000000000009'], 3, true)
ON CONFLICT DO NOTHING;

-- ============================================
-- EMPLOYEE SERVICES (Assign services to employees)
-- ============================================
INSERT INTO public.employee_services (employee_id, service_id) VALUES
-- Ahmed
('30000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000001'),
('30000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000002'),
('30000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000003'),
('30000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000004'),
('30000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000010'),

-- Karim
('30000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000004'),
('30000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000005'),
('30000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000006'),
('30000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000007'),
('30000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000010'),

-- Youssef
('30000000-0000-0000-0000-000000000003', '20000000-0000-0000-0000-000000000001'),
('30000000-0000-0000-0000-000000000003', '20000000-0000-0000-0000-000000000002'),
('30000000-0000-0000-0000-000000000003', '20000000-0000-0000-0000-000000000008'),
('30000000-0000-0000-0000-000000000003', '20000000-0000-0000-0000-000000000009'),
('30000000-0000-0000-0000-000000000003', '20000000-0000-0000-0000-000000000011')
ON CONFLICT DO NOTHING;

-- ============================================
-- WORKING HOURS (Shop-level)
-- ============================================
INSERT INTO public.working_hours (employee_id, day_of_week, open_time, close_time, break_start_time, break_end_time, is_closed) VALUES
-- Monday
(NULL, 1, '09:00:00', '19:00:00', '13:00:00', '14:00:00', false),
-- Tuesday
(NULL, 2, '09:00:00', '19:00:00', '13:00:00', '14:00:00', false),
-- Wednesday
(NULL, 3, '09:00:00', '19:00:00', '13:00:00', '14:00:00', false),
-- Thursday
(NULL, 4, '09:00:00', '19:00:00', '13:00:00', '14:00:00', false),
-- Friday
(NULL, 5, '14:00:00', '20:00:00', NULL, NULL, false),
-- Saturday
(NULL, 6, '09:00:00', '18:00:00', NULL, NULL, false),
-- Sunday
(NULL, 0, '09:00:00', '14:00:00', NULL, NULL, false)
ON CONFLICT DO NOTHING;

-- ============================================
-- SAMPLE GALLERY IMAGES
-- ============================================
INSERT INTO public.gallery_images (id, barbershop_id, url, caption_fr, caption_ar, display_order, is_active) VALUES
('40000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', '/images/gallery/barbershop-interior.jpg', 'Intérieur du salon', 'صالة الحلاقة الداخلية', 1, true),
('40000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001', '/images/gallery/haircut.jpg', 'Coupe de cheveux', 'قص الشعر', 2, true),
('40000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000001', '/images/gallery/beard-grooming.jpg', 'Soins de la barbe', 'عناية باللحية', 3, true),
('40000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000000001', '/images/gallery/tools.jpg', 'Outils professionnels', 'أدوات احترافية', 4, true)
ON CONFLICT DO NOTHING;
