'use client';

import { useI18n } from '@/lib/i18n/context';
import { useEffect } from 'react';

export function LocaleWrapper({ children }: { children: React.ReactNode }) {
  const { dir, locale } = useI18n();

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = locale;
    
    // Apply font based on locale
    if (locale === 'ar') {
      document.body.classList.remove('font-geist-sans');
      document.body.classList.add('font-cairo');
    } else {
      document.body.classList.remove('font-cairo');
      document.body.classList.add('font-geist-sans');
    }
  }, [dir, locale]);

  return <>{children}</>;
}
