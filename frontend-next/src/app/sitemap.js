import { getRegistre } from '@/lib/seo';
import { BASE_URL } from '@/content/seo/site';

// Sitemap généré depuis le registre SEO : toutes les pages indexables, articles du blog compris,
// avec leur date réelle de dernière modification (src/content/seo/dates.js et blogData.json).
export default function sitemap() {
  return getRegistre()
    .filter((p) => !p.noindex)
    .map((p) => ({
      url: `${BASE_URL}${p.chemin === '/' ? '/' : p.chemin}`,
      lastModified: p.lastmod,
    }));
}
