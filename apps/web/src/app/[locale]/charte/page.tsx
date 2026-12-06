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
    'charte',
    translate(locale, 'nav.charter'),
    firstSentence(dossier.charter),
  );
}

export default async function CharterPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isRequiredLocale(locale)) {
    notFound();
  }
  return (
    <SourcePage locale={locale}>
      <h1>Charte des valeurs</h1>
      <Prose blocks={loadDossier().charter} />
    </SourcePage>
  );
}
