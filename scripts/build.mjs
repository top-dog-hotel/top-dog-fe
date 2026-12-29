// Сборка сайта: site/ + static/ → out/. Без зависимостей: node scripts/build.mjs
// Дизайн и тексты — в site/. Здесь добавляется то, что нужно поиску, соцсетям и хостингу.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createHash } from 'node:crypto';

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || 'https://top-dog.am').replace(/\/$/, '');
const GA = process.env.NEXT_PUBLIC_GA_ID || '';
if (GA && !/^G-[A-Z0-9]+$/.test(GA)) throw new Error('NEXT_PUBLIC_GA_ID: ожидается G-XXXXXXX');
const LANGS = ['hy', 'ru', 'en'];
const OG = { hy: 'hy_AM', ru: 'ru_RU', en: 'en_US' };
const PAGES = ['', 'hotel', 'daycare', 'training', 'grooming', 'gallery', 'account'];
const PUBLIC = PAGES.filter((p) => p !== 'account');

const read = (f) => fs.readFileSync(f, 'utf8');
const write = (f, s) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };
const esc = (s) => s.replace(/&(?!\w+;|#)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pageUrl = (l, p) => `${SITE}/${l}/${p ? p + '/' : ''}`;
function swap(html, from, to) {
  if (!(from instanceof RegExp ? from.test(html) : html.includes(from))) throw new Error('Не найдено в шаблоне: ' + from);
  return html.replace(from, () => to);
}

// Тексты берём из тех же файлов, что и браузер
const window = {};
const box = vm.createContext({ window, URLSearchParams, location: { search: '' }, localStorage: { getItem: () => null }, WeakMap, Map });
for (const f of ['i18n.js', 'content.js', 'meta.js']) vm.runInContext(read('site/' + f), box);
const { TopDogContent: content, TopDogMeta: metas, TopDogI18n: i18n } = window;

fs.rmSync('out', { recursive: true, force: true });
fs.cpSync('site', 'out', { recursive: true });
fs.cpSync('static', 'out', { recursive: true });
write('out/.nojekyll', '');

// Фоны ниже первого экрана грузит site/lazy.js: url(...) → var(--bg-N). Горы первого экрана (.scene) остаются обычной картинкой.
const backgrounds = [];
const css = read('site/styles.css').split('\n').map((line) => line.startsWith('.scene{') ? line : line.replace(/url\((assets\/(?:walk|studio)\/[\w-]+\.(?:webp|png)|assets\/mountain\.webp)\)/g, (m, f) => {
  if (!backgrounds.includes(f)) backgrounds.push(f);
  return `var(--bg-${backgrounds.indexOf(f)})`;
})).join('\n');
if (!css.includes('url(assets/mountain.webp)') || backgrounds.length > 99) throw new Error('Фоны: проверьте styles.css');
write('out/styles.css', css + `\n:root{${backgrounds.map((f, n) => `--bg-${n}:linear-gradient(transparent 900${String(n).padStart(2, '0')}px,transparent 900${String(n).padStart(2, '0')}px)`).join(';')}}\n`);
write('out/lazy.js', `window.TopDogBackgrounds=${JSON.stringify(backgrounds)};\n` + read('site/lazy.js'));

const version = createHash('sha256');
for (const f of ['styles.css', 'i18n.js', 'content.js', 'meta.js', 'app.js', 'lazy.js', '../scripts/build.mjs']) version.update(read('site/' + f));
const v = version.digest('hex').slice(0, 10);

const business = (l) => ({
  '@context': 'https://schema.org', '@type': 'LocalBusiness', '@id': `${SITE}/#business`, name: 'Top Dog',
  description: metas[l][''].description, url: pageUrl(l, ''),
  image: [`${SITE}/assets/og-${l}.jpg`, `${SITE}/assets/gallery/vip-1.webp`, `${SITE}/assets/gallery/dc-6618.webp`],
  logo: `${SITE}/assets/logo.webp`, telephone: ['+37493871010', '+37444871010'], email: 'info@top-dog.am',
  address: { '@type': 'PostalAddress', addressLocality: 'Yerevan', addressCountry: 'AM' },
  areaServed: { '@type': 'City', name: 'Yerevan' }, priceRange: '8 000–1 000 000 AMD',
  sameAs: ['https://www.instagram.com/top_dog.am/', 'https://www.facebook.com/people/Top-Dog/100030340702333/', 'https://www.youtube.com/@top-dogam'],
  availableLanguage: LANGS,
});
const service = (l, p) => ({
  '@context': 'https://schema.org', '@type': 'Service', name: content[l].pages[p].name, description: metas[l][p].description,
  url: pageUrl(l, p), areaServed: 'Yerevan', provider: { '@id': `${SITE}/#business` },
});
const ld = (d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`;
const analytics = GA && `<script async src="https://www.googletagmanager.com/gtag/js?id=${GA}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA}');
document.addEventListener('click',function(e){var a=e.target.closest('a[href^="tel:"],[data-lang]');if(!a)return;if(a.dataset.lang)gtag('event','change_language',{language:a.dataset.lang});else gtag('event','click_to_call',{phone:a.getAttribute('href').slice(4)})});</script>`;

/** Подписи в разметке написаны по-русски; переводим их при сборке, чтобы страница сразу была на своём языке */
function translate(html, l) {
  if (l === 'ru') return html;
  const d = i18n.dictionary;
  const t = (s) => d[s]?.[l] ?? s;
  return html.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>)/).map((part) => /^<(script|style)/.test(part) ? part : part
    .replace(/>([^<]+)</g, (m, s) => '>' + s.replace(s.trim(), () => t(s.trim())) + '<')
    .replace(/\b(aria-label|alt|placeholder)="([^"]+)"/g, (m, a, s) => `${a}="${t(s)}"`)).join('');
}

for (const l of LANGS) for (const p of PAGES) {
  const file = `out/${l}/${p ? p + '/' : ''}index.html`;
  const c = content[l], sub = c.pages[p];
  const m = metas[l][p] || { title: 'Top Dog Club', description: metas[l][''].description };
  let h = translate(read(file), l);
  h = swap(h, /<html lang="\w+"/, `<html lang="${l}"`);
  h = swap(h, /<title>[^<]*<\/title>/, `<title>${esc(m.title)}</title>`);
  h = swap(h, /<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(m.description)}">`);
  h = swap(h, 'Армения, Армавирская область, Мердзаван, ул. Айгегорцнери, 65', c.address);
  h = h.replace(/((?:href|src)="(?:\.\.\/)+(?:styles\.css|i18n\.js|content\.js|app\.js))"/g, `$1?v=${v}"`);
  h = swap(h, /<script defer src="((?:\.\.\/)+)app\.js/, `<script defer src="${p ? '../../' : '../'}meta.js?v=${v}"></script><script defer src="${p ? '../../' : '../'}app.js`);
  h = swap(h, /(<script defer src="(?:\.\.\/)+app\.js\?v=\w+"><\/script>)/, h.match(/<script defer src="(?:\.\.\/)+app\.js\?v=\w+"><\/script>/)[0] + `<script defer src="${p ? '../../' : '../'}lazy.js?v=${v}"></script>`);
  // На главной заранее качаем горы первого экрана, а не картинку второго
  if (!p) h = swap(h, '<link rel="preload" as="image" href="../assets/walk/downhill.webp" fetchpriority="low">', '<link rel="preload" as="image" href="../assets/mountain.webp" fetchpriority="high">');
  // Главный текст — в HTML, чтобы его видели поиск и посетитель до запуска скриптов
  h = swap(h, /(<div class="hero-label">)[^<]*/, `<div class="hero-label">${c.kicker}`);
  h = swap(h, /(<div class="hero-label">[^<]*<\/div>)<h1>[\s\S]*?<\/h1>\s*<p>[\s\S]*?<\/p>/, `<div class="hero-label">${c.kicker}</div><h1>${c.headline}</h1>\n<p>${c.intro}</p>`);
  if (p) {
    h = swap(h, /<div id="home-top"( hidden)?>/, '<div id="home-top" hidden>');
    h = swap(h, /<div id="home-bottom"( hidden)?>/, '<div id="home-bottom" hidden>');
    h = swap(h, /<body id="top"[^>]*>/, '<body id="top" class="inner">');
  }
  if (sub) {
    h = swap(h, '<div id="page-top" hidden></div>', `<div id="page-top"><div class="wrap split"><div><h1>${sub.subtitle}</h1><p>${sub.lead}</p><strong>${sub.rate}</strong></div></div></div>`);
    h = swap(h, '<div id="inside"></div>', `<div id="inside">${sub.body}</div>`);
  }
  const head = [];
  if (p !== 'account') {
    head.push(`<link rel="canonical" href="${pageUrl(l, p)}">`);
    for (const x of LANGS) head.push(`<link rel="alternate" hreflang="${x}" href="${pageUrl(x, p)}">`);
    head.push(`<link rel="alternate" hreflang="x-default" href="${pageUrl('hy', p)}">`);
    const og = { type: 'website', url: pageUrl(l, p), site_name: 'Top Dog', title: m.title, description: m.description, locale: OG[l], image: `${SITE}/assets/og-${l}.jpg`, 'image:width': '1200', 'image:height': '630', 'image:alt': m.ogAlt };
    for (const k in og) head.push(`<meta property="og:${k}" content="${esc(og[k])}">`);
    head.push('<meta name="twitter:card" content="summary_large_image">', ld(business(l)));
    if (sub) head.push(ld(service(l, p)));
  }
  if (analytics) head.push(analytics);
  h = swap(h, '</head>', head.join('\n') + '\n</head>');
  write(file, h);
}

// Корень: сохранённый выбор языка → русский браузер → армянский. Метки рекламы (?utm…) сохраняются.
write('out/index.html', `<!doctype html>
<html lang="hy"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Top Dog</title>
<meta name="robots" content="noindex,follow"><link rel="canonical" href="${pageUrl('hy', '')}"><meta name="theme-color" content="#050505">
<noscript><meta http-equiv="refresh" content="0;url=/hy/"></noscript>
<script>(function(){var l;try{l=localStorage.getItem('topdog-language')}catch(e){}if(['hy','ru','en'].indexOf(l)<0)l=(navigator.languages||[navigator.language||'']).map(function(x){return String(x).slice(0,2).toLowerCase()}).find(function(x){return x==='hy'||x==='ru'})||'hy';location.replace('/'+l+'/'+location.search+location.hash)})()</script>
</head><body style="background:#050505"><a href="/hy/" style="color:#e9b872">Top Dog</a></body></html>
`);

write('out/404.html', `<!doctype html>
<html lang="hy"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Top Dog — 404</title><meta name="robots" content="noindex">
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;justify-items:center;gap:22px;padding:24px;box-sizing:border-box;background:#000;color:#f7f1e8;font:18px/1.5 system-ui,sans-serif;text-align:center}img{width:190px;height:auto}h1{font-size:26px;margin:0}p{margin:0;color:#e9b872}a{display:inline-block;margin:6px;padding:11px 20px;border:1px solid #e9b872;border-radius:10px;color:inherit;text-decoration:none}</style></head>
<body><img src="/assets/logo.webp" width="1774" height="887" alt="Top Dog"><h1>Էջը չի գտնվել</h1><p>Страница не найдена · Page not found</p><div><a href="/hy/">Հայերեն</a><a href="/ru/">Русский</a><a href="/en/">English</a></div></body></html>
`);

const today = new Date().toISOString().slice(0, 10);
write('out/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${PUBLIC.flatMap((p) => LANGS.map((l) => `<url><loc>${pageUrl(l, p)}</loc><lastmod>${today}</lastmod>${[...LANGS, 'x-default'].map((x) => `<xhtml:link rel="alternate" hreflang="${x}" href="${pageUrl(x === 'x-default' ? 'hy' : x, p)}"/>`).join('')}</url>`)).join('\n')}
</urlset>
`);
write('out/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`out/: ${LANGS.length * PAGES.length} страниц, версия ${v}, аналитика ${GA ? 'включена' : 'выключена'}`);
