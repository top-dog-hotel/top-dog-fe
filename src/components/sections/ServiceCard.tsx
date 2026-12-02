'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { serviceImages, serviceNumber, type ServiceId } from '@/data/services';
import { useDialogs } from '@/components/dialogs/DialogContext';

export function ServiceCard({ id }: { id: ServiceId }) {
  const t = useTranslations('services.items');
  const { openDetail } = useDialogs();
  return (
    <button type="button" className="service-card" aria-haspopup="dialog" onClick={() => openDetail(id)}>
      <span className="card-media">
        <Image src={serviceImages[id]} alt="" width={1536} height={1024} loading="lazy" sizes="(max-width: 700px) 100vw, 33vw" />
        <span className="card-top">
          <span>{serviceNumber(id)}</span>
        </span>
      </span>
      <span className="card-content">
        <span className="card-title">{t(`${id}.name`)}</span>
        <span className="card-description">{t(`${id}.short`)}</span>
      </span>
    </button>
  );
}
