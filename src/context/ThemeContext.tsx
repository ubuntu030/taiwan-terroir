import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';

export type ThemeId = 'washi' | 'archival' | 'nocturne';

export const THEME_STORAGE_KEY = 'taiwan-terroir-theme';

export interface ThemeOptionMeta {
  id: ThemeId;
  label: string;
  shortLabel: string;
  description: string;
  swatchCanvas: string;
  swatchSurface: string;
  swatchAccent: string;
}

export const THEME_OPTIONS: ThemeOptionMeta[] = [
  {
    id: 'washi',
    label: '和紙日間',
    shortLabel: '和紙',
    description: '溫潤和紙底與松墨綠、陶土紅，適合日常瀏覽',
    swatchCanvas: '#EFEAE0',
    swatchSurface: '#FCF9F3',
    swatchAccent: '#234E3F',
  },
  {
    id: 'archival',
    label: '古圖茶褐',
    shortLabel: '古圖',
    description: '做舊羊皮紙與檔案茶褐色調，營造歷史輿圖沉浸感',
    swatchCanvas: '#E6DBC7',
    swatchSurface: '#F4ECE0',
    swatchAccent: '#7A5328',
  },
  {
    id: 'nocturne',
    label: '夜讀墨青',
    shortLabel: '夜讀',
    description: '深松墨夜幕與柔光象牙字，減輕夜間閱讀眩光',
    swatchCanvas: '#0F1613',
    swatchSurface: '#17221D',
    swatchAccent: '#6EB096',
  },
];

export const DEFAULT_THEME: ThemeId = 'archival';

const VALID_THEMES = new Set<ThemeId>(['washi', 'archival', 'nocturne']);

function isThemeId(value: string | null | undefined): value is ThemeId {
  return Boolean(value && VALID_THEMES.has(value as ThemeId));
}

function getStoredTheme(): ThemeId | null {
  if (typeof window === 'undefined') return null;
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isThemeId(saved) ? saved : null;
  } catch {
    return null;
  }
}

function resolveInitialTheme(): ThemeId {
  if (typeof document !== 'undefined') {
    const domTheme = document.documentElement.dataset.theme;
    if (isThemeId(domTheme)) return domTheme;
  }
  return getStoredTheme() ?? DEFAULT_THEME;
}

interface ThemeContextValue {
  theme: ThemeId;
  setTheme: (nextTheme: ThemeId) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>(resolveInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.style.colorScheme = theme === 'nocturne' ? 'dark' : 'light';
  }, [theme]);

  const setTheme = useCallback((nextTheme: ThemeId) => {
    setThemeState(nextTheme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage failures (e.g., private browsing)
    }
  }, []);

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
