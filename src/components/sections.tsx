import type { Locale } from '@/i18n/routing';
import { href, SERVICE_IMAGE } from '@/content';
import {
  DIRECTION_IDS,
  EXTRA_IDS,
  type CommonText,
  type DirectionId,
  type FaqContent,
  type HeroContent,
  type HomeContent,
  type ServiceId,
  type ServiceText,
  type StepsContent,
} from '@/content/types';
import { Head, Photo, Rich } from './ui';

type Topic = ServiceId | 'general';

/** Первый экран. На главной — две кнопки и факты, на страницах направлений — кнопка и цена. */
export function Hero({ hero, image, topic, page }: { hero: HeroContent; image: string; topic: Topic; page?: boolean }) {
  return (
    <section className={`hero${page ? ' page-hero' : ''}`}>
      <div className="hero-media">
        <Photo name={image} alt={hero.alt} sizes={page ? '(max-width:760px) 100vw, 66vw' : '(max-width:760px) 100vw, 60vw'} priority />
      </div>
      <div className="hero-content wrap">
        <span className="eyebrow">{hero.eyebrow}</span>
        <h1 className="h-xl">
          <Rich text={hero.title} />
        </h1>
        <p className="lead">
          <Rich text={hero.lead} />
        </p>
        <div className="hero-actions">
          {page ? (
            <button className="btn btn-primary" data-contact={topic}>
              {hero.cta}
            </button>
          ) : (
            <a className="btn btn-primary" href="#directions">
              {hero.cta}
            </a>
          )}
          {hero.cta2 ? (
            <button className="btn btn-ghost" data-contact={topic}>
              {hero.cta2}
            </button>
          ) : null}
          {hero.chip ? (
            <span className="chip">
              <b>{hero.chip}</b>
            </span>
          ) : null}
        </div>
        {hero.facts ? (
          <ul className="hero-facts">
            {hero.facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}

export function Why({ why }: { why: HomeContent['why'] }) {
  return (
    <section className="section light">
      <div className="wrap why-grid">
        <div className="reveal">
          <span className="eyebrow">{why.eyebrow}</span>
          <h2 className="h-l">
            <Rich text={why.title} />
          </h2>
          <p className="why-text">{why.text}</p>
        </div>
        <ul className="why-list">
          {why.items.map((it, i) => (
            <li className="reveal" key={it.title}>
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{it.title}</h3>
                <p>{it.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Карточка направления — ведёт на его страницу */
function DirCard({ locale, id, s, more, num, sizes }: { locale: Locale; id: DirectionId; s: ServiceText; more: string; num?: number; sizes: string }) {
  return (
    <a className="dir-card reveal" href={href(locale, id)} data-service={id}>
      <div className="dir-img">
        <Photo name={SERVICE_IMAGE[id]} alt={s.alt} sizes={sizes} />
      </div>
      <div className="dir-body">
        <div className="dir-top">
          <h3>{s.name}</h3>
          {num ? <span className="dir-num">{String(num).padStart(2, '0')}</span> : null}
        </div>
        <p>{s.short}</p>
        <div className="dir-foot">
          {s.price ? <span className="price">{s.price}</span> : null}
          <span className="link">{more}</span>
        </div>
      </div>
    </a>
  );
}

export function Directions({
  locale,
  head,
  c,
  services,
}: {
  locale: Locale;
  head: HomeContent['directions'];
  c: CommonText;
  services: Record<ServiceId, ServiceText>;
}) {
  return (
    <section className="section" id="directions">
      <div className="wrap">
        <Head head={head} />
        <div className="dir-grid">
          {DIRECTION_IDS.map((id, i) => (
            <DirCard key={id} locale={locale} id={id} s={services[id]} more={c.more} num={i + 1} sizes="(max-width:760px) 100vw, 50vw" />
          ))}
        </div>
        <p className="minor-title reveal" id="more">
          {c.alsoTitle}
        </p>
        <div className="minor-grid">
          {EXTRA_IDS.map((id) => (
            <button className="minor reveal" data-contact={id} key={id}>
              <span className="mimg">
                <Photo name={SERVICE_IMAGE[id]} alt={services[id].alt} sizes="(max-width:760px) 100vw, 25vw" />
              </span>
              <h3>{services[id].name}</h3>
              <p>{services[id].short}</p>
              <span className="link">{c.discuss}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HotelBand({ locale, hotel }: { locale: Locale; hotel: HomeContent['hotel'] }) {
  return (
    <section className="section light">
      <div className="wrap hotel-band">
        <figure className="hotel-photo reveal">
          <Photo name="room-vip" alt={hotel.alt} sizes="(max-width:1024px) 100vw, 55vw" />
          <figcaption>{hotel.caption}</figcaption>
        </figure>
        <div className="reveal">
          <span className="eyebrow">{hotel.eyebrow}</span>
          <h2 className="h-l">
            <Rich text={hotel.title} />
          </h2>
          <p className="lead">{hotel.lead}</p>
          <ul className="rooms-mini">
            {hotel.rooms.map((r) => (
              <li key={r.name}>
                <b>{r.name}</b>
                <span>{r.text}</span>
                <em>
                  <PriceSmall text={r.price} />
                </em>
              </li>
            ))}
          </ul>
          <a className="btn btn-dark" href={href(locale, 'hotel')}>
            {hotel.cta}
          </a>
        </div>
      </div>
    </section>
  );
}

/** «10 000 ֏ / сутки» → цена крупно, «/ сутки» мелко */
function PriceSmall({ text }: { text: string }) {
  const i = text.indexOf('/');
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i).trim()} <small>{text.slice(i)}</small>
    </>
  );
}
export { PriceSmall };

export function Steps({ steps, className = '' }: { steps: StepsContent; className?: string }) {
  return (
    <section className={`section ${className}`.trim()}>
      <div className="wrap">
        <Head head={steps} />
        <div className="steps" style={{ ['--n' as string]: steps.items.length }}>
          {steps.items.map((s, i) => (
            <div className="step reveal" key={s.title}>
              <span className="step-n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq({ faq }: { faq: FaqContent }) {
  return (
    <section className="section light">
      <div className="wrap faq-grid">
        <div className="reveal">
          <span className="eyebrow">{faq.eyebrow}</span>
          <h2 className="h-l">
            <Rich text={faq.title} />
          </h2>
        </div>
        <div className="faq-list reveal">
          {faq.items.map((it) => (
            <details key={it.q}>
              <summary>
                {it.q}
                <i aria-hidden="true"></i>
              </summary>
              <p>{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** «Обсудим вашу собаку?» перед контактами на страницах направлений */
export function CtaBand({ c, topic }: { c: CommonText; topic: Topic }) {
  return (
    <section className="section light ivory cta-band">
      <div className="wrap reveal">
        <span className="eyebrow">{c.ctaBand.eyebrow}</span>
        <h2 className="h-l">
          <Rich text={c.ctaBand.title} />
        </h2>
        {c.ctaBand.lead ? <p className="lead">{c.ctaBand.lead}</p> : null}
        <div className="hero-actions">
          <button className="btn btn-dark" data-contact={topic}>
            {c.whatsapp}
          </button>
          <button className="btn btn-ghost" data-callback="">
            {c.callback}
          </button>
        </div>
      </div>
    </section>
  );
}

/** Другие направления комплекса — внизу каждой страницы направления */
export function Related({
  locale,
  current,
  c,
  services,
}: {
  locale: Locale;
  current: DirectionId;
  c: CommonText;
  services: Record<ServiceId, ServiceText>;
}) {
  return (
    <section className="section">
      <div className="wrap">
        <Head head={c.related} />
        <div className="dir-grid dir-grid-3">
          {DIRECTION_IDS.filter((id) => id !== current).map((id) => (
            <DirCard key={id} locale={locale} id={id} s={services[id]} more={c.more} sizes="(max-width:760px) 100vw, 33vw" />
          ))}
        </div>
      </div>
    </section>
  );
}
