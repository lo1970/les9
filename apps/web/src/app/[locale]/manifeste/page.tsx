import { isRequiredLocale } from '@les9/domain';
import { translate } from '@les9/i18n';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SourcePage } from '../../../components/source-page';
import { firstSentence, loadDossier } from '../../../content/dossier';
import { Prose } from '../../../content/prose';
import { pageMeta } from '../../../lib/site';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isRequiredLocale(locale)) {
    return {};
  }
  const dossier = loadDossier();
  return pageMeta(
    locale,
    'manifeste',
    translate(locale, 'nav.manifesto'),
    firstSentence(dossier.manifesto),
  );
}

export default async function ManifestoPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isRequiredLocale(locale)) {
    notFound();
  }
  return (
    <SourcePage locale={locale}>
      <h1>{translate('fr', 'nav.manifesto')}</h1>
      <Prose blocks={loadDossier().manifesto} />
    </SourcePage>
  );
}
