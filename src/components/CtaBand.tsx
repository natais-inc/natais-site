'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import type { Locale } from '@/i18n';

// Pages qui ont déjà leur propre appel à l'action, ou qui ne doivent pas en avoir.
const HIDDEN = [/^$/, /^\/contact/, /^\/thanks/, /^\/privacy/, /^\/solutions/, /^\/services$/];

export default function CtaBand({ locale }: { locale: Locale }) {
  const t = useTranslations('cta');
  const rest = (usePathname() || '/').replace(/^\/(en|fr)/, '').replace(/\/$/, '');
  if (HIDDEN.some((re) => re.test(rest))) return null;
  return (
    <div className="band">
      <div>
        <h2>{t('title')}</h2>
        <p style={{ marginTop: '.4rem' }}>{t('lede')}</p>
      </div>
      <Link className="btn" href={`/${locale}/contact`}>{t('button')}</Link>
    </div>
  );
}
