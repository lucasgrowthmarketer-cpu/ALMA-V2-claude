// Identité du site et JSON-LD global (cahier SEO, lot 0, point 6).
// Un seul bloc Organization + LocalBusiness, avec un @id stable référencé par les autres pages.

export const BASE_URL = 'https://www.alma-machines-outils.fr';
export const SITE_NAME = 'ALMA Machines-Outils';
export const ORG_ID = `${BASE_URL}/#organisation`;
export const WEBSITE_ID = `${BASE_URL}/#site`;

// Référence courte à l'organisation, à utiliser dans les autres blocs JSON-LD.
export const ORG_REF = { '@id': ORG_ID };

// Phrase de désambiguïsation (cahier SEO, lot 0, point 12), affichée sur l'accueil et /a-propos.
export const DESAMBIGUISATION =
  'ALMA Machines-Outils, distributeur de machines-outils neuves à Marseille, sans lien avec d\'autres sociétés portant le nom Alma.';

export const organisationJsonLd = ({ nbMarques } = {}) => ({
  '@context': 'https://schema.org',
  '@type': ['Organization', 'LocalBusiness'],
  '@id': ORG_ID,
  name: SITE_NAME,
  url: `${BASE_URL}/`,
  logo: `${BASE_URL}/images/alma-logo.png`,
  image: `${BASE_URL}/images/alma-logo.png`,
  description:
    `Distributeur de machines-outils industrielles neuves basé à Marseille, en direct constructeur${nbMarques ? ` (${nbMarques} marques)` : ''}. Installation et SAV avec Ernault Services, réseau Arcane Group.`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: "6 rue d'Oran",
    addressLocality: 'Marseille',
    postalCode: '13005',
    addressRegion: "Provence-Alpes-Côte d'Azur",
    addressCountry: 'FR',
  },
  telephone: '+33603315688',
  email: 'jean-baptiste@alma-machines-outils.fr',
  areaServed: [
    { '@type': 'AdministrativeArea', name: "Provence-Alpes-Côte d'Azur" },
    { '@type': 'AdministrativeArea', name: 'Occitanie' },
    { '@type': 'AdministrativeArea', name: 'Corse' },
  ],
  founder: { '@type': 'Person', name: 'Jean-Baptiste Borron' },
  memberOf: { '@type': 'Organization', name: 'Arcane Group' },
  // Page membre Arcane Group : URL à fournir (voir le rapport du lot 0).
  sameAs: [
    'https://www.linkedin.com/company/alma-machines-outils',
    'https://share.google/hXEfQhul6ZRADjCFx',
  ],
});

export const siteWebJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: SITE_NAME,
  url: `${BASE_URL}/`,
  inLanguage: 'fr-FR',
  publisher: ORG_REF,
});

// Fil d'Ariane schema.org à partir de [{ nom, href }] (href relatif).
export const filArianeJsonLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.nom,
    item: `${BASE_URL}${item.href}`,
  })),
});
