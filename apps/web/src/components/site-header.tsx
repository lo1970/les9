import type { Locale } from '@les9/domain';
import { translate } from '@les9/i18n';
import Link from 'next/link';
import { LanguageSwitcher } from './language-switcher';

const LINKS = [
  { slug: '', key: 'nav.home' },
  { slug: '/manifeste', key: 'nav.manifesto' },
  { slug: '/charte', key: 'nav.charter' },
  { slug: '/feuille-de-route', key: 'nav.roadmap' },
  { slug: '/faq', key: 'nav.faq' },
] as const;

export function SiteHeader({ locale }: { locale: Locale }) {
  return (
    <header className="topbar">
      <a className="skip" href="#contenu">
        {translate(locale, 'nav.skip')}
      </a>
      <div className="topbar-inner">
        <Link className="brand" href={`/${locale}`}>
          <img src="/logo.svg" alt={translate(locale, 'app.name')} />
        </Link>
        <Link className="cta" href={`/${locale}/adherer`}>
          {translate(locale, 'nav.join')}
        </Link>
        <LanguageSwitcher locale={locale} />
        <nav className="nav-pages" aria-label={translate(locale, 'nav.label')}>
          {LINKS.map((link) => (
            <Link key={link.key} href={`/${locale}${link.slug}`}>
              {translate(locale, link.key)}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
