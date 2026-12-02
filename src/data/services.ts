/**
 * Направления комплекса. Здесь — только структура и картинки;
 * все тексты лежат в messages/{hy,ru,en}.json → services.items.<id>.
 * Новое направление: добавить id сюда, иконку в ServiceIcon и тексты в три файла переводов.
 */
export const SERVICE_IDS = [
  'training',
  'hotel',
  'daycare',
  'grooming',
  'education',
  'events',
  'extras',
  'charity',
] as const;

export type ServiceId = (typeof SERVICE_IDS)[number];

export const serviceImages: Record<ServiceId, string> = {
  training: '/assets/service-training.webp',
  hotel: '/assets/service-hotel.webp',
  daycare: '/assets/service-daycare.webp',
  grooming: '/assets/service-grooming.webp',
  education: '/assets/service-education.webp',
  events: '/assets/service-events.webp',
  extras: '/assets/service-extras-passport.webp',
  charity: '/assets/service-charity-real-v2.webp',
};

export const isServiceId = (value: string): value is ServiceId =>
  (SERVICE_IDS as readonly string[]).includes(value);

/** Номер направления для подписи «НАПРАВЛЕНИЕ 03 / 08» */
export const serviceNumber = (id: ServiceId) => String(SERVICE_IDS.indexOf(id) + 1).padStart(2, '0');
export const serviceTotal = String(SERVICE_IDS.length).padStart(2, '0');
