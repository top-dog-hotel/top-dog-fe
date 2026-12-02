import { useTranslations } from 'next-intl';
import { siteConfig } from '@/config/site';
import { SocialIcon } from '@/components/ui/SocialIcon';

export function SocialLinks() {
  const t = useTranslations('common');
  return (
    <nav className="social-links" aria-label={t('socialAria')}>
      {siteConfig.social.map((s) => (
        <a key={s.id} className={`social ${s.id}`} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
          <SocialIcon id={s.id} />
        </a>
      ))}
    </nav>
  );
}
