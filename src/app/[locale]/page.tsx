import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { DialogProvider } from '@/components/dialogs/DialogContext';
import { DialogHost } from '@/components/dialogs/DialogHost';
import { TopBar } from '@/components/layout/TopBar';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileContactBar } from '@/components/layout/MobileContactBar';
import { Hero } from '@/components/sections/Hero';
import { Services } from '@/components/sections/Services';
import { Hotel } from '@/components/sections/Hotel';
import { Approach } from '@/components/sections/Approach';
import { Faq } from '@/components/sections/Faq';
import { Contact } from '@/components/sections/Contact';

export default function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('common');

  return (
    <DialogProvider>
      <a className="skip-link" href="#main">
        {t('skip')}
      </a>
      <TopBar />
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <Hotel />
        <Approach />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileContactBar />
      <DialogHost />
    </DialogProvider>
  );
}
