import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { routing, ogLocales, type Locale } from '@/i18n/routing';

export const localeUrl = (locale: Locale) => `${siteConfig.url}/${locale}/`;

/** canonical + hreflang для всех языков + x-default */
export function buildAlternates(locale: Locale): Metadata['alternates'] {
  const languages: Record<string, string> = Object.fromEntries(routing.locales.map((l) => [l, localeUrl(l)]));
  languages['x-default'] = localeUrl(routing.defaultLocale);
  return { canonical: localeUrl(locale), languages };
}

export function buildOpenGraph(locale: Locale, title: string, description: string, imageAlt: string): Metadata['openGraph'] {
  return {
    type: 'website',
    url: localeUrl(locale),
    siteName: siteConfig.name,
    title,
    description,
    locale: ogLocales[locale],
    alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => ogLocales[l]),
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: imageAlt }],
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
    image: `${siteConfig.url}${siteConfig.ogImage}`,
    logo: `${siteConfig.url}/assets/top-dog-official-logo.webp`,
    telephone: siteConfig.phones.map((p) => p.tel),
    ...(siteConfig.email ? { email: siteConfig.email } : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.locality,
      addressRegion: siteConfig.address.region,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    sameAs: siteConfig.social.filter((s) => s.id !== 'whatsapp').map((s) => s.href),
    availableLanguage: ['hy', 'ru', 'en'],
  };
}
