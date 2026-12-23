import { getMessages } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import type { SiteMessages } from './types';

/** Все тексты страницы на нужном языке (только на сервере). */
export async function getContent(locale: Locale): Promise<SiteMessages> {
  return (await getMessages({ locale })) as unknown as SiteMessages;
}

/** Адрес страницы с языком: '' → /ru/, 'hotel' → /ru/hotel/ */
export const href = (locale: Locale, path = '') => `/${locale}/${path ? `${path}/` : ''}`;

/**
 * Настоящая ширина файлов *-1600.webp: не все они 1600 px.
 * Если в srcset написать 1600w у файла шириной 960, браузер считает его чётче, чем он есть,
 * и на телефонах с плотным экраном фото выходит мыльным. Новое фото — добавить сюда его ширину.
 */
const LARGE_WIDTH: Record<string, number> = {
  hero: 960,
  charity: 960,
  'charity-mono': 960,
  corridor: 1300,
  daycare: 1290,
  'room-comfort': 1122,
  'room-standard': 1086,
  'room-vip': 1121,
  education: 1536,
  events: 1536,
  extras: 1536,
  grooming: 1536,
  portrait: 1536,
  training: 1536,
};

/** Пути картинок: 800 px и большой файл (ширина — из LARGE_WIDTH, иначе 1600) */
export const img = (name: string) => ({
  src: `/assets/${name}-1600.webp`,
  srcSet: `/assets/${name}-800.webp 800w, /assets/${name}-1600.webp ${LARGE_WIDTH[name] ?? 1600}w`,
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
