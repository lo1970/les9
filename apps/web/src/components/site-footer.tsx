import type { Locale } from '@les9/domain';
import { translate } from '@les9/i18n';
import Link from 'next/link';
import { loadDossier } from '../content/dossier';

export function SiteFooter({ locale }: { locale: Locale }) {
  const { slogan } = loadDossier();
  return (
    <footer className="site-footer">
      <p className="footer-name">{translate(locale, 'app.name')}</p>
      <p lang="fr">{slogan}</p>
      <nav aria-label={translate(locale, 'nav.legal')}>
        <Link href={`/${locale}/confidentialite`}>
          {translate(locale, 'nav.privacy')}
        </Link>
        <Link href={`/${locale}/mentions-legales`}>{translate(locale, 'nav.legal')}</Link>
      </nav>
      <p>{translate(locale, 'footer.private')}</p>
    </footer>
  );
}
