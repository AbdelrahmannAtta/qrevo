import { dictionaries, type TranslationDictionary } from './dictionaries';
import type { Locale, LocalizedText } from '@/types';

export function getDictionary(locale: Locale): TranslationDictionary {
  return dictionaries[locale] || dictionaries.ar;
}

export function tText(text: LocalizedText | undefined | null, locale: Locale): string {
  if (!text) return '';
  return text[locale] || text.en || text.ar || '';
}

export function getDirection(locale: Locale): 'rtl' | 'ltr' {
  return locale === 'ar' ? 'rtl' : 'ltr';
}
