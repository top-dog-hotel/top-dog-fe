'use client';

import { useTranslations } from 'next-intl';
import { rooms } from '@/data/rooms';
import { Modal } from '@/components/ui/Modal';
import { useDialogs } from './DialogContext';

export function PhotoDialog({ open }: { open: boolean }) {
  const t = useTranslations();
  const { close, activeRoom } = useDialogs();
  const room = rooms[activeRoom];
  return (
    <Modal open={open} onClose={close} className="photo-dialog" label={t('hotel.photoDialogAria')} closeLabel={t('dialogs.closePhoto')}>
      {/* eslint-disable-next-line @next/next/no-img-element -- полноразмерное фото по клику */}
      <img src={room.image} width={room.width} height={room.height} alt={t(`hotel.rooms.${room.id}.alt`)} />
      <p>{t(`hotel.rooms.${room.id}.label`)}</p>
    </Modal>
  );
}
