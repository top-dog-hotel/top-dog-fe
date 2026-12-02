import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { ContactButton } from '@/components/ui/ContactButton';
import { MobileMenu } from './MobileMenu';

export function Header() {
  const t = useTranslations();
  const locale = useLocale();
  return (
    <header className="header">
      <div className="brand-lockup">
        <a className="brand" href={`/${locale}/`} aria-label={t('common.homeAria')}>
          <Image src="/assets/top-dog-official-logo.webp" width={1774} height={887} alt="Top Dog" priority />
        </a>
        <span className="federation-name">{t('common.federation')}</span>
      </div>
      <nav className="desktop-nav" aria-label={t('common.mainNavAria')}>
        <a href="#directions">{t('nav.directions')}</a>
        <a href="#hotel">{t('nav.hotel')}</a>
        <a href="#approach">{t('nav.approach')}</a>
        <a href="#contact">{t('nav.contact')}</a>
      </nav>
      <ContactButton className="button small header-cta">{t('common.contactCta')}</ContactButton>
      <MobileMenu />
    </header>
  );
}
