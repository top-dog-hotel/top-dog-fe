/**
 * Форма текстов сайта в messages/{hy,ru,en}.json.
 * Строки с <em>…</em> и \n рендерит компонент <Rich>.
 */

export const DIRECTION_IDS = ['training', 'hotel', 'daycare', 'grooming'] as const;
export type DirectionId = (typeof DIRECTION_IDS)[number];

export const EXTRA_IDS = ['education', 'events', 'extras', 'charity'] as const;
export type ExtraId = (typeof EXTRA_IDS)[number];

export type ServiceId = DirectionId | ExtraId;
export const SERVICE_IDS: ServiceId[] = [...DIRECTION_IDS, ...EXTRA_IDS];

export const ROOM_IDS = ['standard', 'comfort', 'vip', 'home'] as const;
export type RoomId = (typeof ROOM_IDS)[number];

export interface Meta {
  title: string;
  description: string;
  ogAlt: string;
}

export interface SectionHead {
  eyebrow: string;
  title: string;
  lead?: string;
}

export interface HeroContent {
  eyebrow: string;
  title: string;
  lead: string;
  alt: string;
  cta: string;
  cta2?: string;
  chip?: string;
  facts?: string[];
}

export interface StepsContent extends SectionHead {
  items: { title: string; text: string }[];
}

export interface FaqContent extends SectionHead {
  items: { q: string; a: string }[];
}

export interface ServiceText {
  name: string;
  short: string;
  price?: string;
  alt: string;
}

export interface FormText {
  eyebrow: string;
  title: string;
  desc: string;
  service: string;
  general: string;
  from: string;
  to: string;
  room: string;
  roomAny: string;
  note: string;
  optional: string;
  notePlaceholder: string;
  submit: string;
  hint: string;
  orCall: string;
  cbTitle: string;
  cbDesc: string;
  cbPhone: string;
  cbTime: string;
  cbTimePlaceholder: string;
  cbSubmit: string;
  cbHint: string;
  msg: {
    hello: string;
    interest: string;
    help: string;
    from: string;
    to: string;
    room: string;
    callme: string;
    phone: string;
    time: string;
    err_dates: string;
    err_phone: string;
  };
}

export interface CommonText {
  skip: string;
  federation: string;
  navLabel: string;
  langLabel: string;
  menu: string;
  menuLabel: string;
  nav: Record<DirectionId | 'gallery' | 'contact' | 'home', string>;
  contactBtn: string;
  whatsapp: string;
  call: string;
  callback: string;
  more: string;
  discuss: string;
  alsoTitle: string;
  slogan: string;
  footer: { directions: string; also: string; contacts: string };
  rights: string;
  address: { label: string; lines: string; map: string; short: string };
  phonesLabel: string;
  emailLabel: string;
  socialLabel: string;
  close: string;
  contactSection: SectionHead;
  ctaBand: SectionHead;
  related: SectionHead;
}

export interface HomeContent {
  meta: Meta;
  hero: HeroContent;
  why: SectionHead & { text: string; items: { title: string; text: string }[] };
  directions: SectionHead;
  hotel: SectionHead & {
    lead: string;
    caption: string;
    alt: string;
    rooms: { name: string; text: string; price: string }[];
    cta: string;
  };
  steps: StepsContent;
  reviews: SectionHead & { title: string; google: string; yandex: string; googleMaps: string; yandexMaps: string };
  galleryMore: string;
  faq: FaqContent;
}

export interface PriceListContent extends SectionHead {
  items: { title: string; text: string; price?: string }[];
  note: string;
}

export interface DirectionBase {
  meta: Meta;
  hero: HeroContent;
  steps?: StepsContent;
  faq?: FaqContent;
}

export interface TrainingContent extends DirectionBase {
  list: PriceListContent;
}
export interface GroomingContent extends DirectionBase {
  list: PriceListContent;
}
export interface HotelContent extends DirectionBase {
  rooms: SectionHead & {
    items: { id: RoomId; name: string; price: string; alt: string; features: string[]; cta: string }[];
    /** Как считается стоимость, с примером из прайса */
    calc?: string;
  };
  all: SectionHead & { items: string[]; transfer: { title: string; text: string }; cats?: { title: string; text: string } };
}
export interface DaycareContent extends DirectionBase {
  plans: SectionHead & { items: { days: string; total: string; visits: string; per: string }[] };
  day: SectionHead & { items: string[] };
}

export interface SiteMessages {
  common: CommonText;
  services: Record<ServiceId, ServiceText>;
  form: FormText;
  home: HomeContent;
  gallery: GalleryContent;
  pages: {
    training: TrainingContent;
    hotel: HotelContent;
    daycare: DaycareContent;
    grooming: GroomingContent;
  };
}

export const GALLERY_CATS = ['hotel', 'daycare'] as const;
export type GalleryCat = (typeof GALLERY_CATS)[number];

export interface GalleryContent {
  meta: Meta;
  eyebrow: string;
  title: string;
  lead: string;
  tabs: Record<'all' | GalleryCat, string>;
  /** Подписи к фото по их имени файла в public/gallery */
  alts: Record<string, string>;
  cta: string;
}
