import { useTranslations } from 'next-intl';
import { primaryPhone } from '@/config/site';
import { ContactButton } from '@/components/ui/ContactButton';
import { PhoneLink } from '@/components/ui/PhoneLink';

export function MobileContactBar() {
  const t = useTranslations('common');
  return (
    <div className="mobile-contact">
      <PhoneLink phone={primaryPhone} place="mobile_bar" ariaLabel={t('callAria')}>
        {t('call')}
      </PhoneLink>
      <ContactButton className="">{t('whatsapp')}</ContactButton>
    </div>
  );
}
