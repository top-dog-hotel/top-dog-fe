import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { routing, ogLocales, type Locale } from '@/i18n/routing';
import type { Meta } from '@/content/types';

/** Полный адрес страницы: ('ru', 'hotel') → https://top-dog.am/ru/hotel/ */
export const pageUrl = (locale: Locale, path = '') => `${siteConfig.url}/${locale}/${path ? `${path}/` : ''}`;
export const localeUrl = (locale: Locale) => pageUrl(locale);

/** Картинка для соцсетей — своя на каждом языке */
export const ogImage = (locale: Locale) => `/assets/og-${locale}.jpg`;

/** canonical + hreflang для всех языков + x-default */
export function buildAlternates(locale: Locale, path = ''): Metadata['alternates'] {
  const languages: Record<string, string> = Object.fromEntries(routing.locales.map((l) => [l, pageUrl(l, path)]));
  languages['x-default'] = pageUrl(routing.defaultLocale, path);
  return { canonical: pageUrl(locale, path), languages };
}

/** Метаданные страницы: title, description, hreflang, Open Graph, Twitter */
export function buildPageMetadata(locale: Locale, path: string, meta: Meta): Metadata {
  const { title, description, ogAlt } = meta;
  const image = { url: ogImage(locale), width: 1200, height: 630, alt: ogAlt };
  return {
    title,
    description,
    alternates: buildAlternates(locale, path),
    openGraph: {
      type: 'website',
      url: pageUrl(locale, path),
      siteName: siteConfig.name,
      title,
      description,
      locale: ogLocales[locale],
      alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => ogLocales[l]),
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  };
}

/** Schema.org для карточки компании в Google */
export function buildLocalBusinessJsonLd(locale: Locale, name: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${siteConfig.url}/#business`,
    name,
    description,
    url: localeUrl(locale),
    image: [`${siteConfig.url}${ogImage(locale)}`, `${siteConfig.url}/assets/room-vip-1600.webp`, `${siteConfig.url}/assets/daycare-1600.webp`],
    logo: `${siteConfig.url}/assets/top-dog-official-logo.webp`,
    telephone: siteConfig.phones.map((p) => p.tel),
    ...(siteConfig.email ? { email: siteConfig.email } : {}),
    address: {
      '@type': 'PostalAddress',
      addressLocality: siteConfig.address.locality,
      addressCountry: siteConfig.address.country,
    },
    areaServed: { '@type': 'City', name: 'Yerevan' },
    hasMap: siteConfig.mapUrl,
    priceRange: '8 000–1 000 000 AMD',
    sameAs: siteConfig.social.filter((s) => s.id !== 'whatsapp').map((s) => s.href),
    availableLanguage: ['hy', 'ru', 'en'],
  };
}

/** Schema.org для услуги на странице направления */
export function buildServiceJsonLd(locale: Locale, path: string, name: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: pageUrl(locale, path),
    areaServed: 'Yerevan',
    provider: { '@id': `${siteConfig.url}/#business` },
  };
}
