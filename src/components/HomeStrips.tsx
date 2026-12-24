import type { Locale } from '@/i18n/routing';
import { href } from '@/content';
import type { GalleryContent, HomeContent } from '@/content/types';
import { reviewSources } from '@/config/reviews';
import { Rich } from './ui';

/** Шесть фото на главной (из public/gallery). Подписи берём из gallery.alts. */
/** w/h — размер полного файла (1000 px). Рядом лежит превью *-500.webp для телефона и обычных экранов. */
const STRIP: { id: string; w: number; h: number; pos?: string }[] = [
  { id: 'vip-1', w: 1000, h: 1252 },
  { id: 'comfort-2', w: 1000, h: 750 },
  { id: 'dc-6618', w: 1000, h: 1778, pos: '50% 70%' },
  { id: 'std-2', w: 1000, h: 1333 },
  { id: 'dc-6620', w: 1000, h: 977, pos: '50% 0%' },
  { id: 'vip-2', w: 1000, h: 1333 },
];

/** Лента фото на главной со ссылкой на всю галерею */
export function GalleryStrip({ locale, g, more }: { locale: Locale; g: GalleryContent; more: string }) {
  return (
    <section className="section gallery-strip">
      <div className="wrap">
        <div className="strip-head reveal">
          <div>
            <span className="eyebrow">{g.eyebrow}</span>
            <h2 className="h-l">
              <Rich text={g.title} />
            </h2>
          </div>
          <a className="link" href={href(locale, 'gallery')}>
            {more}
          </a>
        </div>
        <div className="strip reveal">
          {STRIP.map((p) => (
            <figure key={p.id}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/gallery/${p.id}-500.webp`}
                srcSet={`/gallery/${p.id}-500.webp 500w, /gallery/${p.id}.webp 1000w`}
                sizes="(max-width:760px) 50vw, 25vw"
                width={p.w}
                height={p.h}
                alt={g.alts[p.id] ?? ''}
                loading="lazy"
                decoding="async"
                style={p.pos ? { objectPosition: p.pos } : undefined}
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Полоска отзывов: оценки и ссылки на карточки Google и Яндекс. Текстов отзывов нет. */
export function ReviewsBand({ head, locale }: { head: HomeContent['reviews']; locale: Locale }) {
  if (reviewSources.length === 0) return null;
  return (
    <section className="reviews-band seam-top">
      <div className="wrap rb reveal">
        <div>
          <span className="eyebrow">{head.eyebrow}</span>
          <h2>
            <Rich text={head.title} />
          </h2>
        </div>
        {reviewSources.map((r) => (
          <a className="rb-card" href={r.url} target="_blank" rel="noopener" key={r.id}>
            <span className="rb-score">{locale === 'en' ? r.rating.toFixed(1) : r.rating.toFixed(1).replace('.', ',')}</span>
            <span className="rb-src">{r.id === 'google' ? head.googleMaps : head.yandexMaps}</span>
            <span className="rb-stars" aria-label={`${r.rating}/5`}>
              ★★★★★
            </span>
            <span className="rb-go">{r.id === 'google' ? head.google : head.yandex}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
