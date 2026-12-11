// Dates de dernière modification réelle (lastmod du sitemap), au format AAAA-MM-JJ.
// Règle : quand un lot modifie une page, mettre à jour sa date ici (par chemin, ou par groupe).
// Le sitemap ne doit jamais annoncer une date de modification qui n'a pas eu lieu.
// Les articles du blog utilisent leurs propres champs updatedAt ou publishedAt (public/blogData.json).

// Lot 0 (11/12/2026) : title, méta description, fil d'Ariane et JSON-LD changent sur toutes les pages.
const LOT_0 = '2026-12-11';

// Date par défaut de chaque groupe de pages.
export const DATES = {
  defaut: LOT_0,
  gammes: LOT_0,
  villes: LOT_0,
  services: LOT_0,
  installations: LOT_0,
  marques: LOT_0,
  machines: LOT_0,
  blog: LOT_0,
};

// Dates propres à une page, prioritaires sur celle de son groupe : { '/marque/cmz': '2027-01-05' }.
export const DATES_PAGES = {};

export const dateDe = (chemin, dateGroupe = DATES.defaut) => DATES_PAGES[chemin] || dateGroupe;
