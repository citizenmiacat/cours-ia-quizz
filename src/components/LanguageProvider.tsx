'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Language } from '@/types/questionnaire';

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: 'fr',
  setLanguage: () => {},
});

const STORAGE_KEY = 'milieme_language';
const VALID_LANGS: Language[] = ['fr', 'en', 'es', 'it'];

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('fr');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang') as Language | null;
    const saved = window.localStorage.getItem(STORAGE_KEY) as Language | null;

    if (urlLang && VALID_LANGS.includes(urlLang)) {
      setLanguageState(urlLang);
      document.documentElement.lang = urlLang;
    } else if (saved && VALID_LANGS.includes(saved)) {
      setLanguageState(saved);
      document.documentElement.lang = saved;
    } else {
      document.documentElement.lang = 'fr';
    }
  }, []);

  const setLanguage = (next: Language) => {
    setLanguageState(next);
    document.documentElement.lang = next;
    window.localStorage.setItem(STORAGE_KEY, next);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
