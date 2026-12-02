'use client';

import { useRef, useState, type FormEvent } from 'react';
import { useMessages, useTranslations } from 'next-intl';
import { siteConfig } from '@/config/site';
import { Modal } from '@/components/ui/Modal';
import { buildCallbackMessage, buildWhatsAppUrl, isValidPhone, type MessageLabels } from '@/lib/whatsapp';
import { trackEvent } from '@/lib/analytics';
import { useDialogs } from './DialogContext';

function CallbackForm() {
  const t = useTranslations();
  const labels: MessageLabels = useMessages().message;
  const { close } = useDialogs();
  const [phone, setPhone] = useState('');
  const [time, setTime] = useState('');
  const phoneRef = useRef<HTMLInputElement>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!isValidPhone(phone)) {
      phoneRef.current?.setCustomValidity(t('callback.phoneError'));
      phoneRef.current?.reportValidity();
      return;
    }
    trackEvent({ name: 'generate_lead', params: { method: 'callback', service: 'callback' } });
    window.open(buildWhatsAppUrl(siteConfig.whatsappNumber, buildCallbackMessage(phone, time, labels)), '_blank', 'noopener');
    close();
  };

  return (
    <form onSubmit={submit}>
      <label htmlFor="callback-phone">{t('callback.phone')}</label>
      <input
        ref={phoneRef}
        id="callback-phone"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder="+374 …"
        required
        maxLength={30}
        pattern="[+0-9\(\) .\-]{7,30}"
        value={phone}
        onChange={(e) => {
          e.target.setCustomValidity('');
          setPhone(e.target.value);
        }}
      />
      <label htmlFor="callback-time">{t('callback.time')}</label>
      <input id="callback-time" type="text" maxLength={150} placeholder={t('callback.timePlaceholder')} value={time} onChange={(e) => setTime(e.target.value)} />
      <button className="button full" type="submit">
        {t('callback.submit')}
      </button>
      <p className="form-note">{t('callback.hint')}</p>
    </form>
  );
}

export function CallbackDialog({ open }: { open: boolean }) {
  const t = useTranslations();
  const { close } = useDialogs();
  return (
    <Modal open={open} onClose={close} className="contact-dialog" labelledBy="callback-title" closeLabel={t('dialogs.closeForm')}>
      <div className="dialog-inner">
        <h2 id="callback-title">{t('callback.title')}</h2>
        <p className="dialog-description">{t('callback.description')}</p>
        <CallbackForm />
      </div>
    </Modal>
  );
}
