// Registre de toutes les pages indexables : chemin, title, description, date de dernière modification.
// Source unique pour generateMetadata (src/lib/seo.js), le sitemap et le contrôle de build.
// Les données sont passées en argument : ce fichier ne lit aucun fichier lui-même.
import { pagesFixes, gammes, villes, services, installations, articles } from './pages.js';
import { metaMarque, metaMachine } from './marques.js';
import { DATES, dateDe } from './dates.js';

// donnees : { marques, descriptionsMarques, machines, categories, articlesBlog, installationsSite,
//             servicesSite, seoMarques, seoMachines, cataloguesMarques }
export const construireRegistre = (donnees) => {
  const {
    marques = [], machines = [], categories = {}, articlesBlog = [], installationsSite = [],
    servicesSite = [], seoMarques = {}, seoMachines = {}, cataloguesMarques = [],
  } = donnees;
  const pages = [];
  const ajouter = (chemin, meta, extra = {}) => pages.push({ chemin, ...meta, ...extra });

  const fixes = pagesFixes({ nbMarques: marques.length });
  for (const [chemin, meta] of Object.entries(fixes)) {
    ajouter(chemin, meta, { lastmod: dateDe(chemin) });
  }

  for (const cle of Object.keys(categories)) {
    const meta = gammes[cle] || { title: `Gamme ${cle}`, description: '' };
    ajouter(`/gamme/${cle}`, meta, { lastmod: dateDe(`/gamme/${cle}`, DATES.gammes) });
  }

  for (const [slug, meta] of Object.entries(villes)) {
    ajouter(`/machines-outils/${slug}`, meta, { lastmod: dateDe(`/machines-outils/${slug}`, DATES.villes) });
  }

  for (const s of servicesSite) {
    const meta = services[s.slug] || { title: s.seoTitle || s.title, description: s.seoDescription || s.excerpt };
    ajouter(`/services/${s.slug}`, meta, { lastmod: dateDe(`/services/${s.slug}`, DATES.services) });
  }

  for (const inst of installationsSite) {
    const meta = installations[inst.slug] || {};
    ajouter(`/installations/${inst.slug}`, {
      title: meta.title || inst.titre,
      description: meta.description || inst.accroche,
    }, { lastmod: dateDe(`/installations/${inst.slug}`, DATES.installations) });
  }

  for (const a of articlesBlog) {
    const meta = articles[a.slug] || { title: a.title, description: a.excerpt };
    ajouter(`/blog/${a.slug}`, meta, { lastmod: a.updatedAt || a.publishedAt || DATES.blog });
  }

  for (const b of marques) {
    const meta = metaMarque({
      slug: b.slug,
      nomDonnees: b.nom,
      machinesMarque: machines.filter((m) => m.fabricant_slug === b.slug),
      aCatalogue: cataloguesMarques.includes(b.slug),
      surcharge: seoMarques[b.slug],
    });
    ajouter(`/marque/${b.slug}`, meta, { lastmod: dateDe(`/marque/${b.slug}`, DATES.marques) });
  }

  // Une même désignation peut exister en deux fiches (une par gamme) : la gamme est alors précisée.
  const parDesignation = machines.reduce((acc, m) => {
    acc[m.designation] = (acc[m.designation] || new Set()).add(m.slug);
    return acc;
  }, {});
  const vues = new Set();
  for (const m of machines) {
    if (vues.has(m.slug)) continue; // slug en double dans machines.json : une seule page
    vues.add(m.slug);
    const jumelles = parDesignation[m.designation].size > 1;
    const meta = metaMachine({
      machine: m,
      gamme: jumelles ? (m.categorie || '').toLowerCase() : null,
      aCatalogue: cataloguesMarques.includes(m.fabricant_slug),
      surcharge: seoMachines[m.slug],
    });
    ajouter(`/machine/${m.slug}`, meta, { lastmod: dateDe(`/machine/${m.slug}`, DATES.machines) });
  }

  return pages;
};
