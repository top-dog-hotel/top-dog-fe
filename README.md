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

## Адреса

- `/hy/`, `/ru/`, `/en/` — три языковые версии
- `/` — переадресация по языку браузера (по умолчанию `ru`, меняется в `src/i18n/routing.ts`)
- `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` — генерируются при сборке

## Где что менять

| Что | Где |
|---|---|
| Телефоны, WhatsApp, почта, адрес, соцсети | `src/config/site.ts` — единственное место |
| Тексты сайта | `messages/ru.json`, `messages/hy.json`, `messages/en.json` (ключи во всех трёх одинаковые — проверяет `npm run check`) |
| Title / description / OG | `messages/*.json` → `meta` |
| Направления (список, картинки) | `src/data/services.ts` + тексты в `messages` → `services.items` |
| Номера гостиницы | `src/data/rooms.ts` |
| Картинка для соцсетей (1200×630) | `public/og-image.jpg` |

## Структура

```
src/
  app/                 маршруты: [locale]/layout (meta, hreflang, JSON-LD, GA), [locale]/page, sitemap, robots
  components/
    layout/            TopBar, Header, MobileMenu, LanguageSwitcher, Footer, MobileContactBar
    sections/          Hero, Services, ServiceCard, Hotel, Approach, Faq, Contact
    dialogs/           DialogContext (состояние), DialogHost + по компоненту на каждое окно
    ui/                Modal, ContactButton, PhoneLink, иконки
    analytics/, seo/   Google Analytics 4, JSON-LD
  config/site.ts       контакты и настройки
  data/                направления и номера
  lib/                 whatsapp.ts (сборка сообщения), analytics.ts (события GA), seo.ts
  i18n/                next-intl: routing, request, navigation
messages/              переводы
```

Принципы: каждый компонент отвечает за одно (S); новое направление/окно добавляется данными и новым компонентом без правки существующих (O); компоненты зависят от абстракций — `useDialogs()`, `trackEvent()`, `siteConfig` — а не от конкретной реализации (D).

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
