import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../i18n';

const AppContext = createContext();
function initialLanguage() {
  const saved = localStorage.getItem('cpm-lang');
  if (translations[saved]) return saved;
  const browser = (navigator.language || 'en').slice(0, 2);
  return translations[browser] ? browser : 'en';
}

export function AppProvider({ children }) {
  const [language, setLanguageState] = useState(initialLanguage);

  useEffect(() => { document.documentElement.lang = language; }, [language]);

  const setLanguage = value => { localStorage.setItem('cpm-lang', value); setLanguageState(value); };
  const t = (key, values = {}) => {
    const text = (translations[language] || translations.en)[key] || translations.en[key] || key;
    return text.replace(/\{(\w+)\}/g, (_, name) => values[name] ?? '');
  };

  return (
    <AppContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
