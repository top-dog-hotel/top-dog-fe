import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { routing, type Locale } from '@/i18n/routing';
import { getContent } from '@/content';
import { buildPageMetadata } from '@/lib/seo';
import { PageShell } from '@/components/PageShell';
import { Gallery } from '@/components/Gallery';
import type { LocaleParams } from '@/components/DirectionPage';

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const m = await getContent(locale);
  return buildPageMetadata(locale, 'gallery', m.gallery.meta);
}

export default async function GalleryPage({ params }: LocaleParams) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const m = await getContent(locale);
  return (
    <PageShell locale={locale} m={m} path="gallery" topic="general">
      <Gallery g={m.gallery} />
    </PageShell>
  );
}
