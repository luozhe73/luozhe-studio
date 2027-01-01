import { windowCities, type WindowCity } from '../content/window-scenes.ts';

export type Locale = 'en' | 'zh';

const localeStorageKey = 'felix-studio-v1';

export function local(locale: Locale, english: string, chinese: string) {
  return locale === 'zh' ? chinese : english;
}

export function loadSavedLocale(): Locale {
  try {
    const stored = JSON.parse(window.localStorage.getItem(localeStorageKey) ?? '{}') as {
      locale?: unknown;
    };
    return stored.locale === 'en' ? 'en' : 'zh';
  } catch {
    return 'zh';
  }
}

export function saveLocalePreference(locale: Locale) {
  try {
    const stored = JSON.parse(window.localStorage.getItem(localeStorageKey) ?? '{}') as Record<
      string,
      unknown
    >;
    window.localStorage.setItem(localeStorageKey, JSON.stringify({ ...stored, locale }));
  } catch {
    return;
  }
}

export const cityName = (locale: Locale, city: WindowCity) =>
  local(locale, windowCities[city].english, city);
