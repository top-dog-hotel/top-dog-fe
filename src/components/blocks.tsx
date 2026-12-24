import type { DaycareContent, HotelContent, PriceListContent } from '@/content/types';
import { Head, Photo } from './ui';
import { PriceSmall } from './sections';

/** Список программ/процедур с ценами (дрессировка, груминг) */
export function PriceList({ list }: { list: PriceListContent }) {
  return (
    <section className="section light">
      <div className="wrap">
        <Head head={list} />
        <div className="plist">
          {list.items.map((it) => (
            <div className="pitem reveal" key={it.title}>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
              <span className="pp">{it.price ?? ''}</span>
            </div>
          ))}
        </div>
        {list.note ? <p className="pnote reveal">{list.note}</p> : null}
      </div>
    </section>
  );
}

/** У Home пока нет фото — вместо него тёмная плашка с названием */
const ROOM_IMAGE: Record<string, string | null> = { standard: 'room-standard', comfort: 'room-comfort', vip: 'room-vip', home: null };

/** Три категории номеров с фото, ценой и кнопкой брони */
export function Rooms({ rooms }: { rooms: HotelContent['rooms'] }) {
  return (
    <section className="section light">
      <div className="wrap">
        <Head head={rooms} />
        <div className="rooms">
          {rooms.items.map((r) => (
            <article className="room reveal" id={r.id} key={r.id}>
              <div className="room-photo">
                {ROOM_IMAGE[r.id] ? (
                  <Photo name={ROOM_IMAGE[r.id] as string} alt={r.alt} sizes="(max-width:760px) 100vw, 50vw" />
                ) : (
                  <div className="room-ph" role="img" aria-label={r.alt}>
                    <span>{r.name}</span>
                  </div>
                )}
              </div>
              <div>
                <div className="room-head">
                  <h3>{r.name}</h3>
                  <span className="room-price">
                    <PriceSmall text={r.price} />
                  </span>
                </div>
                <ul className="ticks">
                  {r.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <div className="room-cta">
                  <button className="btn btn-dark" data-contact="hotel" data-room={r.name}>
                    {r.cta}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
        {rooms.calc ? <p className="rooms-calc reveal">{rooms.calc}</p> : null}
      </div>
    </section>
  );
}

/** «Во всех номерах» + трансфер */
export function AllRooms({ all }: { all: HotelContent['all'] }) {
  return (
    <section className="section">
      <div className="wrap split">
        <div className="reveal">
          <span className="eyebrow">{all.eyebrow}</span>
          <h2 className="h-l">{all.title}</h2>
        </div>
        <div className="reveal">
          <ul className="ticks dark-ticks">
            {all.items.map((it) => (
              <li key={it}>{it}</li>
            ))}
          </ul>
          <div className="panel panel-gap">
            <h3>{all.transfer.title}</h3>
            <p>{all.transfer.text}</p>
          </div>
          {all.cats ? (
            <div className="panel panel-gap">
              <h3>{all.cats.title}</h3>
              <p>{all.cats.text}</p>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/** Абонементы детского сада */
export function Plans({ plans }: { plans: DaycareContent['plans'] }) {
  return (
    <section className="section light">
      <div className="wrap">
        <Head head={plans} />
        <div className="plans">
          {plans.items.map((p) => (
            <div className="plan reveal" key={p.days}>
              <p className="pd">{p.days}</p>
              <p className="pt">{p.total}</p>
              <p className="pv">{p.visits}</p>
              <p className="pu">{p.per}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** «День в Top Dog» — список в две колонки */
export function SplitList({ block }: { block: DaycareContent['day'] }) {
  return (
    <section className="section">
      <div className="wrap split">
        <div className="reveal">
          <span className="eyebrow">{block.eyebrow}</span>
          <h2 className="h-l">{block.title}</h2>
        </div>
        <div className="reveal">
          <ul className="ticks dark-ticks">
            {block.items.map((it) => (
              <li key={it}>{it}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
