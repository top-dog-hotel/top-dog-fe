'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { ROOM_IDS, ROOM_ORDER_ASC, rooms } from '@/data/rooms';
import { useDialogs } from '@/components/dialogs/DialogContext';
import { ContactButton } from '@/components/ui/ContactButton';
import { LineBreaks } from '@/components/ui/LineBreaks';

export function Hotel() {
  const t = useTranslations('hotel');
  const { activeRoom, selectRoom, openPhoto, openDetail } = useDialogs();
  const room = rooms[activeRoom];

  return (
    <section className="hotel-section" id="hotel">
      <div className="wrap hotel-layout">
        <div className="hotel-gallery">
          <div className="room-tabs" role="group" aria-label={t('tabsAria')}>
            {ROOM_IDS.map((id) => (
              <button key={id} id={`room-${id}`} type="button" aria-pressed={id === activeRoom} onClick={() => selectRoom(id)}>
                {rooms[id].name}
              </button>
            ))}
          </div>
          <div className="hotel-image">
            <Image key={room.id} src={room.image} width={room.width} height={room.height} alt={t(`rooms.${room.id}.alt`)} loading="lazy" sizes="(max-width: 900px) 100vw, 50vw" />
            <span className="photo-caption">{t(`rooms.${room.id}.label`)}</span>
            <button type="button" className="photo-button" aria-label={t('zoom')} onClick={openPhoto}>
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <circle cx="10.5" cy="10.5" r="6" />
                <path d="m15 15 5 5M8 10.5h5m-2.5-2.5v5" />
              </svg>
            </button>
          </div>
        </div>
        <div className="hotel-copy">
          <h2>
            <LineBreaks lines={t.raw('titleLines') as string[]} trailingBreak />
            <em>{t('titleEm')}</em>
          </h2>
          <p>{t('description')}</p>
          <div className="room-options" aria-label={t('optionsAria')}>
            {ROOM_ORDER_ASC.map((id) => (
              <span key={id}>{rooms[id].name}</span>
            ))}
          </div>
          <p className="muted">{t('note')}</p>
          <ContactButton topic="hotel">{t('cta')}</ContactButton>
          <button type="button" className="button hotel-daycare-cta" onClick={() => openDetail('daycare')}>
            {t('daycareCta')}
          </button>
        </div>
      </div>
    </section>
  );
}
