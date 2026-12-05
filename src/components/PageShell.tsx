import type { ReactNode } from 'react';
import type { Locale } from '@/i18n/routing';
import { SERVICE_IDS, type ServiceId, type SiteMessages } from '@/content/types';
import { Header, Footer, ContactSection, StickyCta, type PagePath } from './layout';
import { SiteInteractive } from './SiteInteractive';

interface Props {
  locale: Locale;
  m: SiteMessages;
  path: PagePath;
  /** Какая услуга подставится в форму по кнопкам «Связаться» на этой странице */
  topic: ServiceId | 'general';
  children: ReactNode;
}

/** Общая рамка страницы: шапка, меню, контакты, подвал, нижняя панель на телефоне и окна заявки */
export function PageShell({ locale, m, path, topic, children }: Props) {
  const c = m.common;
  return (
    <>
      <a className="skip" href="#main">
        {c.skip}
      </a>
      <Header locale={locale} c={c} path={path} service={topic} />
      <main id="main">
        {children}
        <ContactSection c={c} service={topic} />
      </main>
      <Footer locale={locale} c={c} services={m.services} />
      <StickyCta c={c} service={topic} />
      <SiteInteractive
        form={m.form}
        close={c.close}
        services={SERVICE_IDS.map((id) => ({ id, name: m.services[id].name }))}
        rooms={m.pages.hotel.rooms.items.map((r) => r.name)}
      />
    </>
  );
}
