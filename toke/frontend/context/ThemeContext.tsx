'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '@/lib/api';

interface Settings {
  id: string;
  fontFamily: string;
  fontSize: number;
  themeColor: string;
  backgroundColor: string;
  buttonColor: string;
  logo?: string;
  logoShape: string;
  logoPosition: string;
  upiId?: string;
  paymentQR?: string;
}

interface ThemeContextType {
  settings: Settings | null;
  loading: boolean;
  refreshSettings: () => Promise<void>;
}

const defaultSettings: Settings = {
  id: 'singleton',
  fontFamily: 'Arial',
  fontSize: 16,
  themeColor: '#007bff',
  backgroundColor: '#ffffff',
  buttonColor: '#007bff',
  logoShape: 'square',
  logoPosition: 'left',
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshSettings = async () => {
    try {
      const response = await api.get('/api/settings');
      setSettings(response.data);
      applyTheme(response.data);
    } catch (error) {
      console.error('Failed to load settings:', error);
      setSettings(defaultSettings);
      applyTheme(defaultSettings);
    } finally {
      setLoading(false);
    }
  };

  const applyTheme = (themeSettings: Settings) => {
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      root.style.setProperty('--theme-color', themeSettings.themeColor);
      root.style.setProperty('--background-color', themeSettings.backgroundColor);
      root.style.setProperty('--button-color', themeSettings.buttonColor);
      root.style.setProperty('--font-family', themeSettings.fontFamily);
      root.style.setProperty('--font-size', `${themeSettings.fontSize}px`);
    }
  };

  useEffect(() => {
    refreshSettings();
  }, []);

  return (
    <ThemeContext.Provider value={{ settings, loading, refreshSettings }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

