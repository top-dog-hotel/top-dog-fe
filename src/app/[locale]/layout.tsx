import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { siteConfig } from '@/config/site';
import { buildAlternates, buildOpenGraph, buildLocalBusinessJsonLd } from '@/lib/seo';
import { Analytics } from '@/components/analytics/Analytics';
import { JsonLd } from '@/components/seo/JsonLd';

type Props = { children: ReactNode; params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: '#050505',
  width: 'device-width',
  initialScale: 1,
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: 'meta' });
  const title = t('title');
  const description = t('description');
  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description,
    applicationName: siteConfig.name,
    alternates: buildAlternates(locale),
    openGraph: buildOpenGraph(locale, title, description, t('ogAlt')),
    twitter: { card: 'summary_large_image', title, description, images: [siteConfig.ogImage] },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
    icons: {
      icon: [
        { url: '/favicon.ico' },
        { url: '/assets/topdog-official-32.png', sizes: '32x32', type: 'image/png' },
        { url: '/assets/topdog-official-16.png', sizes: '16x16', type: 'image/png' },
      ],
      apple: [{ url: '/assets/topdog-official-180.png', sizes: '180x180' }],
    },
    formatDetection: { telephone: false },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'meta' });

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
        <JsonLd data={buildLocalBusinessJsonLd(locale, siteConfig.name, t('description'))} />
        <Analytics />
      </body>
    </html>
  );
}
