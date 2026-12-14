'use client';

import * as React from 'react';
import type { RestaurantTheme } from '@/types';
import { DEFAULT_THEME, themeToCssVariables } from '@/lib/theme/tokens';
import { useThemeStore } from '@/store/useThemeStore';

export function RestaurantThemeProvider({
  theme,
  children,
}: {
  theme?: RestaurantTheme;
  children: React.ReactNode;
}) {
  const mode = useThemeStore((s) => s.mode);

  const vars = React.useMemo(
    () => themeToCssVariables(theme || DEFAULT_THEME, mode),
    [theme, mode]
  );

  return (
    <div
      style={vars as React.CSSProperties}
      className="min-h-dvh flex flex-col bg-[var(--brand-bg)] text-[var(--brand-text)] transition-colors duration-200"
    >
      {children}
    </div>
  );
}
