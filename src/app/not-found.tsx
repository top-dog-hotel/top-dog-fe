import { routing } from '@/i18n/routing';

const LABELS: Record<string, string> = { hy: 'Հայերեն', ru: 'Русский', en: 'English' };

/** 404 — на трёх языках сразу: язык страницы неизвестен */
export default function NotFound() {
  return (
    <html lang="hy">
      <head>
        <title>Top Dog — 404</title>
      </head>
      <body>
        <main className="hero nf">
          <div className="hero-content wrap nf-inner">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/top-dog-logo-white.webp" width={1054} height={673} alt="Top Dog" className="nf-logo" />
            <h1 className="h-l nf-title">
              Էջը չի գտնվել
              <br />
              <em>Страница не найдена · Page not found</em>
            </h1>
            <div className="hero-actions nf-actions">
              {routing.locales.map((l) => (
                <a key={l} className="btn btn-primary" href={`/${l}/`}>
                  {LABELS[l]}
                </a>
              ))}
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
