# Top Dog — сайт top-dog.am

Next.js 16 (App Router) · TypeScript · next-intl (HY / RU / EN) · статический экспорт.
`npm run build` собирает готовый сайт в папку `out/` — её содержимое и заливается на хостинг.

## Быстрый старт

```bash
npm install
cp .env.example .env.local   # вписать NEXT_PUBLIC_GA_ID
npm run dev                  # http://localhost:3000/ru/
npm run check                # типы + eslint + сверка переводов
npm run build                # готовый сайт в out/
npm start                    # посмотреть out/ локально
```

## Адреса (15 страниц)

- `/hy/`, `/ru/`, `/en/` — главная на трёх языках
- `/{язык}/training/`, `/{язык}/hotel/`, `/{язык}/daycare/`, `/{язык}/grooming/` — страницы направлений: на них удобно вести рекламу
- `/` — переадресация по языку браузера (по умолчанию `ru`, меняется в `src/i18n/routing.ts`)
- `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` — генерируются при сборке

## Дизайн

Версия v2 (23.11.2026): Top Dog — комплекс, а не только гостиница. Чёрный / молочный / латунь,
шрифты Cormorant Garamond + Manrope, для армянского — Noto Serif/Sans Armenian (файлы в `public/fonts/`).
Все стили — `src/app/globals.css`. Фото — `public/assets/*-800.webp` и `*-1600.webp` (3:2).

## Где что менять

| Что | Где |
|---|---|
| Телефоны, WhatsApp, почта, адрес, карта, соцсети | `src/config/site.ts` — единственное место |
| Тексты, цены, вопросы-ответы | `messages/ru.json`, `messages/hy.json`, `messages/en.json` (ключи во всех трёх одинаковые — проверяет `npm run check`). `<em>…</em>` — курсивная часть заголовка |
| Title / description страниц | `messages/*.json` → `home.meta`, `pages.<направление>.meta` |
| Картинки для соцсетей (1200×630) | `public/assets/og-hy.jpg`, `og-ru.jpg`, `og-en.jpg` |

Факты для клиентов (цены, условия) сверяются с базой проекта: kb/01_КЛИЕНТАМ.md.

## Структура

```
src/
  app/                 [locale]/layout (lang, JSON-LD, GA), [locale]/page (главная),
                       [locale]/{training,hotel,daycare,grooming}/page, sitemap, robots, not-found
  content/             типы текстов и чтение messages на сервере
  components/
    PageShell.tsx      шапка, меню, контакты, подвал, нижняя панель на телефоне
    sections.tsx       блоки главной и общие: первый экран, направления, шаги, вопросы, призыв
    blocks.tsx         блоки направлений: цены, номера, абонементы
    DirectionPage.tsx  сборка страницы направления + её meta
    SiteInteractive.tsx  единственный клиентский компонент: меню, появление блоков, окна заявки, события GA
    layout.tsx, ui.tsx шапка/подвал/контакты, мелкие элементы
  config/site.ts       контакты и настройки
  lib/                 whatsapp.ts (текст сообщения), analytics.ts (события GA), seo.ts (meta, hreflang, JSON-LD)
messages/              тексты на трёх языках
```

Страницы рендерятся на сервере в готовый HTML; кнопки размечены `data-contact` / `data-callback` / `data-room`,
а `SiteInteractive` ловит нажатия — поэтому на странице почти нет JavaScript.

## Google Analytics 4

Задать `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX` (локально в `.env.local`, в GitHub — Settings → Secrets and variables → Actions → **Variables**).
Без ID аналитика не подключается. События: `generate_lead` (отправка формы в WhatsApp / запрос звонка), `click_to_call`, `open_service`, `select_room`, `change_language`.

## GitHub Actions → AWS Lightsail (`.github/workflows/deploy.yml`)

На каждый push/PR в `main`: `npm ci` → проверки → сборка → артефакт `site` (готовая папка `out/`).
На push в `main` — выкладка на сервер Lightsail через `rsync` по SSH и проверка, что `/ru/` отвечает 200.

**Сервер (один раз):** в браузерном SSH Lightsail выполнить `scripts/lightsail-setup.sh` (`sudo bash lightsail-setup.sh`).
Скрипт ставит nginx, создаёт `/var/www/top-dog`, пользователя `deploy` и SSH-ключ для GitHub, в конце печатает, что вписать в GitHub.

**GitHub → Settings → Secrets and variables → Actions:**

- Secrets: `LIGHTSAIL_HOST` (статический IP), `LIGHTSAIL_SSH_KEY` (приватный ключ из скрипта)
- Variables (необязательно): `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_SITE_URL`, `LIGHTSAIL_USER` (`deploy`), `LIGHTSAIL_WEB_ROOT` (`/var/www/top-dog`)

Без секретов шаг выкладки пропускается. Перезапуск вручную: Actions → Build & Deploy → Run workflow.

**HTTPS** — после того как DNS top-dog.am смотрит на IP сервера: открыть порт 443 в Lightsail (Networking → IPv4 Firewall) и на сервере
`sudo apt-get install -y certbot python3-certbot-nginx && sudo certbot --nginx -d top-dog.am -d www.top-dog.am`.

## Ручная заливка

Собрать (`npm run build`) и загрузить **содержимое** папки `out/` в корень сайта на хостинге (обычно `public_html/`).
Сервер должен отдавать `index.html` из папок — на обычном Apache/nginx-хостинге это работает по умолчанию.
