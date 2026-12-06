import { isRequiredLocale } from '@les9/domain';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { SiteFooter } from '../../components/site-footer';
import { SiteHeader } from '../../components/site-header';
import { SITE_URL } from '../../lib/site';
import '../globals.css';

export function generateStaticParams() {
  return [{ locale: 'fr' }, { locale: 'nl' }];
}

export const dynamicParams = false;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Les Neufs',
    template: '%s · Les Neufs',
  },
  applicationName: 'Les Neufs',
  robots: { index: true, follow: true },
  icons: { icon: '/favicon.svg' },
};

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;
  if (!isRequiredLocale(locale)) {
    notFound();
  }

  return (
    <html lang={locale}>
      <body>
        <SiteHeader locale={locale} />
        {children}
        <SiteFooter locale={locale} />
      </body>
    </html>
  );
}
