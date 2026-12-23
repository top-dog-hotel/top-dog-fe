import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { pageUrl } from '@/lib/seo';
import { DIRECTION_IDS } from '@/content/types';

export const dynamic = 'force-static';

/** Главная, 4 направления и галерея на трёх языках — 18 адресов, у каждого ссылки на другие языки */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', ...DIRECTION_IDS, 'gallery'];
  return paths.flatMap((path) => {
    const languages: Record<string, string> = Object.fromEntries(routing.locales.map((l) => [l, pageUrl(l, path)]));
    languages['x-default'] = pageUrl(routing.defaultLocale, path);
    return routing.locales.map((locale) => ({
      url: pageUrl(locale, path),
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: path === '' ? (locale === routing.defaultLocale ? 1 : 0.9) : 0.8,
      alternates: { languages },
    }));
  });
}
