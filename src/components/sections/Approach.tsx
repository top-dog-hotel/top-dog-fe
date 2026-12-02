import { useTranslations } from 'next-intl';

interface Step {
  title: string;
  text: string;
}

export function Approach() {
  const t = useTranslations('approach');
  const steps = t.raw('steps') as Step[];
  return (
    <section className="approach wrap section" id="approach">
      <div className="section-heading">
        <div>
          <h2>
            {t('heading')} <br />
            <em>{t('headingEm')}</em>
          </h2>
        </div>
      </div>
      <div className="steps">
        {steps.map((s, i) => (
          <article key={s.title}>
            <span className="step-number">{String(i + 1).padStart(2, '0')}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
