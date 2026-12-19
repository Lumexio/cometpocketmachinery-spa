import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../i18n';

const AppContext = createContext();
export const WALLPAPERS = ['checker', 'teal', 'night'];

// Night follows the device's dark mode until someone picks a wallpaper in the Control Panel.
function initialWallpaper() {
  const saved = localStorage.getItem('cpm-wallpaper');
  if (WALLPAPERS.includes(saved)) return saved;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'night' : 'checker';
}

function initialLanguage() {
  const saved = localStorage.getItem('cpm-lang');
  if (translations[saved]) return saved;
  const browser = (navigator.language || 'en').slice(0, 2);
  return translations[browser] ? browser : 'en';
}

export function AppProvider({ children }) {
  const [wallpaper, setWallpaperState] = useState(initialWallpaper);
  const [language, setLanguageState] = useState(initialLanguage);

  useEffect(() => { document.documentElement.dataset.wallpaper = wallpaper; }, [wallpaper]);
  useEffect(() => { document.documentElement.lang = language; }, [language]);

  const setWallpaper = value => { localStorage.setItem('cpm-wallpaper', value); setWallpaperState(value); };
  const setLanguage = value => { localStorage.setItem('cpm-lang', value); setLanguageState(value); };
  const t = (key, values = {}) => {
    const text = (translations[language] || translations.en)[key] || translations.en[key] || key;
    return text.replace(/\{(\w+)\}/g, (_, name) => values[name] ?? '');
  };

  return (
    <AppContext.Provider value={{ wallpaper, setWallpaper, language, setLanguage, t }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
