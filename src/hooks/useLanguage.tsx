import { useCallback, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export type Language = 'en' | 'vi';

export interface UseLanguageReturn {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string, options?: object) => string;
}

export function useLanguage(): UseLanguageReturn {
  const { t, i18n } = useTranslation();

  const language = (i18n.language?.substring(0, 2) || 'en') as Language;
  const normalizedLanguage: Language = language === 'vi' ? 'vi' : 'en';

  const setLanguage = useCallback((lang: Language) => {
    i18n.changeLanguage(lang);
    localStorage.setItem('language', lang);
    document.documentElement.lang = lang;
  }, [i18n]);

  const toggleLanguage = useCallback(() => {
    const newLang: Language = normalizedLanguage === 'en' ? 'vi' : 'en';
    setLanguage(newLang);
  }, [normalizedLanguage, setLanguage]);

  // Update HTML lang attribute on mount and language change
  useEffect(() => {
    document.documentElement.lang = normalizedLanguage;
  }, [normalizedLanguage]);

  return {
    language: normalizedLanguage,
    setLanguage,
    toggleLanguage,
    t: t as (key: string, options?: object) => string,
  };
}
