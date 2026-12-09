import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import Reveal from '@/components/Reveal';
import { segments, getSegment } from '@/content/segments';
import { locales, type Locale } from '@/i18n';
import { site } from '@/content/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => segments.map((s) => ({ locale, slug: s.slug[locale] })));
}

export async function generateMetadata({ params }: { params: { locale: string; slug: string } }): Promise<Metadata> {
  const l = params.locale as Locale;
  const seg = getSegment(l, params.slug);
  if (!seg) return {};
  const path = `/${l}/solutions/${seg.slug[l]}`;
  return {
    title: seg.metaTitle[l],
    description: seg.metaDesc[l],
    alternates: {
      canonical: path,
      languages: { en: `/en/solutions/${seg.slug.en}`, fr: `/fr/solutions/${seg.slug.fr}` },
    },
    openGraph: { type: 'website', title: seg.metaTitle[l], description: seg.metaDesc[l], url: path, siteName: 'NATAIS', locale: l === 'fr' ? 'fr_CA' : 'en_CA', images: [`/${l}/opengraph-image`] },
    twitter: { card: 'summary_large_image', title: seg.metaTitle[l], description: seg.metaDesc[l], images: [`/${l}/opengraph-image`] },
  };
}

export default async function SegmentPage({ params }: { params: { locale: string; slug: string } }) {
  unstable_setRequestLocale(params.locale);
  const l = params.locale as Locale;
  const seg = getSegment(l, params.slug);
  if (!seg) notFound();
  const t = await getTranslations({ locale: l, namespace: 'solutions' });
  const nav = await getTranslations({ locale: l, namespace: 'nav' });
  const url = `${site.url}/${l}/solutions/${seg.slug[l]}`;
  const cta = seg.ctaHref ? seg.ctaHref[l] : `/${l}/contact?sujet=${seg.id === 'automation' ? 'diagnostic' : 'site'}`;
  const external = Boolean(seg.ctaHref);

  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: seg.metaTitle[l],
      serviceType: seg.serviceType[l],
      description: seg.metaDesc[l],
      url,
      inLanguage: l === 'fr' ? 'fr-CA' : 'en-CA',
      areaServed: { '@type': 'AdministrativeArea', name: 'Ontario, Canada' },
      provider: {
        '@type': 'Organization',
        name: site.legalName,
        url: site.url,
        telephone: site.phoneHref,
        address: {
          '@type': 'PostalAddress',
          streetAddress: site.address.street,
          addressLocality: site.address.city,
          addressRegion: 'ON',
          postalCode: site.address.postalCode,
          addressCountry: 'CA',
        },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: seg.faq.map((f) => ({
        '@type': 'Question',
        name: f.q[l],
        acceptedAnswer: { '@type': 'Answer', text: f.a[l] },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: nav('home'), item: `${site.url}/${l}` },
        { '@type': 'ListItem', position: 2, name: nav('solutions'), item: `${site.url}/${l}/solutions` },
        { '@type': 'ListItem', position: 3, name: seg.nav[l], item: url },
      ],
    },
  ];

  const CtaLink = ({ className, children }: { className: string; children: React.ReactNode }) =>
    external ? (
      <a className={className} href={cta} target="_blank" rel="noopener noreferrer">{children}</a>
    ) : (
      <Link className={className} href={cta}>{children}</Link>
    );

  return (
    <div className="seg" style={{ ['--c' as any]: seg.colour }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <nav className="crumbs" aria-label={t('breadcrumb')}>
        <Link href={`/${l}`}>{nav('home')}</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/${l}/solutions`}>{nav('solutions')}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{seg.nav[l]}</span>
      </nav>

      <header className="seg-hero">
        <span className="eyebrow">{seg.eyebrow[l]}</span>
        <h1>{seg.h1[l]}</h1>
        <p className="lede">{seg.lede[l]}</p>
        <div className="seg-actions">
          <CtaLink className="btn grad">{seg.ctaButton[l]}</CtaLink>
          <a className="btn ghost" href="#faq">{t('faqJump')}</a>
        </div>
      </header>

      <Reveal>
        <section className="seg-block">
          <h2>{seg.painsTitle[l]}</h2>
          <div className="grid3">
            {seg.pains.map((p, i) => (
              <article className="pain" key={i}>
                <h3>{p.t[l]}</h3>
                <p>{p.d[l]}</p>
              </article>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="seg-block">
          <h2>{seg.offerTitle[l]}</h2>
          <div className="grid3">
            {seg.offers.map((o, i) => (
              <article className="svc" key={i}>
                <span className="ic">{String(i + 1).padStart(2, '0')}</span>
                <h3>{o.t[l]}</h3>
                <p>{o.d[l]}</p>
              </article>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="seg-proof">
          <h2>{seg.proofTitle[l]}</h2>
          <p>{seg.proof[l]}</p>
          <ul>
            {seg.proofLinks.map((k) => (
              <li key={k.href}>
                {k.external ? (
                  <a className="cardlink" href={k.href} target="_blank" rel="noopener noreferrer">{k.label[l]} →</a>
                ) : (
                  <Link className="cardlink" href={`/${l}${k.href}`}>{k.label[l]} →</Link>
                )}
              </li>
            ))}
          </ul>
        </section>
      </Reveal>

      <Reveal>
        <section className="seg-block" id="faq">
          <h2>{t('faqTitle')}</h2>
          <div className="faq">
            {seg.faq.map((f, i) => (
              <details key={i} open={i === 0}>
                <summary>{f.q[l]}</summary>
                <p>{f.a[l]}</p>
              </details>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <div className="band">
          <div>
            <h2>{seg.ctaTitle[l]}</h2>
            <p style={{ marginTop: '.4rem' }}>{seg.ctaLede[l]}</p>
          </div>
          <CtaLink className="btn">{seg.ctaButton[l]}</CtaLink>
        </div>
      </Reveal>

      <Reveal>
        <section className="seg-block">
          <h2>{t('othersTitle')}</h2>
          <div className="seglist">
            {segments.filter((s) => s.id !== seg.id).map((s) => (
              <Link key={s.id} className="segcard" href={`/${l}/solutions/${s.slug[l]}`} style={{ ['--c' as any]: s.colour }}>
                <span className="k">{s.eyebrow[l]}</span>
                <span className="t">{s.nav[l]}</span>
                <span className="go">{t('open')} →</span>
              </Link>
            ))}
          </div>
        </section>
      </Reveal>
    </div>
  );
}
