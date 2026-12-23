/**
 * Единый источник контактов и настроек сайта.
 * Меняется телефон, адрес или соцсеть — правим только здесь.
 */

export interface Phone {
  /** Как показываем на сайте */
  display: string;
  /** Для ссылки tel: */
  tel: string;
}

export interface SocialLink {
  id: 'whatsapp' | 'facebook' | 'instagram' | 'youtube';
  label: string;
  href: string;
}

const whatsappNumber = '37444871010';

export const siteConfig = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://top-dog.am').replace(/\/$/, ''),
  name: 'Top Dog',
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? '',

  /** Порядок важен: сначала 93, затем 44 (kb/01). Номер 96 не используем. */
  phones: [
    { display: '+374 93 87 10 10', tel: '+37493871010' },
    { display: '+374 44 87 10 10', tel: '+37444871010' },
  ] satisfies Phone[],

  whatsappNumber,

  /** Почта: пересылка Forward Email → Gmail Артёма, проверена 12.12.2026 */
  email: 'info@top-dog.am' as string | null,

  /** Публично адрес — только «Ереван» (правило Артёма). Полный адрес и точку отправляем клиенту лично в WhatsApp. */
  address: {
    locality: 'Yerevan',
    country: 'AM',
  },

  /** Кнопка «Открыть на карте» ведёт на карточку Top Dog в Google Картах (та же, что в отзывах) */
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Top+Dog&query_place_id=ChIJhfmZMA-VakARH7WEnG9A78k',

  social: [
    { id: 'whatsapp', label: 'WhatsApp', href: `https://wa.me/${whatsappNumber}` },
    { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/top_dog.am/' },
    { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/people/Top-Dog/100030340702333/' },
    { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@top-dogam' },
  ] satisfies SocialLink[],
} as const;

export const primaryPhone = siteConfig.phones[0];
