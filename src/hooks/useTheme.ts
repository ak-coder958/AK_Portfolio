import { useCallback, useEffect, useState } from 'react';
import type { ThemeMode } from '../data/portfolioData';
import { resolveInitialTheme } from '../utils/portfolioLogic';

function readInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr === 'light' || attr === 'dark') return attr;
  try {
    const stored = localStorage.getItem('theme');
    const prefersDark =
      window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? true;
    return resolveInitialTheme(stored, prefersDark);
  } catch {
    return 'dark';
  }
}

function applyThemeToDom(theme: ThemeMode) {
  const root = document.documentElement;
  root.setAttribute('data-theme', theme);
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
}

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(() => readInitialTheme());

  useEffect(() => {
    applyThemeToDom(theme);
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    const media = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (!media) return;
    const handleChange = () => {
      try {
        const stored = localStorage.getItem('theme');
        if (!stored) {
          setTheme(media.matches ? 'dark' : 'light');
        }
      } catch {
        // Ignore
      }
    };
    media.addEventListener?.('change', handleChange);
    return () => media.removeEventListener?.('change', handleChange);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return { theme, setTheme, toggleTheme };
}
