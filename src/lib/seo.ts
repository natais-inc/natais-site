import type { Metadata } from 'next';

type L = 'fr' | 'en';

// Métadonnées communes à toutes les pages : adresse canonique, équivalents
// de langue (dont x-default) et balises de partage pointant vers la bonne page.
export function pageMeta(opts: {
  locale: string;
  // Chemin sans la langue, ou un chemin par langue quand l'adresse est traduite.
  path: string | { fr: string; en: string };
  title: string;
  description: string;
  // Titre affiché tel quel, sans le suffixe « | NATAIS ».
  absoluteTitle?: boolean;
  type?: 'website' | 'article';
  publishedTime?: string;
}): Metadata {
  const l = opts.locale as L;
  const p = typeof opts.path === 'string' ? { fr: opts.path, en: opts.path } : opts.path;
  const url = `/${l}${p[l]}`;
  const image = `/${l}/opengraph-image`;
  const shareTitle = opts.absoluteTitle ? opts.title : `${opts.title} | NATAIS`;
  return {
    title: opts.absoluteTitle ? { absolute: opts.title } : opts.title,
    description: opts.description,
    alternates: {
      canonical: url,
      languages: { en: `/en${p.en}`, fr: `/fr${p.fr}`, 'x-default': `/en${p.en}` },
    },
    openGraph: {
      type: opts.type ?? 'website',
      title: shareTitle,
      description: opts.description,
      url,
      siteName: 'NATAIS',
      locale: l === 'fr' ? 'fr_CA' : 'en_CA',
      images: [image],
      ...(opts.publishedTime ? { publishedTime: opts.publishedTime } : {}),
    },
    twitter: { card: 'summary_large_image', title: shareTitle, description: opts.description, images: [image] },
  };
}
