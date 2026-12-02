import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';

export function Footer() {
  const t = useTranslations();
  const locale = useLocale();
  return (
    <footer className="wrap footer">
      <a className="footer-brand" href={`/${locale}/`} aria-label={t('common.homeAria')}>
        <Image src="/assets/top-dog-official-logo.webp" width={1774} height={887} alt="Top Dog" loading="lazy" />
      </a>
      <span>{t('common.tagline')}</span>
      <a href="#directions">{t('nav.allDirections')}</a>
    </footer>
  );
}
