'use client';

import { useDialogs } from './DialogContext';
import { ServiceDetailDialog } from './ServiceDetailDialog';
import { ContactDialog } from './ContactDialog';
import { CallbackDialog } from './CallbackDialog';
import { PhotoDialog } from './PhotoDialog';

/** Все модальные окна страницы. Новое окно — новый компонент + строка здесь. */
export function DialogHost() {
  const { state } = useDialogs();
  return (
    <>
      <ServiceDetailDialog service={state.kind === 'detail' ? state.service : null} />
      <ContactDialog topic={state.kind === 'contact' ? state.topic : null} />
      <CallbackDialog open={state.kind === 'callback'} />
      <PhotoDialog open={state.kind === 'photo'} />
    </>
  );
}
