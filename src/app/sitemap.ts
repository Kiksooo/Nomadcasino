import { MetadataRoute } from 'next';
import { locales } from '@/i18n/config';
import { getAllArticleSlugs } from '@/data/articles';

const baseUrl = 'https://nomadcasinokz.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/casinos', '/bonuses', '/slots', '/guides', '/articles', '/privacy', '/terms', '/responsible'];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const route of routes) {
      entries.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: route === '' ? 'daily' : route === '/articles' ? 'daily' : 'weekly',
        priority: route === '' ? 1 : route === '/articles' ? 0.9 : 0.8,
        alternates: {
          languages: Object.fromEntries(
            locales.map((l) => [l, `${baseUrl}/${l}${route}`])
          ),
        },
      });
    }

    // Article pages
    for (const slug of getAllArticleSlugs()) {
      entries.push({
        url: `${baseUrl}/${locale}/articles/${slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.7,
        alternates: {
          languages: Object.fromEntries(
            locales.map((l) => [l, `${baseUrl}/${l}/articles/${slug}`])
          ),
        },
      });
    }
  }

  return entries;
}
