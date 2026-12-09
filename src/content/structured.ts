import { site } from '@/content/site';

export const ORG_ID = `${site.url}/#organization`;

export const organizationLd = (locale: 'fr' | 'en') => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORG_ID,
  name: site.legalName,
  alternateName: site.shortName,
  url: `${site.url}/${locale}`,
  logo: `${site.url}/icon.svg`,
  email: site.email,
  telephone: site.phoneHref,
  foundingDate: site.incorporated,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: 'ON',
    postalCode: site.address.postalCode,
    addressCountry: 'CA',
  },
  areaServed: { '@type': 'AdministrativeArea', name: 'Ontario, Canada' },
  knowsLanguage: ['fr', 'en'],
  sameAs: ['https://carpoolwork.ca', 'https://franchir.app'],
});

export const websiteLd = (locale: 'fr' | 'en') => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  name: site.shortName,
  url: `${site.url}/${locale}`,
  inLanguage: locale === 'fr' ? 'fr-CA' : 'en-CA',
  publisher: { '@id': ORG_ID },
});

// Fil d'Ariane : liste de [nom, chemin sans la langue].
export const breadcrumbLd = (locale: 'fr' | 'en', trail: [string, string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: `${site.url}/${locale}${path}`,
  })),
});
