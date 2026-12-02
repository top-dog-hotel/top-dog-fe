'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { primaryPhone } from '@/config/site';
import { PhoneLink } from '@/components/ui/PhoneLink';

export function MobileMenu() {
  const t = useTranslations();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        className="menu-toggle"
        aria-label={open ? t('common.menuClose') : t('common.menuOpen')}
        aria-controls="mobile-nav"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
      </button>
      <nav id="mobile-nav" className="mobile-nav" aria-label={t('common.mobileNavAria')} hidden={!open} onClick={(e) => (e.target as HTMLElement).closest('a') && close()}>
        <a href="#directions">{t('nav.allDirections')}</a>
        <a href="#hotel">{t('nav.hotel')}</a>
        <a href="#approach">{t('nav.approach')}</a>
        <a href="#contact">{t('nav.contact')}</a>
        <PhoneLink phone={primaryPhone} place="mobile_menu" />
      </nav>
    </>
  );
}
