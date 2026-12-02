'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useTransition } from 'react';
import { useRouter, usePathname } from '@/i18n/navigation';
import { routing, localeLabels, type Locale } from '@/i18n/routing';
import { trackEvent } from '@/lib/analytics';

export function LanguageSwitcher() {
  const t = useTranslations('common');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const change = (next: Locale) => {
    trackEvent({ name: 'change_language', params: { language: next } });
    startTransition(() => router.replace(pathname, { locale: next }));
  };

  return (
    <label className="language-control">
      <svg className="language-globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <ellipse cx="12" cy="12" rx="4" ry="9" />
        <path d="M3 12h18M5 6.5h14M5 17.5h14" />
      </svg>
      <select aria-label={t('languageAria')} value={locale} disabled={isPending} onChange={(e) => change(e.target.value as Locale)}>
        {routing.locales.map((l) => (
          <option key={l} value={l} lang={l}>
            {localeLabels[l]}
          </option>
        ))}
      </select>
    </label>
  );
}
