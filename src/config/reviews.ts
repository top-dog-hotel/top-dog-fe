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
