'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import type { Locale } from '@/i18n';
import { translateSolutionPath } from '@/content/segments';

const ITEMS = [
  { href: '', key: 'home' },
  { href: '/work', key: 'work' },
  { href: '/solutions', key: 'solutions' },
  { href: '/services', key: 'services' },
  { href: '/blog', key: 'blog' },
  { href: '/about', key: 'about' },
  { href: '/contact', key: 'contact' },
] as const;

export default function Header({ locale }: { locale: Locale }) {
  const t = useTranslations('nav');
  const pathname = usePathname() || '/';
  const rest = pathname.replace(/^\/(en|fr)/, '') || '';
  const [open, setOpen] = useState(false);

  // Sur téléphone, le menu se referme quand on change de page ou qu'on appuie sur Échap.
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="top">
      <div className="topbar">
        <Link className="brand" href={`/${locale}`}>
          <svg width="36" height="36" viewBox="0 0 40 40" aria-hidden="true">
            <defs>
              <linearGradient id="lg" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="var(--teal)" />
                <stop offset="100%" stopColor="var(--indigo)" />
              </linearGradient>
            </defs>
            <rect width="40" height="40" rx="10" fill="url(#lg)" />
            <path d="M12 28V12l16 16V12" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="28" cy="12" r="2.8" fill="var(--gold)" />
          </svg>
          <span>
            <span className="wm">NATAIS</span>
            <span className="sub">North American Technologies &amp; AI Solutions</span>
          </span>
        </Link>
        <button
          type="button"
          className="menubtn"
          aria-expanded={open}
          aria-controls="mainnav"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            {open
              ? <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              : <path d="M3 5.5h14M3 10h14M3 14.5h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />}
          </svg>
          <span>{open ? t('close') : t('menu')}</span>
        </button>
        <nav id="mainnav" className={open ? 'main open' : 'main'}>
          {ITEMS.map((it) => {
            const href = `/${locale}${it.href}`;
            const active = it.href === '' ? rest === '' : rest.startsWith(it.href);
            return (
              <Link key={it.key} href={href} className={it.key === 'contact' ? 'navcta' : undefined} aria-current={active ? 'page' : undefined}>
                {t(it.key)}
              </Link>
            );
          })}
          <span className="langtoggle">
            <Link href={`/en${translateSolutionPath(rest, 'en')}`} aria-current={locale === 'en' ? 'true' : undefined} hrefLang="en">EN</Link>
            <Link href={`/fr${translateSolutionPath(rest, 'fr')}`} aria-current={locale === 'fr' ? 'true' : undefined} hrefLang="fr">FR</Link>
          </span>
        </nav>
      </div>
    </header>
  );
}
