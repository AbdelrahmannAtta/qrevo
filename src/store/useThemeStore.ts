'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ThemeMode = 'light' | 'dark';

interface ThemeState {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
}

function applyThemeToDom(mode: ThemeMode) {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.toggle('dark', mode === 'dark');
  document.documentElement.dataset.theme = mode;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      mode: 'light',
      setMode: (mode) => {
        applyThemeToDom(mode);
        set({ mode });
      },
      toggleMode: () => {
        const next: ThemeMode = get().mode === 'light' ? 'dark' : 'light';
        get().setMode(next);
      },
    }),
    {
      name: 'qrevo-theme-mode',
      onRehydrateStorage: () => (state) => {
        if (state) {
          applyThemeToDom(state.mode);
        }
      },
    }
  )
);
