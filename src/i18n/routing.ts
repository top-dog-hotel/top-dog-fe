import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['hy', 'ru', 'en'],
  defaultLocale: 'ru',
  localePrefix: 'always',
});

export type Locale = (typeof routing.locales)[number];

/** Подписи языков в переключателе — всегда на своём языке */
export const localeLabels: Record<Locale, string> = {
  hy: 'Հայերեն',
  ru: 'Русский',
  en: 'English',
};

/** Коды для Open Graph */
export const ogLocales: Record<Locale, string> = { hy: 'hy_AM', ru: 'ru_RU', en: 'en_US' };
