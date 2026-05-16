import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { setThemeColors, getThemeMode } from './colors';
import { getSettings, updateSettings } from '../services/storage';

type ThemeMode = 'dark' | 'light';

type ThemeContextType = {
  mode: ThemeMode;
  toggleMode: () => void;
};

const ThemeContext = createContext<ThemeContextType>({
  mode: 'dark',
  toggleMode: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>('dark');

  useEffect(() => {
    getSettings().then((s) => {
      const m = s.themeMode ?? 'dark';
      setMode(m);
      setThemeColors(m);
    });
  }, []);

  const toggleMode = useCallback(() => {
    setMode((prev) => {
      const next: ThemeMode = prev === 'dark' ? 'light' : 'dark';
      setThemeColors(next);
      updateSettings({ themeMode: next });
      return next;
    });
  }, []);

  return (
    <ThemeContext.Provider value={{ mode, toggleMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
