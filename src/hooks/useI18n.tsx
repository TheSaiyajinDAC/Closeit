import { useState, useEffect, ReactNode } from 'react';
import { I18nContext, Language, translations } from '@/lib/i18n';

const LANGUAGE_STORAGE_KEY = 'primum_tempus_language';

function getInitialLanguage(): Language {
  // Check localStorage
  const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
  if (stored && ['en', 'es', 'de', 'fr', 'pt'].includes(stored)) {
    return stored as Language;
  }
  
  // Check browser language
  const browserLang = navigator.language.split('-')[0];
  if (['en', 'es', 'de', 'fr', 'pt'].includes(browserLang)) {
    return browserLang as Language;
  }
  
  return 'en';
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || translations.en[key] || key;
  };

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </I18nContext.Provider>
  );
}
