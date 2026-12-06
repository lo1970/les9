import type { MetadataRoute } from 'next';
import { PUBLIC_PAGES, SITE_URL } from '../lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['fr', 'nl'].flatMap((locale) =>
    PUBLIC_PAGES.map((page) => ({
      url: page.slug ? `${SITE_URL}/${locale}/${page.slug}/` : `${SITE_URL}/${locale}/`,
      changeFrequency: 'monthly' as const,
      priority: page.slug === '' ? 1 : 0.7,
    })),
  );
}
