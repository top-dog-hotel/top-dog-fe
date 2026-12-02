import { useTranslations } from 'next-intl';
import { SERVICE_IDS } from '@/data/services';
import { ServiceCard } from './ServiceCard';

export function Services() {
  const t = useTranslations('services');
  return (
    <section className="directions wrap section" id="directions">
      <div className="section-heading">
        <div>
          <h2>
            {t('heading')} <br />
            <em>{t('headingEm')}</em>
          </h2>
        </div>
      </div>
      <div className="service-grid">
        {SERVICE_IDS.map((id) => (
          <ServiceCard key={id} id={id} />
        ))}
      </div>
    </section>
  );
}
