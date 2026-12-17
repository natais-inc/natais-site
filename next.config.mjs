import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n.ts');

// Adresses des pages Solutions dans chaque langue (mêmes valeurs que src/content/segments.ts).
const solutionSlugs = [
  { fr: 'sites-applications-pme', en: 'websites-apps-small-business' },
  { fr: 'automatisation-ia-entreprises', en: 'business-automation-ai' },
  { fr: 'organismes-francophones-ontario', en: 'francophone-organizations-ontario' },
  { fr: 'covoiturage-employeurs', en: 'employer-carpooling' },
  { fr: 'ia-automatisation-oshawa-durham', en: 'ai-automation-oshawa-durham' },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Une adresse Solutions écrite dans l'autre langue (anciens liens connus de Google)
  // mène à la bonne page au lieu d'une erreur 404.
  async redirects() {
    return solutionSlugs.flatMap((s) => [
      { source: `/en/solutions/${s.fr}`, destination: `/en/solutions/${s.en}`, permanent: true },
      { source: `/fr/solutions/${s.en}`, destination: `/fr/solutions/${s.fr}`, permanent: true },
    ]);
  },
};

export default withNextIntl(nextConfig);
