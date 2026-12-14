'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Locale } from '@/types';
import { getDirection } from '@/lib/i18n';

interface LanguageState {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set, get) => ({
      locale: 'ar',
      setLocale: (locale) => {
        if (typeof document !== 'undefined') {
          document.documentElement.lang = locale;
          document.documentElement.dir = getDirection(locale);
        }
        set({ locale });
      },
      toggleLocale: () => {
        const next: Locale = get().locale === 'ar' ? 'en' : 'ar';
        get().setLocale(next);
      },
    }),
    {
      name: 'qrevo-language',
      onRehydrateStorage: () => (state) => {
        if (state && typeof document !== 'undefined') {
          document.documentElement.lang = state.locale;
          document.documentElement.dir = getDirection(state.locale);
        }
      },
    }
  )
);
