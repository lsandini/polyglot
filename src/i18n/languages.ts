import type { Locale } from 'expo-localization';

/** Supported languages, each named in its own language. Keep in sync with `supportedLocales` in app.json. */
export const LANGUAGES = {
  en: 'English',
  it: 'Italiano',
  fr: 'Français',
  ja: '日本語',
  fi: 'Suomi',
} as const;

export type Language = keyof typeof LANGUAGES;

/** How each language says hello, and the color that represents it. White text is readable on every color. */
export const GREETINGS: Record<Language, { text: string; color: string }> = {
  en: { text: 'Hello', color: '#4457D6' },
  it: { text: 'Ciao', color: '#15805A' },
  fr: { text: 'Bonjour', color: '#C2385A' },
  ja: { text: 'こんにちは', color: '#B45309' },
  fi: { text: 'Hei', color: '#0E7490' },
};

export const FALLBACK_LANGUAGE: Language = 'en';

export function isLanguage(value: string | null | undefined): value is Language {
  return value != null && Object.hasOwn(LANGUAGES, value);
}

/** The user's choice wins; until they make one, use the first device language we support, or else the fallback. */
export function resolveLanguage(preference: Language | null, locales: Locale[]): Language {
  if (preference) return preference;
  return locales.map((locale) => locale.languageCode).find(isLanguage) ?? FALLBACK_LANGUAGE;
}
