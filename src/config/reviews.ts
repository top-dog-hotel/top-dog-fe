/**
 * Отзывы клиентов для блока на главной.
 * Пока список пуст, блок на сайте не показывается.
 * Брать только настоящие отзывы из Google Карт (с согласия автора), текст как есть, на языке автора.
 */
export interface Review {
  name: string;
  /** Например «Чау-чау Мишка, гостиница» */
  dog?: string;
  text: string;
  /** 1–5 */
  rating: number;
}

export const reviews: Review[] = [];

/** Ссылка на карточку Top Dog в Google Картах. Появится после подтверждения карточки. */
export const googleReviewsUrl: string | null = null;

/**
 * Полоска отзывов на главной: оценка и ссылка на карточку.
 * Карточки сверены 23.12.2026: Google 5,0 (4 отзыва), Яндекс 4,6 (7 оценок).
 * Оценку обновляем вручную, когда она меняется.
 */
export interface ReviewSource {
  id: 'google' | 'yandex';
  rating: number;
  url: string;
}

export const reviewSources: ReviewSource[] = [
  {
    id: 'google',
    rating: 5.0,
    url: 'https://www.google.com/maps/search/?api=1&query=Top+Dog&query_place_id=ChIJhfmZMA-VakARH7WEnG9A78k',
  },
  {
    id: 'yandex',
    rating: 4.6,
    url: 'https://yandex.com/maps/org/top_dog/218067624847/reviews/',
  },
];
