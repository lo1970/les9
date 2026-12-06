import type { Locale } from '@les9/domain';
import { translate } from '@les9/i18n';
import type { ReactNode } from 'react';

export function SourcePage({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return (
    <main id="contenu">
      {locale === 'nl' ? (
        <p className="notice" lang="nl">
          {translate('nl', 'notice.pending')}
        </p>
      ) : null}
      <article lang="fr">{children}</article>
    </main>
  );
}
