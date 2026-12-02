'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { siteConfig } from '@/config/site';
import { useDialogs } from '@/components/dialogs/DialogContext';
import { ContactButton } from '@/components/ui/ContactButton';
import { LineBreaks } from '@/components/ui/LineBreaks';
import { PhoneLink } from '@/components/ui/PhoneLink';

export function Contact() {
  const t = useTranslations();
  const { openCallback } = useDialogs();
  return (
    <section className="contact-section" id="contact">
      <div className="wrap contact-layout">
        <div>
          <p className="eyebrow">{t('contact.eyebrow')}</p>
          <h2>
            {t('contact.headingLine1')} <br />
            <em>{t('contact.headingEm')}</em> <br />
            {t('contact.headingLine3')}
          </h2>
          <p>
            <LineBreaks lines={t.raw('contact.textLines') as string[]} />
          </p>
          <div className="contact-actions">
            <ContactButton className="button light">{t('common.whatsapp')}</ContactButton>
            <button type="button" className="button callback-button" onClick={openCallback}>
              {t('contact.callback')}
            </button>
          </div>
        </div>
        <div className="contact-info">
          <span className="contact-logo">
            <Image src="/assets/top-dog-official-logo.webp" width={1774} height={887} alt="Top Dog" loading="lazy" />
          </span>
          <p className="contact-federation">{t('common.federation')}</p>
          <p className="contact-address">
            {t('common.addressLine1')} <br />
            {t('common.addressLine2')}
          </p>
          {siteConfig.phones.map((p) => (
            <PhoneLink key={p.tel} phone={p} place="contact" className="contact-phone" />
          ))}
          {siteConfig.email ? (
            <a className="email-contact" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
