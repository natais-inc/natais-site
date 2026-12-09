import type { Metadata } from 'next';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import Reveal from '@/components/Reveal';
import SegmentGrid from '@/components/SegmentGrid';
import JsonLd from '@/components/JsonLd';
import { breadcrumbLd } from '@/content/structured';
import type { Locale } from '@/i18n';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'meta' });
  return { title: t('solutions'), description: t('solutionsDesc'), alternates: { canonical: `/${locale}/solutions`, languages: { en: '/en/solutions', fr: '/fr/solutions' } } };
}

export default function SolutionsPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const t = useTranslations('solutions');
  const nav = useTranslations('nav');
  return (
    <>
      <JsonLd data={breadcrumbLd(locale as Locale, [[nav('home'), ''], [nav('solutions'), '/solutions']])} />
      <div>
        <span className="eyebrow">{nav('solutions')}</span>
        <h1 style={{ margin: '.6rem 0' }}>{t('titleA')}<span className="grad">{t('titleGrad')}</span>.</h1>
        <p className="lede">{t('lede')}</p>
      </div>
      <SegmentGrid />
      <Reveal>
        <div className="band">
          <div>
            <h2>{t('unsureTitle')}</h2>
            <p style={{ marginTop: '.4rem' }}>{t('unsureLede')}</p>
          </div>
          <Link className="btn" href={`/${locale}/contact`}>{t('unsureButton')}</Link>
        </div>
      </Reveal>
    </>
  );
}
