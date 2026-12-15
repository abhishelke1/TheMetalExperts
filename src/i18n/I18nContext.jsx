import { createContext, useContext, useEffect, useMemo } from 'react';
import { DEFAULT_LANGUAGE, LANGUAGE_LABELS, SUPPORTED_LANGUAGES } from '../config/site';
import { UI_TRANSLATIONS } from './ui';

const LANG_STORAGE_KEY = 'tme_preferred_lang';
const I18nContext = createContext(null);

export function getSavedLanguage() {
  if (typeof window === 'undefined') return DEFAULT_LANGUAGE;
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved && SUPPORTED_LANGUAGES.includes(saved)) return saved;
  } catch {
    // Ignore storage access restrictions
  }
  return DEFAULT_LANGUAGE;
}

export function savePreferredLanguage(lang) {
  if (typeof window === 'undefined' || !SUPPORTED_LANGUAGES.includes(lang)) return;
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage access restrictions
  }
}

export function I18nProvider({ lang, children }) {
  const activeLang = SUPPORTED_LANGUAGES.includes(lang) ? lang : DEFAULT_LANGUAGE;

  useEffect(() => {
    savePreferredLanguage(activeLang);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = LANGUAGE_LABELS[activeLang].htmlLang;
    }
  }, [activeLang]);

  const value = useMemo(
    () => ({
      lang: activeLang,
      ui: UI_TRANSLATIONS[activeLang] || UI_TRANSLATIONS.en,
      meta: LANGUAGE_LABELS[activeLang],
    }),
    [activeLang]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    return {
      lang: DEFAULT_LANGUAGE,
      ui: UI_TRANSLATIONS.en,
      meta: LANGUAGE_LABELS.en,
    };
  }
  return ctx;
}
