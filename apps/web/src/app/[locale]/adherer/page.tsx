import { isRequiredLocale } from '@les9/domain';
import { translate } from '@les9/i18n';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { JoinForm } from '../../../components/join-form';
import { loadDossier } from '../../../content/dossier';
import { pageMeta } from '../../../lib/site';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isRequiredLocale(locale)) {
    return {};
  }
  return pageMeta(
    locale,
    'adherer',
    translate(locale, 'nav.join'),
    translate(locale, 'join.lead'),
  );
}

export default async function JoinPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isRequiredLocale(locale)) {
    notFound();
  }
  const groups = loadDossier().chantiers.map((chantier) => chantier.name);
  return (
    <main id="contenu">
      {locale === 'nl' ? (
        <p className="notice" lang="nl">
          {translate('nl', 'notice.pending')}
        </p>
      ) : null}
      <h1>{translate(locale, 'nav.join')}</h1>
      <p className="lead">{translate(locale, 'join.lead')}</p>
      <JoinForm locale={locale} groups={groups} />
    </main>
  );
}
