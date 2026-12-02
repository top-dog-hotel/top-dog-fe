'use client';

import { useTranslations } from 'next-intl';
import { serviceImages, serviceNumber, serviceTotal, type ServiceId } from '@/data/services';
import { rooms } from '@/data/rooms';
import { Modal } from '@/components/ui/Modal';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { useDialogs } from './DialogContext';

export function ServiceDetailDialog({ service }: { service: ServiceId | null }) {
  const t = useTranslations();
  const { close, openContact, activeRoom } = useDialogs();
  const isHotel = service === 'hotel';
  const room = rooms[activeRoom];

  return (
    <Modal open={service !== null} onClose={close} className="detail-dialog" labelledBy="detail-title" closeLabel={t('dialogs.closeDetails')}>
      {service ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element -- внутри <dialog>, грузится по клику */}
          <img
            className="detail-image"
            data-room-image={String(isHotel)}
            src={isHotel ? room.image : serviceImages[service]}
            width={isHotel ? room.width : 1536}
            height={isHotel ? room.height : 1024}
            alt={isHotel ? t(`hotel.rooms.${room.id}.alt`) : `${t('services.artAlt')}: ${t(`services.items.${service}.name`)}`}
          />
          <div className="dialog-inner">
            <p className="eyebrow">
              {t('services.direction')} {serviceNumber(service)} / {serviceTotal}
            </p>
            <div className="detail-icon" aria-hidden="true">
              <ServiceIcon id={service} />
            </div>
            <h2 id="detail-title">{t(`services.items.${service}.name`)}</h2>
            <p className="dialog-description">{t(`services.items.${service}.description`)}</p>
            <ul className="detail-points">
              {(t.raw(`services.items.${service}.points`) as string[]).map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <p className="muted">{t(`services.items.${service}.note`)}</p>
            {isHotel ? (
              <a className="text-button detail-gallery-link" href="#hotel" onClick={close}>
                {t('hotel.viewRooms')}
              </a>
            ) : null}
            <button type="button" className="button" onClick={() => openContact(service)}>
              {t(`services.items.${service}.cta`)}
            </button>
          </div>
        </>
      ) : null}
    </Modal>
  );
}
