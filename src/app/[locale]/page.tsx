import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { routing, type Locale } from '@/i18n/routing';
import { getContent } from '@/content';
import { buildPageMetadata } from '@/lib/seo';
import { PageShell } from '@/components/PageShell';
import { Hero, Why, Directions, HotelBand, Steps, Faq } from '@/components/sections';
import { Reviews } from '@/components/Reviews';
import { GalleryStrip, ReviewsBand } from '@/components/HomeStrips';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const m = await getContent(locale);
  return buildPageMetadata(locale, '', m.home.meta);
}

export default async function HomePage({ params }: Props) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const m = await getContent(locale);
  const h = m.home;

  return (
    <PageShell locale={locale} m={m} path="" topic="general">
      <Hero hero={h.hero} image="hero" topic="general" />
      <Directions locale={locale} head={h.directions} c={m.common} services={m.services} />
      <Why why={h.why} />
      <HotelBand locale={locale} hotel={h.hotel} />
      <GalleryStrip locale={locale} g={m.gallery} more={h.galleryMore} />
      <Steps steps={h.steps} className="before-seam" />
      <ReviewsBand head={h.reviews} locale={locale} />
      <Reviews head={h.reviews} />
      <Faq faq={h.faq} className="seam-bottom" />
    </PageShell>
  );
}
