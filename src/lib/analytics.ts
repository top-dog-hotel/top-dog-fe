import { sendGAEvent } from '@next/third-parties/google';
import { siteConfig } from '@/config/site';

/**
 * Обёртка над GA4. Компоненты зовут trackEvent и не знают, какая аналитика стоит.
 * Без NEXT_PUBLIC_GA_ID вызовы просто ничего не делают.
 */
export type AnalyticsEvent =
  | { name: 'generate_lead'; params: { method: 'whatsapp_form' | 'whatsapp_direct' | 'callback'; service: string } }
  | { name: 'click_to_call'; params: { phone: string; place: string } }
  | { name: 'open_service'; params: { service: string } }
  | { name: 'select_room'; params: { room: string } }
  | { name: 'change_language'; params: { language: string } };

export function trackEvent({ name, params }: AnalyticsEvent) {
  if (!siteConfig.gaId || typeof window === 'undefined') return;
  sendGAEvent('event', name, params);
}
