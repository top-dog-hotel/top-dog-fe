import { GALLERY_CATS, type GalleryCat, type GalleryContent } from '@/content/types';
import { Rich } from './ui';

/**
 * Фото галереи. Новое фото: положить webp шириной 1000 и превью шириной 500 (имя-500.webp) в public/gallery/,
 * добавить строку сюда и подпись в gallery.alts во всех трёх языках.
 * Вкладка появляется, только когда в ней есть фото.
 */
const PHOTOS: { id: string; cat: GalleryCat; w: number; h: number; pos?: string }[] = [
  { id: 'vip-1', cat: 'hotel', w: 1000, h: 1252 },
  { id: 'dc-6620', cat: 'daycare', w: 1000, h: 977, pos: '50% 0%' },
  { id: 'std-1', cat: 'hotel', w: 1000, h: 1333 },
  { id: 'comfort-2', cat: 'hotel', w: 1000, h: 750 },
  { id: 'dc-6618', cat: 'daycare', w: 1000, h: 1778 },
  { id: 'vip-2', cat: 'hotel', w: 1000, h: 1333 },
  { id: 'comfort-1', cat: 'hotel', w: 1000, h: 1250 },
  { id: 'dc-6619', cat: 'daycare', w: 1000, h: 1778 },
  { id: 'std-2', cat: 'hotel', w: 1000, h: 1333 },
];

export function Gallery({ g }: { g: GalleryContent }) {
  const cats = GALLERY_CATS.filter((c) => PHOTOS.some((p) => p.cat === c));
  return (
    <section className="section gallery-page">
      <div className="wrap">
        <span className="eyebrow">{g.eyebrow}</span>
        <h1 className="h-xl">
          <Rich text={g.title} />
        </h1>
        <p className="lead">{g.lead}</p>
        <div className="gal">
          <div className="gal-tabs" role="radiogroup" aria-label={g.eyebrow}>
            {(['all', ...cats] as const).map((c) => (
              <label key={c}>
                <input type="radio" name="gal" value={c} defaultChecked={c === 'all'} />
                <span>{g.tabs[c]}</span>
              </label>
            ))}
          </div>
          <div className="gal-grid">
            {PHOTOS.map((p) => (
              <figure key={p.id} data-cat={p.cat}>
                <a href={`/gallery/${p.id}.webp`} target="_blank" rel="noopener">
                  {/* eslint-disable-next-line @next/next/no-img-element -- статический экспорт */}
                  <img src={`/gallery/${p.id}.webp`} srcSet={`/gallery/${p.id}-500.webp 500w, /gallery/${p.id}.webp 1000w`} sizes="(max-width:760px) 50vw, 33vw" width={p.w} height={p.h} alt={g.alts[p.id]} loading="lazy" decoding="async" style={p.pos ? { objectPosition: p.pos } : undefined} />
                </a>
              </figure>
            ))}
          </div>
        </div>
        <p className="gal-cta">{g.cta}</p>
      </div>
    </section>
  );
}
