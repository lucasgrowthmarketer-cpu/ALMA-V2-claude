// Métadonnées des pages côté serveur, à partir du registre SEO (src/content/seo/registre.js).
// Usage dans un page.js : export const metadata = metaPour('/contact');
// ou dans generateMetadata : return metaPour(`/marque/${slug}`, { image });
import brandsSimple from '@/data/brands_simple.json';
import machinesData from '@/data/machines.json';
import categoriesData from '@/data/categories.json';
import { installations } from '@/data/installations';
import { services } from '@/data/services';
import { seoMarques } from '@/data/seoMarques';
import { seoMachines } from '@/data/seoMachines';
import { brandCatalogues } from '@/data/catalogues';
import { getArticles } from '@/lib/blog';
import { construireRegistre } from '@/content/seo/registre';
import { BASE_URL, SITE_NAME } from '@/content/seo/site';

// Nombres calculés depuis les données (src/data/compteurs.js).
export { nbMarques, nbMachines } from '@/data/compteurs';

export const getRegistre = () =>
  construireRegistre({
    marques: brandsSimple,
    machines: machinesData,
    categories: categoriesData,
    articlesBlog: getArticles(),
    installationsSite: installations,
    servicesSite: services,
    seoMarques,
    seoMachines,
    cataloguesMarques: brandCatalogues.map((c) => c.slug),
  });

export const pageDuRegistre = (chemin) => getRegistre().find((p) => p.chemin === chemin) || null;

// Objet metadata Next : title absolu, description, canonical, Open Graph, robots.
export const metaPour = (chemin, { image, type = 'website' } = {}) => {
  const page = pageDuRegistre(chemin);
  if (!page) return { alternates: { canonical: chemin } };
  const url = `${BASE_URL}${chemin === '/' ? '/' : chemin}`;
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: chemin },
    openGraph: {
      title: page.title,
      description: page.description,
      url,
      siteName: SITE_NAME,
      locale: 'fr_FR',
      type,
      ...(image ? { images: [{ url: image.startsWith('http') ? image : `${BASE_URL}${image}` }] } : {}),
    },
    ...(page.noindex ? { robots: { index: false, follow: true } } : {}),
  };
};
