import { reviews, googleReviewsUrl } from '@/config/reviews';
import type { HomeContent } from '@/content/types';
import { Rich } from './ui';

/** Блок отзывов. Пока отзывов нет — ничего не выводит. */
export function Reviews({ head }: { head: HomeContent['reviews'] }) {
  if (reviews.length === 0) return null;
  return (
    <section className="section reviews">
      <div className="wrap">
        <span className="eyebrow">{head.eyebrow}</span>
        <h2 className="h-l">
          <Rich text={head.title} />
        </h2>
        <div className="reviews-grid">
          {reviews.map((r, i) => (
            <figure className="review reveal" key={i}>
              <p className="review-stars" aria-label={`${r.rating}/5`}>
                {'★'.repeat(r.rating)}
              </p>
              <blockquote>{r.text}</blockquote>
              <figcaption>
                {r.name}
                {r.dog ? <span> · {r.dog}</span> : null}
              </figcaption>
            </figure>
          ))}
        </div>
        {googleReviewsUrl ? (
          <a className="link" href={googleReviewsUrl} target="_blank" rel="noopener">
            {head.google}
          </a>
        ) : null}
      </div>
    </section>
  );
}
