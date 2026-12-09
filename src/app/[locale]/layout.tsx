import Script from 'next/script';
import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { locales, type Locale } from '@/i18n';
import Header from '@/components/Header';
import CtaBand from '@/components/CtaBand';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import { site } from '@/content/site';
import JsonLd from '@/components/JsonLd';
import { organizationLd, websiteLd } from '@/content/structured';
import '../globals.css';

const GSC = process.env.NEXT_PUBLIC_GSC_VERIFICATION;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'meta' });
  return {
    metadataBase: new URL(site.url),
    title: { default: t('titleDefault'), template: '%s | NATAIS' },
    description: t('descDefault'),
    alternates: { canonical: `/${locale}`, languages: { en: '/en', fr: '/fr', 'x-default': '/en' } },
    openGraph: { title: t('titleDefault'), description: t('descDefault'), url: `/${locale}`, siteName: 'NATAIS', locale: locale === 'fr' ? 'fr_CA' : 'en_CA', type: 'website' },
    twitter: { card: 'summary_large_image', title: t('titleDefault'), description: t('descDefault') },
    // Code de validation Google Search Console, fourni par une variable de configuration.
    verification: GSC ? { google: GSC } : undefined,
  };
}

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!locales.includes(locale as Locale)) notFound();
  unstable_setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800&family=Source+Sans+3:ital,wght@0,400;0,600;1,400&display=swap"
        />
      </head>
      <body>
        <JsonLd data={[organizationLd(locale as Locale), websiteLd(locale as Locale)]} />
        <NextIntlClientProvider messages={messages}>
          <ScrollProgress />
          <Header locale={locale as Locale} />
          <main>
            {children}
            <CtaBand locale={locale as Locale} />
          </main>
          <Footer locale={locale as Locale} />
        </NextIntlClientProvider>
        {/* Mesure d'audience Vercel Web Analytics : sans témoin, servie depuis notre propre domaine. */}
        <Script id="va-init" strategy="afterInteractive">
          {`window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };`}
        </Script>
        <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
