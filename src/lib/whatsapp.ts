/**
 * Чистые функции: собирают текст сообщения для WhatsApp.
 * Ничего не знают о React и о DOM — их легко проверить отдельно.
 */

/** 2026-12-31 → 31.12.2026 */
export const formatIsoDate = (iso: string) => iso.split('-').reverse().join('.');

export interface MessageLabels {
  hello: string;
  interest: string;
  help: string;
  from: string;
  to: string;
  room: string;
  callme: string;
  phone: string;
  time: string;
}

export interface ContactRequest {
  /** Название услуги; нет — значит «помогите выбрать» */
  serviceName?: string;
  /** Только для гостиницы. room пустой — категорию не выбрали */
  stay?: { from?: string; to?: string; room?: string };
  note?: string;
}

export function buildContactText(l: MessageLabels, req: ContactRequest): string {
  const lines = [l.hello, req.serviceName ? l.interest + req.serviceName : l.help];
  if (req.stay) {
    if (req.stay.from) lines.push(l.from + formatIsoDate(req.stay.from));
    if (req.stay.to) lines.push(l.to + formatIsoDate(req.stay.to));
    if (req.stay.room) lines.push(l.room + req.stay.room);
  }
  const note = req.note?.trim();
  if (note) lines.push('', note);
  return lines.join('\n');
}

export function buildCallbackText(l: MessageLabels, phone: string, time: string): string {
  const lines = [l.hello, l.callme, l.phone + phone.trim()];
  if (time.trim()) lines.push(l.time + time.trim());
  return lines.join('\n');
}

/** Номер с кодом страны: не меньше 8 цифр */
export const isValidPhone = (phone: string) => phone.replace(/\D/g, '').length >= 8;

export const todayIso = () => {
  const now = new Date();
  return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');
};
