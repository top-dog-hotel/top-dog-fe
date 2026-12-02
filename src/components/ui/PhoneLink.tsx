'use client';

import type { ReactNode } from 'react';
import type { Phone } from '@/config/site';
import { trackEvent } from '@/lib/analytics';

interface Props {
  phone: Phone;
  place: string;
  className?: string;
  ariaLabel?: string;
  children?: ReactNode;
}

/** Ссылка tel: с событием click_to_call в аналитике */
export function PhoneLink({ phone, place, className, ariaLabel, children }: Props) {
  return (
    <a
      href={`tel:${phone.tel}`}
      className={className}
      aria-label={ariaLabel}
      onClick={() => trackEvent({ name: 'click_to_call', params: { phone: phone.tel, place } })}
    >
      {children ?? phone.display}
    </a>
  );
}
