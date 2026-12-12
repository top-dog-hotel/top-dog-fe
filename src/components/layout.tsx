import { siteConfig, primaryPhone } from '@/config/site';
import { routing, type Locale } from '@/i18n/routing';
import { href } from '@/content';
import { DIRECTION_IDS, EXTRA_IDS, type CommonText, type ServiceId, type ServiceText } from '@/content/types';
import { Rich } from './ui';

/** Короткие подписи языков в шапке — всегда на своём языке */
const LANG_SHORT: Record<Locale, string> = { hy: 'ՀԱՅ', ru: 'РУС', en: 'ENG' };

/** Путь страницы без языка: '' — главная, 'hotel' — гостиница */
export type PagePath = '' | (typeof DIRECTION_IDS)[number] | 'gallery';

interface ChromeProps {
  locale: Locale;
  c: CommonText;
  path: PagePath;
}

function Langs({ locale, c, path }: ChromeProps) {
  return (
    <div className="langs" aria-label={c.langLabel}>
      {routing.locales.map((l) => (
        <a key={l} href={href(l, path)} hrefLang={l} lang={l} aria-current={l === locale ? 'true' : undefined}>
          {LANG_SHORT[l]}
        </a>
      ))}
    </div>
  );
}

const Logo = ({ lazy }: { lazy?: boolean }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/assets/top-dog-logo-white.webp" width={1054} height={673} alt="Top Dog" loading={lazy ? 'lazy' : undefined} />
);

export function Header(props: ChromeProps & { service: ServiceId | 'general' }) {
  const { locale, c, service } = props;
  return (
    <>
      <header className="header">
        <div className="header-inner">
          <a className="brand" href={href(locale)} aria-label="Top Dog">
            <Logo />
            <span className="brand-fed">{c.federation}</span>
          </a>
          <nav className="nav" aria-label={c.navLabel}>
            {DIRECTION_IDS.map((id) => (
              <a key={id} href={href(locale, id)} aria-current={props.path === id ? 'page' : undefined}>
                {c.nav[id]}
              </a>
            ))}
            <a href={href(locale, 'gallery')} aria-current={props.path === 'gallery' ? 'page' : undefined}>
              {c.nav.gallery}
            </a>
            <a href="#contact">{c.nav.contact}</a>
          </nav>
          <Langs {...props} />
          <button className="btn btn-primary" data-contact={service}>
            {c.contactBtn}
          </button>
          <button className="burger" aria-label={c.menu} aria-expanded="false" aria-controls="mobile-menu">
            <span></span>
            <span></span>
          </button>
        </div>
      </header>
      <div className="mobile-menu" id="mobile-menu">
        <nav aria-label={c.menuLabel}>
          <a href={href(locale)}>{c.nav.home}</a>
          {DIRECTION_IDS.map((id) => (
            <a key={id} href={href(locale, id)}>
              {c.nav[id]}
            </a>
          ))}
          <a href={href(locale, 'gallery')}>{c.nav.gallery}</a>
          <a href="#contact">{c.nav.contact}</a>
        </nav>
        <div className="mm-foot">
          <a className="mm-phone" href={`tel:${primaryPhone.tel}`} data-place="menu">
            {primaryPhone.display}
          </a>
          <button className="btn btn-primary btn-full" data-contact={service}>
            {c.whatsapp}
          </button>
          <Langs {...props} />
        </div>
      </div>
    </>
  );
}

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  whatsapp: (
    <svg viewBox="0 0 24 24">
      <path d="M20 11.6a8 8 0 0 1-11.8 7L4 20l1.4-4.1A8 8 0 1 1 20 11.6Z" />
      <path d="M9 8.5c0 3.3 2.7 6 6 6l.9-1.6-2.2-1-1 .9c-1-.4-1.8-1.2-2.2-2.2l.9-1-1-2.2Z" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".6" />
    </svg>
  ),
  facebook: (
    <svg viewBox="0 0 24 24">
      <path d="M14 21v-8h3l.5-3.5H14V7.6c0-1 .4-1.8 1.9-1.8H18V2.7c-.5-.1-1.6-.2-2.9-.2-2.9 0-4.6 1.7-4.6 4.8v2.2H7.5V13h3v8" />
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24">
      <rect x="2.5" y="5" width="19" height="14" rx="4" />
      <path d="m10 9 5 3-5 3Z" />
    </svg>
  ),
};

/** Блок «Давайте познакомимся» с адресом, телефонами и соцсетями */
export function ContactSection({ c, service }: { c: CommonText; service: ServiceId | 'general' }) {
  return (
    <section className="section contact" id="contact">
      <div className="wrap contact-grid">
        <div className="reveal">
          <span className="eyebrow">{c.contactSection.eyebrow}</span>
          <h2 className="h-l">
            <Rich text={c.contactSection.title} />
          </h2>
          {c.contactSection.lead ? <p className="lead">{c.contactSection.lead}</p> : null}
          <div className="contact-actions">
            <button className="btn btn-primary" data-contact={service}>
              {c.whatsapp}
            </button>
            <button className="btn btn-ghost" data-callback="">
              {c.callback}
            </button>
          </div>
        </div>
        <div className="contact-card reveal">
          <div>
            <p className="cc-label">{c.address.label}</p>
            <p className="cc-text">
              <Rich text={c.address.lines} />
            </p>
            <a className="link cc-map" href={siteConfig.mapUrl} target="_blank" rel="noopener">
              {c.address.map}
            </a>
          </div>
          <div>
            <p className="cc-label">{c.phonesLabel}</p>
            <p className="cc-big">
              {siteConfig.phones.map((p) => (
                <span key={p.tel}>
                  <a href={`tel:${p.tel}`} data-place="contact">
                    {p.display}
                  </a>
                  <br />
                </span>
              ))}
            </p>
          </div>
          {siteConfig.email ? (
            <div>
              <p className="cc-label">{c.emailLabel}</p>
              <p className="cc-text">
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </p>
            </div>
          ) : null}
          <div>
            <p className="cc-label">{c.socialLabel}</p>
            <p className="cc-text">
              <a href={siteConfig.social.find((x) => x.id === 'instagram')!.href} target="_blank" rel="noopener">
                Instagram @top_dog.am
              </a>
            </p>
            <div className="socials">
              {siteConfig.social.map((s) => (
                <a key={s.id} href={s.href} target="_blank" rel="noopener" aria-label={s.label}>
                  {SOCIAL_ICONS[s.id]}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer({ locale, c, services }: { locale: Locale; c: CommonText; services: Record<ServiceId, ServiceText> }) {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Logo lazy />
            <p className="slogan">{c.slogan}</p>
          </div>
          <div>
            <h4>{c.footer.directions}</h4>
            <ul>
              {DIRECTION_IDS.map((id) => (
                <li key={id}>
                  <a href={href(locale, id)}>{services[id].name}</a>
                </li>
              ))}
              <li>
                <a href={href(locale, 'gallery')}>{c.nav.gallery}</a>
              </li>
            </ul>
          </div>
          <div>
            <h4>{c.footer.also}</h4>
            <ul>
              {EXTRA_IDS.map((id) => (
                <li key={id}>
                  <a href={`${href(locale)}#more`}>{services[id].name}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>{c.footer.contacts}</h4>
            <ul>
              {siteConfig.phones.map((p) => (
                <li key={p.tel}>
                  <a href={`tel:${p.tel}`} data-place="footer">
                    {p.display}
                  </a>
                </li>
              ))}
              {siteConfig.email ? (
                <li>
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                </li>
              ) : null}
              <li>
                <a href={siteConfig.social.find((x) => x.id === 'instagram')!.href} target="_blank" rel="noopener">
                  Instagram @top_dog.am
                </a>
              </li>
              <li>
                <a href={siteConfig.mapUrl} target="_blank" rel="noopener">
                  {c.address.short}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {c.rights}
          </span>
          <span>top-dog.am</span>
        </div>
      </div>
    </footer>
  );
}

export function StickyCta({ c, service }: { c: CommonText; service: ServiceId | 'general' }) {
  return (
    <div className="sticky-cta">
      <a className="btn btn-ghost" href={`tel:${primaryPhone.tel}`} data-place="sticky">
        {c.call}
      </a>
      <button className="btn btn-primary" data-contact={service}>
        {c.whatsapp}
      </button>
    </div>
  );
}
