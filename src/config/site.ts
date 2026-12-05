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
  ogImage: '/og-image.jpg',

  /** Порядок важен: сначала 93, затем 44 (kb/01). Номер 96 не используем. */
  phones: [
    { display: '+374 93 87 10 10', tel: '+37493871010' },
    { display: '+374 44 87 10 10', tel: '+37444871010' },
  ] satisfies Phone[],

  whatsappNumber,

  /** Почту не показываем, пока не проверено, что письма доходят. Включить: email: 'info@top-dog.am' */
  email: null as string | null,

  address: {
    street: 'Aygegortsneri 65',
    locality: 'Merdzavan',
    region: 'Armavir',
    postalCode: '1139',
    country: 'AM',
  },

  /** Точка на карте (кнопка «Открыть на карте») */
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Aygegortsneri+65%2C+Merdzavan%2C+Armenia',

  social: [
    { id: 'whatsapp', label: 'WhatsApp', href: `https://wa.me/${whatsappNumber}` },
    { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/top_dog.am/' },
    { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/people/Top-Dog/100030340702333/' },
    { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@top-dogam' },
  ] satisfies SocialLink[],
} as const;

export const primaryPhone = siteConfig.phones[0];
