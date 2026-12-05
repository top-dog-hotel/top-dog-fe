import { getMessages } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import type { SiteMessages } from './types';

/** Все тексты страницы на нужном языке (только на сервере). */
export async function getContent(locale: Locale): Promise<SiteMessages> {
  return (await getMessages({ locale })) as unknown as SiteMessages;
}

/** Адрес страницы с языком: '' → /ru/, 'hotel' → /ru/hotel/ */
export const href = (locale: Locale, path = '') => `/${locale}/${path ? `${path}/` : ''}`;

/** Пути картинок: 800 и 1600 px */
export const img = (name: string) => ({
  src: `/assets/${name}-1600.webp`,
  srcSet: `/assets/${name}-800.webp 800w, /assets/${name}-1600.webp 1600w`,
});

/** Какая картинка у какой услуги */
export const SERVICE_IMAGE: Record<string, string> = {
  training: 'training',
  hotel: 'hotel-dog',
  daycare: 'daycare',
  grooming: 'grooming',
  education: 'education',
  events: 'events',
  extras: 'extras',
  charity: 'charity-mono',
};
