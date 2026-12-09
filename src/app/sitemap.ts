import type { MetadataRoute } from 'next';
import { site } from '@/content/site';
import { publishedPosts } from '@/content/posts';
import { locales } from '@/i18n';
import { segments } from '@/content/segments';

// Date de la dernière révision du contenu des pages. À mettre à jour quand les
// textes changent : une date qui bouge à chaque déploiement n'apprend rien à Google.
const CONTENT_REVISED = '2026-12-09';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/work', '/solutions', '/services', '/blog', '/about', '/contact', '/privacy'];
  const entries: MetadataRoute.Sitemap = [];
  // Chaque adresse déclare son équivalent dans l'autre langue.
  const langs = (fr: string, en: string) => ({ languages: { fr: `${site.url}/fr${fr}`, en: `${site.url}/en${en}` } });
  for (const locale of locales) {
    for (const page of pages) {
      entries.push({ url: `${site.url}/${locale}${page}`, lastModified: CONTENT_REVISED, changeFrequency: 'monthly', priority: page === '' ? 1 : 0.7, alternates: langs(page, page) });
    }
    for (const s of segments) {
      entries.push({ url: `${site.url}/${locale}/solutions/${s.slug[locale]}`, lastModified: CONTENT_REVISED, changeFrequency: 'monthly', priority: 0.9, alternates: langs(`/solutions/${s.slug.fr}`, `/solutions/${s.slug.en}`) });
    }
    for (const p of publishedPosts()) {
      entries.push({ url: `${site.url}/${locale}/blog/${p.slug}`, lastModified: p.date, changeFrequency: 'yearly', priority: 0.6, alternates: langs(`/blog/${p.slug}`, `/blog/${p.slug}`) });
    }
  }
  return entries;
}
