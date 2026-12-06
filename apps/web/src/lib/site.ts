import type { Locale } from '@les9/domain';
import type { Metadata } from 'next';

export const SITE_URL = 'https://les9.laurentjans.be';

export function pageMeta(
  locale: Locale,
  slug: string,
  title: string,
  description: string,
): Metadata {
  const path = slug ? `/${locale}/${slug}/` : `/${locale}/`;
  const french = slug ? `${SITE_URL}/fr/${slug}/` : `${SITE_URL}/fr/`;
  const dutch = slug ? `${SITE_URL}/nl/${slug}/` : `${SITE_URL}/nl/`;
  const url = `${SITE_URL}${path}`;
  const fullTitle = slug ? `${title} · Les Neufs` : title;
  return {
    title: slug ? title : { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: {
        fr: french,
        nl: dutch,
        'x-default': french,
      },
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: 'Les Neufs',
      locale: locale === 'nl' ? 'nl_BE' : 'fr_BE',
      type: 'website',
      images: [{ url: '/logo.png', alt: 'Les Neufs' }],
    },
  };
}

export const PUBLIC_PAGES = [
  { slug: '', titleKey: 'nav.home' },
  { slug: 'manifeste', titleKey: 'nav.manifesto' },
  { slug: 'charte', titleKey: 'nav.charter' },
  { slug: 'feuille-de-route', titleKey: 'nav.roadmap' },
  { slug: 'faq', titleKey: 'nav.faq' },
  { slug: 'adherer', titleKey: 'nav.join' },
  { slug: 'confidentialite', titleKey: 'nav.privacy' },
  { slug: 'mentions-legales', titleKey: 'nav.legal' },
] as const;
