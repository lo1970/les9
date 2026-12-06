import { isRequiredLocale } from '@les9/domain';
import { translate } from '@les9/i18n';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SourcePage } from '../../../components/source-page';
import { loadDossier } from '../../../content/dossier';
import { Prose } from '../../../content/prose';
import { pageMeta } from '../../../lib/site';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isRequiredLocale(locale)) {
    return {};
  }
  const dossier = loadDossier();
  const first = dossier.themes[0]?.items[0]?.question ?? translate(locale, 'nav.faq');
  return pageMeta(locale, 'faq', translate(locale, 'nav.faq'), first);
}

export default async function FaqPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isRequiredLocale(locale)) {
    notFound();
  }
  const themes = loadDossier().themes;
  return (
    <SourcePage locale={locale}>
      <h1>{translate('fr', 'nav.faq')}</h1>
      {themes.map((theme) => (
        <section key={theme.title} className="block">
          <h2>{theme.title}</h2>
          {theme.items.map((item) => (
            <details key={item.question} className="faq-item">
              <summary>{item.question}</summary>
              <Prose blocks={item.answer} />
            </details>
          ))}
        </section>
      ))}
    </SourcePage>
  );
}
