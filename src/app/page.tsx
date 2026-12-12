import { routing } from '@/i18n/routing';
import { siteConfig } from '@/config/site';

/**
 * top-dog.am/ → армянский; русский только если браузер на русском.
 * Английский по браузеру не выбираем: у многих в Армении телефон на английском.
 * Статический хостинг не умеет редиректы на сервере, поэтому редирект в HTML.
 */
const fallback = `/${routing.defaultLocale}/`;
const script = `(function(){var s=['hy','ru'],l=(navigator.languages||[navigator.language||'']).map(function(x){return String(x).slice(0,2).toLowerCase()}),m=l.find(function(x){return s.indexOf(x)>-1});location.replace('/'+(m||${JSON.stringify(routing.defaultLocale)})+'/')})();`;

export default function RootRedirect() {
  return (
    <html lang={routing.defaultLocale}>
      <head>
        <title>Top Dog</title>
        <meta name="robots" content="noindex,follow" />
        <link rel="canonical" href={`${siteConfig.url}${fallback}`} />
        <noscript>
          <meta httpEquiv="refresh" content={`0;url=${fallback}`} />
        </noscript>
        <script dangerouslySetInnerHTML={{ __html: script }} />
      </head>
      <body>
        <a href={fallback}>Top Dog</a>
      </body>
    </html>
  );
}
