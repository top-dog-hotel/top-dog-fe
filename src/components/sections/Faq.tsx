import { useTranslations } from 'next-intl';
import { rooms, ROOM_ORDER_ASC } from '@/data/rooms';

function FaqItem({ question, children }: { question: string; children: React.ReactNode }) {
  return (
    <details>
      <summary>
        {question}
        <span aria-hidden="true">+</span>
      </summary>
      {children}
    </details>
  );
}

const roomAnswerKey = { standard: 'a2standard', comfort: 'a2comfort', vip: 'a2vip' } as const;

export function Faq() {
  const t = useTranslations('faq');
  return (
    <section className="faq wrap">
      <div>
        <p className="eyebrow">{t('eyebrow')}</p>
        <h2>
          {t('heading')} <br />
          <em>{t('headingEm')}</em>
        </h2>
      </div>
      <div className="faq-list">
        <FaqItem question={t('q1')}>
          <p>{t('a1')}</p>
        </FaqItem>
        <FaqItem question={t('q2')}>
          <p>{t('a2all')}</p>
          {ROOM_ORDER_ASC.map((id) => (
            <p key={id}>
              <strong>{rooms[id].name}</strong> <br />
              {t(roomAnswerKey[id])}
            </p>
          ))}
        </FaqItem>
        <FaqItem question={t('q3')}>
          <p>{t('a3')}</p>
        </FaqItem>
        <FaqItem question={t('q4')}>
          <p>{t('a4')}</p>
        </FaqItem>
      </div>
    </section>
  );
}
