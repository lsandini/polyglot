import './storage';

import { useSyncExternalStore } from 'react';

import { isLanguage, type Language } from './languages';

const STORAGE_KEY = 'language';
const listeners = new Set<() => void>();
/** `null` means the user has not chosen a language; `undefined` means it is not loaded yet. */
let current: Language | null | undefined;

function load(): Language | null {
  // There is no storage while the web version renders on the server.
  if (typeof window === 'undefined') return null;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return isLanguage(stored) ? stored : null;
  } catch {
    return null;
  }
}

export function getLanguagePreference(): Language | null {
  if (current === undefined) current = load();
  return current;
}

export function setLanguagePreference(preference: Language) {
  current = preference;
  listeners.forEach((listener) => listener());
  try {
    localStorage.setItem(STORAGE_KEY, preference);
  } catch (error) {
    console.warn('Could not save the language preference', error);
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useLanguagePreference() {
  return useSyncExternalStore(subscribe, getLanguagePreference, () => null);
}
