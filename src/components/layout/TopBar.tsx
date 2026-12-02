import { siteConfig } from '@/config/site';
import { PhoneLink } from '@/components/ui/PhoneLink';
import { SocialLinks } from './SocialLinks';
import { LanguageSwitcher } from './LanguageSwitcher';

export function TopBar() {
  return (
    <div className="topbar">
      <div className="topbar-inner">
        <div className="topbar-contacts">
          {siteConfig.phones.map((p) => (
            <PhoneLink key={p.tel} phone={p} place="topbar">
              <span aria-hidden="true">☎</span> {p.display}
            </PhoneLink>
          ))}
          {siteConfig.email ? (
            <a href={`mailto:${siteConfig.email}`}>
              <span aria-hidden="true">✉</span> {siteConfig.email}
            </a>
          ) : null}
        </div>
        <SocialLinks />
        <LanguageSwitcher />
      </div>
    </div>
  );
}
