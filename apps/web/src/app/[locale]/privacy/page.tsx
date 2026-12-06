import { isRequiredLocale } from '@les9/domain';
import type { Metadata } from 'next';
import { SITE_URL } from '../../../lib/site';
import PrivacyPolicyPage from '../confidentialite/page';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isRequiredLocale(locale)) {
    return {};
  }
  return {
    title: 'Confidentialité',
    robots: { index: false, follow: true },
    alternates: { canonical: `${SITE_URL}/${locale}/confidentialite/` },
  };
}

export default PrivacyPolicyPage;
