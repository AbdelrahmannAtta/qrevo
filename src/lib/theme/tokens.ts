import type { RestaurantTheme } from '@/types';
import type { ThemeMode } from '@/store/useThemeStore';

export const DEFAULT_THEME: RestaurantTheme = {
  primary: '#C2512D',
  primaryHover: '#A64020',
  primarySoft: '#FDF1EC',
  onPrimary: '#FFFFFF',
  secondary: '#2D6A4F',
  accent: '#D97706',
  background: '#FAF8F5',
  surface: '#FFFFFF',
  surfaceSoft: '#F3EFE9',
  text: '#1B1612',
  textMuted: '#6C5F54',
  textSubtle: '#9A8D80',
  border: '#E8E0D4',
  borderStrong: '#D6C9B8',
  success: '#15803D',
  successSoft: '#ECFDF5',
  warning: '#D97706',
  warningSoft: '#FFFBEB',
  error: '#DC2626',
  errorSoft: '#FEF2F2',
};

export function themeToCssVariables(
  theme: RestaurantTheme,
  mode: ThemeMode = 'light'
): Record<string, string> {
  if (mode === 'dark') {
    return {
      '--brand-primary': theme.primary,
      '--brand-primary-hover': theme.primaryHover,
      '--brand-primary-soft': 'rgba(194, 81, 45, 0.18)',
      '--brand-on-primary': theme.onPrimary,
      '--brand-secondary': theme.secondary,
      '--brand-accent': theme.accent,
      '--brand-bg': '#11100E',
      '--brand-surface': '#1A1815',
      '--brand-surface-soft': '#25221E',
      '--brand-text': '#F5F2ED',
      '--brand-text-muted': '#B8AFA4',
      '--brand-text-subtle': '#857D73',
      '--brand-border': '#2E2A24',
      '--brand-border-strong': '#423C34',
      '--brand-success': '#22C55E',
      '--brand-success-soft': 'rgba(34, 197, 94, 0.15)',
      '--brand-warning': '#F59E0B',
      '--brand-warning-soft': 'rgba(245, 158, 11, 0.15)',
      '--brand-error': '#EF4444',
      '--brand-error-soft': 'rgba(239, 68, 68, 0.15)',
    };
  }

  return {
    '--brand-primary': theme.primary,
    '--brand-primary-hover': theme.primaryHover,
    '--brand-primary-soft': theme.primarySoft,
    '--brand-on-primary': theme.onPrimary,
    '--brand-secondary': theme.secondary,
    '--brand-accent': theme.accent,
    '--brand-bg': theme.background,
    '--brand-surface': theme.surface,
    '--brand-surface-soft': theme.surfaceSoft,
    '--brand-text': theme.text,
    '--brand-text-muted': theme.textMuted,
    '--brand-text-subtle': theme.textSubtle,
    '--brand-border': theme.border,
    '--brand-border-strong': theme.borderStrong,
    '--brand-success': theme.success,
    '--brand-success-soft': theme.successSoft,
    '--brand-warning': theme.warning,
    '--brand-warning-soft': theme.warningSoft,
    '--brand-error': theme.error,
    '--brand-error-soft': theme.errorSoft,
  };
}
