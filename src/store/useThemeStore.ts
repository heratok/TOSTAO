import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Theme = 'light' | 'dark';

interface ThemeState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: 'dark',
      
      setTheme: (theme: Theme) => {
        set({ theme });
        if (typeof window !== 'undefined') {
          const html = document.documentElement;
          html.classList.remove('light', 'dark');
          html.classList.add(theme);
          html.style.colorScheme = theme;
        }
      },
      
      toggleTheme: () => {
        set((state) => {
          const newTheme = state.theme === 'dark' ? 'light' : 'dark';
          if (typeof window !== 'undefined') {
            const html = document.documentElement;
            html.classList.remove('light', 'dark');
            html.classList.add(newTheme);
            html.style.colorScheme = newTheme;
          }
          return { theme: newTheme };
        });
      },
    }),
    {
      name: 'tostao-theme-storage',
    }
  )
);
