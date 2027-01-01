import 'intl-pluralrules'; // i18next needs Intl.PluralRules, which Hermes may not provide.

import { getLocales, useLocales } from 'expo-localization';
import i18n from 'i18next';
import { useEffect } from 'react';
import { initReactI18next } from 'react-i18next';
import { Platform } from 'react-native';

import { FALLBACK_LANGUAGE, resolveLanguage, type Language } from './languages';
import en from './locales/en.json';
import fi from './locales/fi.json';
import fr from './locales/fr.json';
import it from './locales/it.json';
import ja from './locales/ja.json';
import { getLanguagePreference, useLanguagePreference } from './preference';

// `satisfies` makes a key missing from any translation a type error.
const resources = {
  en: { translation: en },
  it: { translation: it },
  fr: { translation: fr },
  ja: { translation: ja },
  fi: { translation: fi },
} satisfies Record<Language, { translation: typeof en }>;

i18n.use(initReactI18next).init({
  resources,
  // The web page is pre-rendered in the fallback language, so the first client render must match it.
  lng:
    Platform.OS === 'web'
      ? FALLBACK_LANGUAGE
      : resolveLanguage(getLanguagePreference(), getLocales()),
  fallbackLng: FALLBACK_LANGUAGE,
  initAsync: false,
  interpolation: { escapeValue: false },
  react: { useSuspense: false },
});

/** Keeps i18next in step with the user's choice and the device language. Call once, in the root layout. */
export function useLanguageSync() {
  const preference = useLanguagePreference();
  const language = resolveLanguage(preference, useLocales());

  useEffect(() => {
    if (i18n.language !== language) i18n.changeLanguage(language);
    if (Platform.OS === 'web') document.documentElement.lang = language;
  }, [language]);
}

export default i18n;
