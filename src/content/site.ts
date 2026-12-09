export const site = {
  legalName: 'North American Technologies and AI Solutions Inc.',
  shortName: 'NATAIS',
  corporationNumber: '1818319-8',
  businessNumber: '792296444',
  incorporated: '2026-08-20',
  address: {
    street: '151 Alma Street',
    city: 'Oshawa',
    region: 'Ontario',
    postalCode: 'L1G 2C3',
    country: 'Canada',
  },
  phone: '+1 367-331-8178',
  phoneHref: '+13673318178',
  email: 'contact@natais.ca',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://natais.ca',
};

type ProductStatus = 'live' | 'founder';

export const products: {
  slug: string;
  name: string;
  colour: string;
  status: ProductStatus;
  url: string;
  label: string;
  metrics: { n: string; key: string }[];
}[] = [
  {
    slug: 'carpoolwork',
    name: 'CarpoolWork',
    colour: 'var(--teal)',
    status: 'live',
    url: 'https://carpoolwork.ca',
    label: 'carpoolwork.ca',
    metrics: [
      { n: '2026', key: 'since' },
      { n: 'FR / EN', key: 'bilingual' },
    ],
  },
  {
    slug: 'franchir',
    name: 'Franchir',
    colour: 'var(--indigo)',
    status: 'live',
    url: 'https://franchir.app',
    label: 'franchir.app',
    metrics: [
      { n: 'FR', key: 'language' },
      { n: 'TCF · TEF', key: 'tests' },
    ],
  },
];

// Travaux livrés à des clients. NATAIS en est le prestataire, pas le propriétaire.
export const clientWork: {
  slug: string;
  colour: string;
  client: string;
  clientLinks: { label: string; url: string }[];
  metrics: { n: string; nEn?: string; key: string }[];
  links: { key: string; url: string; label: string }[];
}[] = [
  {
    slug: 'annuaires',
    colour: 'var(--gold)',
    client: 'Genis Agency SARL',
    clientLinks: [
      { label: 'Instagram', url: 'https://www.instagram.com/genisagency/' },
    ],
    metrics: [
      { n: '4', key: 'sites' },
      { n: '2 206', nEn: '2,206', key: 'primary' },
      { n: '3 200+', nEn: '3,200+', key: 'secondary' },
    ],
    links: [
      { key: 'linkPrimary', url: 'https://www.ecoles-primaires-cameroun.com', label: 'ecoles-primaires-cameroun.com' },
      { key: 'linkSecondary', url: 'https://www.lycees-et-colleges-cameroun.com', label: 'lycees-et-colleges-cameroun.com' },
      { key: 'linkTraining', url: 'https://www.centres-formation-cameroun.com', label: 'centres-formation-cameroun.com' },
      { key: 'linkDaycare', url: 'https://www.creches-garderies-cameroun.com', label: 'creches-garderies-cameroun.com' },
    ],
  },
];
