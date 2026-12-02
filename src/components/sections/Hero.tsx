import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { ContactButton } from '@/components/ui/ContactButton';
import { LineBreaks } from '@/components/ui/LineBreaks';

export function Hero() {
  const t = useTranslations('hero');
  return (
    <section className="hero wrap">
      <div className="hero-copy">
        <h1>
          <LineBreaks lines={t.raw('titleLines') as string[]} trailingBreak />
          <em>{t('titleEm')}</em>
        </h1>
        <p className="hero-description">
          <LineBreaks lines={t.raw('descriptionLines') as string[]} />
        </p>
        <div className="hero-actions">
          <a className="button" href="#directions">
            {t('choose')}
          </a>
          <ContactButton className="text-button">{t('help')}</ContactButton>
        </div>
      </div>
      <div className="hero-art">
        <Image src="/assets/hero-mountain-dog-red-collar.webp" width={960} height={1280} alt={t('imageAlt')} priority sizes="(max-width: 900px) 100vw, 50vw" />
      </div>
    </section>
  );
}
