import { Fragment, type ReactNode } from 'react';
import { img } from '@/content';
import type { SectionHead } from '@/content/types';

/** Строка из messages: <em>…</em> → курсив, \n → перенос строки. Другой разметки нет. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(<em>.*?<\/em>)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        const em = part.match(/^<em>(.*)<\/em>$/);
        if (em) return <em key={i}>{em[1]}</em>;
        const lines = part.split('\n');
        return (
          <Fragment key={i}>
            {lines.map((line, j) => (
              <Fragment key={j}>
                {j > 0 && <br />}
                {line}
              </Fragment>
            ))}
          </Fragment>
        );
      })}
    </>
  );
}

/** Надзаголовок + заголовок h2 (+ подзаголовок справа, если есть) */
export function Head({ head, leadRight = true }: { head: SectionHead; leadRight?: boolean }) {
  return (
    <div className="section-head reveal">
      <div>
        <span className="eyebrow">{head.eyebrow}</span>
        <h2 className="h-l">
          <Rich text={head.title} />
        </h2>
      </div>
      {leadRight && head.lead ? (
        <p className="lead">
          <Rich text={head.lead} />
        </p>
      ) : null}
    </div>
  );
}

interface PhotoProps {
  name: string;
  alt: string;
  sizes: string;
  priority?: boolean;
}

/** Фото в двух размерах. Все фото — 1600×1067 (3:2). */
export function Photo({ name, alt, sizes, priority }: PhotoProps) {
  const { src, srcSet } = img(name);
  return (
    // eslint-disable-next-line @next/next/no-img-element -- статический экспорт, свои размеры уже готовы
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      width={1600}
      height={1067}
      alt={alt}
      {...(priority ? { fetchPriority: 'high' as const } : { loading: 'lazy' as const, decoding: 'async' as const })}
    />
  );
}

export function Section({ className = '', id, children }: { className?: string; id?: string; children: ReactNode }) {
  return (
    <section className={`section ${className}`.trim()} id={id}>
      {children}
    </section>
  );
}
