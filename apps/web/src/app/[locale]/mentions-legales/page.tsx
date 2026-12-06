import { isRequiredLocale } from '@les9/domain';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { legalCopy } from '../../../content/legal';
import { pageMeta } from '../../../lib/site';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isRequiredLocale(locale)) {
    return {};
  }
  const copy = legalCopy(locale);
  return pageMeta(locale, 'mentions-legales', copy.legalTitle, copy.legalLead);
}

export default async function LegalNoticePage({ params }: PageProps) {
  const { locale } = await params;
  if (!isRequiredLocale(locale)) {
    notFound();
  }
  const copy = legalCopy(locale);
  return (
    <main id="contenu" className="prose legal">
      <h1>{copy.legalTitle}</h1>
      <p className="placeholder-lead">{copy.legalLead}</p>
      {copy.legal.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ))}
    </main>
  );
}
