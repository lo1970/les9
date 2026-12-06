import { isRequiredLocale } from '@les9/domain';
import { translate } from '@les9/i18n';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SourcePage } from '../../components/source-page';
import { loadDossier } from '../../content/dossier';
import { Prose } from '../../content/prose';
import { pageMeta } from '../../lib/site';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isRequiredLocale(locale)) {
    return {};
  }
  return pageMeta(locale, '', 'Les Neufs', loadDossier().slogan);
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  if (!isRequiredLocale(locale)) {
    notFound();
  }
  const dossier = loadDossier();

  return (
    <SourcePage locale={locale}>
      <header className="hero">
        <h1>Les Neufs</h1>
        <p className="slogan">{dossier.slogan}</p>
      </header>
      <section className="block">
        <h2>{translate('fr', 'home.short')}</h2>
        <Prose blocks={dossier.short} />
        <p>
          <Link className="cta" href={`/${locale}/adherer`}>
            {translate('fr', 'nav.join')}
          </Link>
        </p>
      </section>
      <figure className="reserved">
        <figcaption>{translate('fr', 'home.reserved')}</figcaption>
      </figure>
      <section className="block">
        <h2>{translate('fr', 'home.principles')}</h2>
        <ol className="index">
          {dossier.articles.map((article) => (
            <li key={article.id}>
              <Link href={`/${locale}/charte#${article.id}`}>
                {`Article ${article.id.replace('article-', '')} — ${article.title}`}
              </Link>
            </li>
          ))}
        </ol>
      </section>
      <section className="block">
        <h2>{translate('fr', 'home.works')}</h2>
        <ol className="cards">
          {dossier.chantiers.map((chantier) => (
            <li key={chantier.id}>
              <Link href={`/${locale}/feuille-de-route#${chantier.id}`}>
                <strong>{chantier.name}</strong>
                <span>{chantier.goal}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </SourcePage>
  );
}
