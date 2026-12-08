import { createContext, useCallback, useContext, useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { siteCopy } from '../data/profile';

const LanguageContext = createContext(null);
const defaultLanguage = () => 'fr';
const subscribeToLanguage = (update) => {
  window.addEventListener('languagechange', update);
  window.addEventListener('storage', update);
  return () => {
    window.removeEventListener('languagechange', update);
    window.removeEventListener('storage', update);
  };
};

const getInitialLanguage = () => {
  try {
    const stored = window.localStorage.getItem('portfolio_lang');
    if (stored === 'fr' || stored === 'en') return stored;
  } catch {
    // The browser language is usable even when storage is disabled.
  }
  return window.navigator.language?.toLowerCase().startsWith('fr') ? 'fr' : 'en';
};

export function LanguageProvider({ children }) {
  const preference = useSyncExternalStore(subscribeToLanguage, getInitialLanguage, defaultLanguage);
  const [selected, setSelected] = useState(null);
  const language = selected ?? preference;

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((value) => {
    setSelected(value);
    try {
      window.localStorage.setItem('portfolio_lang', value);
    } catch {
      // The preference still applies to this page.
    }
  }, []);

  const value = useMemo(() => ({ language, setLanguage, t: siteCopy[language] }), [language, setLanguage]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider.');
  return context;
}
