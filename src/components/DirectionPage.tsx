import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { routing, type Locale } from '@/i18n/routing';
import { getContent, SERVICE_IMAGE } from '@/content';
import type { DirectionId, SiteMessages } from '@/content/types';
import { buildPageMetadata, buildServiceJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageShell } from './PageShell';
import { Hero, Steps, Faq, CtaBand, Related } from './sections';
import { PriceList, Rooms, AllRooms, Plans, SplitList } from './blocks';

export type LocaleParams = { params: Promise<{ locale: string }> };

/** title, description, hreflang и картинка для соцсетей страницы направления */
export function directionMetadata(id: DirectionId) {
  return async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
    const { locale } = await params;
    if (!hasLocale(routing.locales, locale)) return {};
    const m = await getContent(locale);
    return buildPageMetadata(locale, id, m.pages[id].meta);
  };
}

/** Блоки между первым экраном и «Как проходит» — свои у каждого направления */
function Body({ id, m }: { id: DirectionId; m: SiteMessages }): ReactNode {
  switch (id) {
    case 'training':
      return <PriceList list={m.pages.training.list} />;
    case 'grooming':
      return <PriceList list={m.pages.grooming.list} />;
    case 'hotel':
      return (
        <>
          <Rooms rooms={m.pages.hotel.rooms} />
          <AllRooms all={m.pages.hotel.all} />
        </>
      );
    case 'daycare':
      return (
        <>
          <Plans plans={m.pages.daycare.plans} />
          <SplitList block={m.pages.daycare.day} />
        </>
      );
  }
}

/** Страница направления: первый экран → цены/номера → как проходит → вопросы → призыв → другие направления */
export function directionPage(id: DirectionId) {
  return async function Page({ params }: LocaleParams) {
    const locale = (await params).locale as Locale;
    setRequestLocale(locale);
    const m = await getContent(locale);
    const p = m.pages[id];
    // У гостиницы «Как проходит» — на светлом фоне, т.к. перед ним тёмный блок «Во всех номерах»
    const stepsClass = id === 'hotel' ? 'light ivory' : '';

    return (
      <PageShell locale={locale} m={m} path={id} topic={id}>
        <Hero hero={p.hero} image={SERVICE_IMAGE[id]} topic={id} page />
        <Body id={id} m={m} />
        {p.steps ? <Steps steps={p.steps} className={stepsClass} /> : null}
        {p.faq ? <Faq faq={p.faq} /> : null}
        <CtaBand c={m.common} topic={id} />
        <Related locale={locale} current={id} c={m.common} services={m.services} />
        <JsonLd data={buildServiceJsonLd(locale, id, m.services[id].name, p.meta.description)} />
      </PageShell>
    );
  };
}
