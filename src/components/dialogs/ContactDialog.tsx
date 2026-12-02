'use client';

import { useState, type FormEvent } from 'react';
import { useMessages, useTranslations } from 'next-intl';
import { siteConfig, primaryPhone } from '@/config/site';
import { SERVICE_IDS, isServiceId } from '@/data/services';
import { ROOM_ORDER_ASC, rooms, type RoomId } from '@/data/rooms';
import { Modal } from '@/components/ui/Modal';
import { PhoneLink } from '@/components/ui/PhoneLink';
import { buildContactMessage, buildWhatsAppUrl, todayIso, type MessageLabels } from '@/lib/whatsapp';
import { trackEvent } from '@/lib/analytics';
import { useDialogs, type ContactTopic } from './DialogContext';

function ContactForm({ initialTopic }: { initialTopic: ContactTopic }) {
  const t = useTranslations();
  const labels: MessageLabels = useMessages().message;
  const { activeRoom, roomChosen, close } = useDialogs();
  const [topic, setTopic] = useState<ContactTopic>(initialTopic);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [room, setRoom] = useState<RoomId | 'any'>(initialTopic === 'hotel' && roomChosen ? activeRoom : 'any');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const isHotel = topic === 'hotel';
  const today = todayIso();

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (isHotel && from && to && to < from) {
      setError(t('contactForm.dateError'));
      return;
    }
    const text = buildContactMessage(
      {
        serviceName: isServiceId(topic) ? t(`services.items.${topic}.name`) : undefined,
        stay: isHotel ? { from, to, roomLabel: room === 'any' ? t('contactForm.roomAny') : rooms[room].name } : undefined,
        note,
      },
      labels,
    );
    trackEvent({ name: 'generate_lead', params: { method: 'whatsapp_form', service: topic } });
    window.open(buildWhatsAppUrl(siteConfig.whatsappNumber, text), '_blank', 'noopener');
    close();
  };

  return (
    <form onSubmit={submit} noValidate={false}>
      <label htmlFor="service-select">{t('contactForm.service')}</label>
      <select id="service-select" value={topic} onChange={(e) => { setTopic(e.target.value as ContactTopic); setError(''); }}>
        <option value="general">{t('contactForm.general')}</option>
        {SERVICE_IDS.map((id) => (
          <option key={id} value={id}>
            {t(`services.items.${id}.name`)}
          </option>
        ))}
      </select>

      {isHotel ? (
        <div>
          <div className="date-grid">
            <div>
              <label htmlFor="date-from">{t('contactForm.dateFrom')}</label>
              <input type="date" id="date-from" min={today} value={from} onChange={(e) => { setFrom(e.target.value); setError(''); }} />
            </div>
            <div>
              <label htmlFor="date-to">{t('contactForm.dateTo')}</label>
              <input type="date" id="date-to" min={from || today} value={to} onChange={(e) => { setTo(e.target.value); setError(''); }} />
            </div>
          </div>
          <label htmlFor="room-select">{t('contactForm.room')}</label>
          <select id="room-select" value={room} onChange={(e) => setRoom(e.target.value as RoomId | 'any')}>
            <option value="any">{t('contactForm.roomAny')}</option>
            {ROOM_ORDER_ASC.map((id) => (
              <option key={id} value={id}>
                {rooms[id].name}
              </option>
            ))}
          </select>
        </div>
      ) : null}

      <label htmlFor="request-note">
        {t('contactForm.note')} <span>{t('contactForm.optional')}</span>
      </label>
      <textarea
        id="request-note"
        rows={3}
        maxLength={1000}
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder={isServiceId(topic) ? t(`services.items.${topic}.placeholder`) : t('contactForm.notePlaceholder')}
      />
      {error ? (
        <p className="form-error" role="alert">
          {error}
        </p>
      ) : null}
      <button className="button full" type="submit">
        {t('contactForm.submit')}
      </button>
      <p className="form-note">{t('contactForm.hint')}</p>
      <PhoneLink phone={primaryPhone} place="contact_form" className="form-phone">
        {t('contactForm.phone')}
      </PhoneLink>
    </form>
  );
}

export function ContactDialog({ topic }: { topic: ContactTopic | null }) {
  const t = useTranslations('contactForm');
  const td = useTranslations('dialogs');
  const { close } = useDialogs();
  return (
    <Modal open={topic !== null} onClose={close} className="contact-dialog" labelledBy="contact-title" closeLabel={td('closeForm')}>
      {topic ? (
        <div className="dialog-inner">
          <p className="eyebrow">{t('eyebrow')}</p>
          <h2 id="contact-title">{t('title')}</h2>
          <p className="dialog-description">{t('description')}</p>
          <ContactForm key={topic} initialTopic={topic} />
        </div>
      ) : null}
    </Modal>
  );
}
