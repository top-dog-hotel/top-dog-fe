import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { siteConfig } from '@/config/site';
import { getContent } from '@/content';
import { buildLocalBusinessJsonLd } from '@/lib/seo';
import { Analytics } from '@/components/analytics/Analytics';
import { JsonLd } from '@/components/seo/JsonLd';

type Props = { children: ReactNode; params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: '#0d0c0b',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

/** Общее для всех страниц языка. title/description/hreflang задаёт каждая страница сама. */
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/assets/topdog-official-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/assets/topdog-official-16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [{ url: '/assets/topdog-official-180.png', sizes: '180x180' }],
  },
  formatDetection: { telephone: false },
};

/** Шрифт заголовков грузим заранее — для армянского и для кириллицы/латиницы свой */
const PRELOAD: Record<string, string> = {
  hy: '/fonts/noto-serif-armenian-armenian-500-normal.woff2',
  ru: '/fonts/cormorant-garamond-cyrillic-500-normal.woff2',
  en: '/fonts/cormorant-garamond-latin-500-normal.woff2',
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const m = await getContent(locale);

  return (
    <html lang={locale} className="" suppressHydrationWarning>
      <head>
        {/* Класс js включает плавное появление блоков; без JS всё видно сразу */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <link rel="preload" href={PRELOAD[locale]} as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>
        {children}
        <JsonLd data={buildLocalBusinessJsonLd(locale, siteConfig.name, m.home.meta.description)} />
        <Analytics />
      </body>
    </html>
  );
}
