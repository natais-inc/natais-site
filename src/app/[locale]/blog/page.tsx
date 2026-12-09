import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { useTranslations } from 'next-intl';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import PostCard from '@/components/PostCard';
import { allPostsSorted } from '@/content/posts';
import type { Locale } from '@/i18n';
import JsonLd from '@/components/JsonLd';
import { breadcrumbLd } from '@/content/structured';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'meta' });
  return pageMeta({ locale, path: '/blog', title: t('blogSeo'), description: t('blogDesc') });
}

export default function BlogPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const nav = useTranslations('nav');
  const t = useTranslations('blog');
  return (
    <>
      <JsonLd data={breadcrumbLd(locale as Locale, [[nav('home'), ''], [nav('blog'), '/blog']])} />
      <div>
        <span className="eyebrow">Blog</span>
        <h1 style={{ margin: '.6rem 0' }}>{t('titleA')}<span className="grad">{t('titleGrad')}</span>.</h1>
        <p className="lede">{t('lede')}</p>
      </div>
      <div className="posts">
        {allPostsSorted().map((p) => <PostCard key={p.slug} post={p} locale={locale as Locale} />)}
      </div>
    </>
  );
}
