import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { useTranslations } from 'next-intl';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import ProductCards from '@/components/ProductCards';
import ClientWork from '@/components/ClientWork';
import JsonLd from '@/components/JsonLd';
import { breadcrumbLd } from '@/content/structured';
import type { Locale } from '@/i18n';


export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'meta' });
  return pageMeta({ locale, path: '/work', title: t('workSeo'), description: t('workDesc') });
}


export default function WorkPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const t = useTranslations('products');
  const nav = useTranslations('nav');
  return (
    <>
      <JsonLd data={breadcrumbLd(locale as Locale, [[nav('home'), ''], [nav('work'), '/work']])} />
      <div>
        <span className="eyebrow">{nav('work')}</span>
        <h1 style={{ margin: '.6rem 0' }}>{t('pageTitleA')}<span className="grad">{t('pageTitleGrad')}</span>.</h1>
        <p className="lede">{t('pageLede')}</p>
      </div>
      <ProductCards />
      <ClientWork />
      <section aria-labelledby="napeca-support" style={{ marginTop: '3rem' }}>
        <span className="eyebrow">{locale === 'fr' ? 'Accompagnement numérique' : 'Digital support'}</span>
        <h2 id="napeca-support" style={{ margin: '.6rem 0' }}>NAPECA</h2>
        <p className="lede">
          {locale === 'fr'
            ? 'NATAIS accompagne NAPECA dans la gestion technique et les mises à jour de son site, ainsi que dans l’amélioration de sa visibilité en ligne.'
            : 'NATAIS provides technical support for the NAPECA website, helping with site updates and online visibility.'}
        </p>
        <a href="https://www.napeca.ca/">{locale === 'fr' ? 'Consulter le site de NAPECA' : 'Visit the NAPECA website'} →</a>
      </section>
    </>
  );
}

