/**
 * Чистые функции: собирают текст сообщения и ссылку WhatsApp.
 * Ничего не знают о React и о DOM — их легко тестировать и переиспользовать.
 */

export const buildWhatsAppUrl = (phone: string, text: string) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

/** 2026-12-31 → 31.12.2026 */
export const formatIsoDate = (iso: string) => iso.split('-').reverse().join('.');

export interface MessageLabels {
  hello: string;
  interested: string;
  helpChoose: string;
  checkIn: string;
  checkOut: string;
  category: string;
  callMe: string;
  phone: string;
  time: string;
}

export interface ContactRequest {
  serviceName?: string;
  stay?: { from?: string; to?: string; roomLabel: string };
  note?: string;
}

export function buildContactMessage(req: ContactRequest, l: MessageLabels): string {
  const lines = [l.hello, req.serviceName ? `${l.interested}${req.serviceName}.` : l.helpChoose];
  if (req.stay) {
    if (req.stay.from) lines.push(l.checkIn + formatIsoDate(req.stay.from));
    if (req.stay.to) lines.push(l.checkOut + formatIsoDate(req.stay.to));
    lines.push(l.category + req.stay.roomLabel);
  }
  const note = req.note?.trim();
  if (note) lines.push(note);
  return lines.join('\n');
}

export function buildCallbackMessage(phone: string, time: string, l: MessageLabels): string {
  const lines = [l.hello, l.callMe, l.phone + phone.trim()];
  if (time.trim()) lines.push(l.time + time.trim());
  return lines.join('\n');
}

export const isValidPhone = (phone: string) => phone.replace(/\D/g, '').length >= 7;

export const todayIso = () => {
  const now = new Date();
  return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');
};
