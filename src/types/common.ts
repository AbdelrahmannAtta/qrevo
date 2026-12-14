export type Locale = 'ar' | 'en';

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface ApiError {
  code: string;
  message: LocalizedText;
  details?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
}

export function getLocalizedText(
  text: LocalizedText | undefined | null,
  locale: Locale
): string {
  if (!text) return '';
  return text[locale] || text.en || text.ar || '';
}
