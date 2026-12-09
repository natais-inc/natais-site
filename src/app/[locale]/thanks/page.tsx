import type { Metadata } from 'next';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { site } from '@/content/site';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'thanks' });
  // Page de confirmation : elle ne doit pas apparaître dans Google.
  return { title: t('metaTitle'), robots: { index: false, follow: false } };
}

export default function ThanksPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const t = useTranslations('thanks');
  return (
    <div style={{ maxWidth: '40rem' }}>
      <span className="eyebrow">{t('eyebrow')}</span>
      <h1 style={{ margin: '.6rem 0' }}>{t('title')}</h1>
      <p className="lede">{t('lede')}</p>
      <ol className="nextsteps">
        <li>{t('s1')}</li>
        <li>{t('s2')}</li>
        <li>{t('s3')} <a href={`tel:${site.phoneHref}`}>{site.phone}</a>.</li>
      </ol>
      <p style={{ display: 'flex', gap: '.8rem', flexWrap: 'wrap', marginTop: '1.6rem' }}>
        <Link className="btn grad" href={`/${locale}/work`}>{t('workLink')}</Link>
        <Link className="btn ghost" href={`/${locale}/blog`}>{t('blogLink')}</Link>
      </p>
    </div>
  );
}
