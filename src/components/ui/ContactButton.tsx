'use client';

import type { ReactNode } from 'react';
import { useDialogs, type ContactTopic } from '@/components/dialogs/DialogContext';

interface Props {
  topic?: ContactTopic;
  className?: string;
  children: ReactNode;
  onBeforeOpen?: () => void;
}

/** Любая кнопка «Связаться / Обсудить» — открывает форму WhatsApp с нужной темой. */
export function ContactButton({ topic = 'general', className = 'button', children, onBeforeOpen }: Props) {
  const { openContact } = useDialogs();
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        onBeforeOpen?.();
        openContact(topic);
      }}
    >
      {children}
    </button>
  );
}
