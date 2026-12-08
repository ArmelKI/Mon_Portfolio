import { createContext, useContext, useMemo } from 'react';
import { localizeHref } from '../data/language-routes.js';
import { siteCopy } from '../data/profile';

const LanguageContext = createContext(null);

export function LanguageProvider({ children, language }) {
  const value = useMemo(() => ({
    language,
    t: siteCopy[language],
    siteHref: href => localizeHref(href, language),
  }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider.');
  return context;
}
