// Métadonnées des pages marques (/marque/[slug]) et des fiches machines (/machine/[slug]).
// Générées uniquement à partir des données du site (machines.json, catalogues) : aucun chiffre ajouté.
// Une entrée de src/data/seoMarques.js ou seoMachines.js (title, description) prend le dessus.
import {
  TITLE_MIN, TITLE_MAX, DESC_MAX,
  premierQuiTient, composer, minusculeInitiale, corriger, capaciteLisible,
} from './outils.js';

// Nom des marques en casse normale (règles de rédaction §3) et type de machines, d'après les fiches.
export const marques = {
  akira: { nom: 'Akira Seiki', machines: "Centres d'usinage" },
  axile: { nom: 'Axile', machines: "Centres d'usinage 5 axes" },
  cincinnati: { nom: 'Cincinnati VR', machines: 'Perceuses' },
  cmz: { nom: 'CMZ', machines: 'Tours CNC' },
  danobat: { nom: 'Danobat', machines: 'Rectifieuses' },
  everising: { nom: 'Everising', machines: 'Scies à ruban et circulaires' },
  geminis: { nom: 'Geminis', machines: 'Tours lourds' },
  ger: { nom: 'GER', machines: 'Rectifieuses' },
  haco: { nom: 'HACO', machines: 'Plieuses, cisailles et lasers' },
  hartford: { nom: 'Hartford', machines: "Centres d'usinage et portiques" },
  imet: { nom: 'IMET', machines: 'Scies à ruban et circulaires' },
  kaltenbach: { nom: 'Kaltenbach', machines: 'Scies et perceuses à profilés' },
  kingsland: { nom: 'Kingsland', machines: 'Poinçonneuses' },
  lasit: { nom: 'LASIT', machines: 'Machines de marquage laser' },
  logitower: { nom: 'Logitower', machines: 'Stockage automatique de tôles' },
  ona: { nom: 'ONA', machines: 'Machines d\'électroérosion' },
  // Rôle d'ALMA à confirmer par JB (le constructeur vend aussi en direct) : pas de mention « en direct constructeur ».
  phenix: { nom: 'Phenix', machines: "Découpe plasma et jet d'eau", sansDirect: true },
  soraluce: { nom: 'Soraluce', machines: 'Fraiseuses' },
  spaleck: { nom: 'Spaleck', machines: "Machines d'ébavurage" },
  thiel: { nom: 'Thiel', machines: 'Rangement de barres et de tôles' },
  tornos: { nom: 'Tornos', machines: 'Tours de décolletage' },
  toyoda: { nom: 'Toyoda', machines: "Centres d'usinage horizontaux" },
  tyro: { nom: 'Tyro', machines: 'Scies et amenage' },
  unitech: { nom: 'Unitech', machines: 'Mortaiseuses' },
  wenzel: { nom: 'Wenzel', machines: 'Machines à mesurer' },
  xyz: { nom: 'XYZ', machines: 'Tours et fraiseuses' },
  zmm: { nom: 'ZMM', machines: 'Tours conventionnels et CN' },
  robojob: { nom: 'RoboJob', machines: 'Robotisation de tours et centres' },
};

// Libellé court par sous-catégorie, pour les titles trop longs avec le type complet.
const SOUS_CATEGORIES = {
  TOURNAGE: 'tournage', FRAISAGE: 'fraisage', RECTIFICATION: 'rectification',
  ELECTROEROSION: 'électroérosion', 'CONTRÔLE DIMENSIONNEL': 'contrôle dimensionnel',
  'MARQUAGE LASER': 'marquage laser', DEBIT: 'sciage', EBAVURAGE: 'ébavurage', PERCAGE: 'perçage',
  MORTAISAGE: 'mortaisage', ROBOTISATION: 'robotisation', 'USINAGE PAR ROBOT': 'usinage par robot',
  STOCKAGE: 'stockage', AMENAGE: 'amenage', CISAILLAGE: 'cisaillage', DECOUPE: 'découpe',
  "DECOUPE JET D'EAU": "découpe jet d'eau", 'DECOUPE LASER': 'découpe laser',
  'DECOUPE PLASMA': 'découpe plasma', PLIAGE: 'pliage', POINCONNAGE: 'poinçonnage', ROULAGE: 'roulage',
};

export const nomMarque = (slug, repli = '') => marques[slug]?.nom || repli;

const SAV = 'Installation et SAV en PACA et Occitanie.';
const NEUF = 'Achat neuf en direct constructeur.';
const DEVIS = 'Devis sur demande.';

// Désignation avec le nom de marque en casse normale : « SPALECK XA » devient « Spaleck XA ».
export const designationLisible = (machine) => {
  const nom = nomMarque(machine.fabricant_slug);
  const d = corriger(machine.designation || '').replace(/\s*;\s*/g, ' / ');
  if (!nom) return d;
  const prefixe = (machine.fabricant || '').toUpperCase();
  return d.toUpperCase().startsWith(prefixe) ? `${nom}${d.slice(prefixe.length)}` : d;
};

// machinesMarque : fiches de la marque. aCatalogue : un PDF constructeur existe.
export const metaMarque = ({ slug, nomDonnees, machinesMarque = [], aCatalogue = false, surcharge }) => {
  if (surcharge?.title && surcharge?.description) {
    return { title: surcharge.title, description: surcharge.description };
  }
  const nom = nomMarque(slug, nomDonnees);
  const type = marques[slug]?.machines || 'Machines-outils';
  const title = premierQuiTient([
    `${type} ${nom} : modèles et SAV dans le Sud | ALMA`,
    `${type} ${nom} : modèles et SAV | ALMA`,
    `${type} ${nom} neufs : modèles, installation et SAV | ALMA`,
    `${type} ${nom} | ALMA Machines-Outils`,
  ], TITLE_MIN, TITLE_MAX);

  // Deux types de machines réels, tirés des fiches : les deux sous-catégories les plus fournies,
  // et pour chacune le type le plus court.
  const parSousCategorie = machinesMarque.reduce((acc, m) => {
    (acc[m.sous_categorie] = acc[m.sous_categorie] || []).push(minusculeInitiale(corriger(m.type)).trim());
    return acc;
  }, {});
  const groupes = Object.values(parSousCategorie).sort((x, y) => y.length - x.length);
  const parLongueur = (liste) => [...new Set(liste)].sort((x, y) => x.length - y.length);
  const types = groupes.length > 1
    ? [parLongueur(groupes[0])[0], parLongueur(groupes[1])[0]]
    : parLongueur(groupes[0] || []).slice(0, 2);
  const coeur = [`${nom} : ${types.join(', ')}.`, `${type} ${nom}.`].find((c) => c.length <= 100);
  const nb = new Set(machinesMarque.map((m) => m.designation)).size;
  const description = composer([
    coeur,
    SAV,
    marques[slug]?.sansDirect ? null : NEUF,
    nb > 1 ? `${nb} modèles présentés.` : null,
    aCatalogue ? `Catalogue ${nom} en PDF.` : null,
    DEVIS,
  ], DESC_MAX);
  return { title: surcharge?.title || title, description: surcharge?.description || description };
};

// gamme : 'usinage' ou 'chaudronnerie', précisée quand une même machine a deux fiches (une par gamme).
export const metaMachine = ({ machine, gamme, aCatalogue = false, surcharge }) => {
  if (surcharge?.title && surcharge?.description) {
    return { title: surcharge.title, description: surcharge.description };
  }
  const d = designationLisible(machine);
  const type = corriger(machine.type).trim();
  const typeMin = minusculeInitiale(type);
  const precision = gamme ? `, gamme ${gamme}` : '';
  const libelle = SOUS_CATEGORIES[machine.sous_categorie] || 'machine-outil';
  const title = premierQuiTient([
    `${d} : ${typeMin}${precision} | ALMA`,
    `${d} : ${typeMin}${precision}`,
    `${d} : ${typeMin}, fiche et SAV | ALMA`,
    `${d}${precision} | ALMA`,
    `${d} : ${libelle}${precision} | ALMA`,
    `${d} : ${libelle}${precision}, fiche et SAV | ALMA`,
    `${d}${precision} : fiche, catalogue et SAV | ALMA`,
  ], TITLE_MIN, TITLE_MAX);

  const capacite = capaciteLisible(machine.capacite);
  const nom = nomMarque(machine.fabricant_slug, machine.fabricant);
  const description = composer([
    `${d} : ${typeMin}.`,
    gamme ? `Fiche de la gamme ${gamme}.` : null,
    capacite ? `${capacite}.` : null,
    marques[machine.fabricant_slug]?.sansDirect ? null : NEUF,
    SAV,
    aCatalogue ? `Catalogue ${nom} en PDF.` : null,
    DEVIS,
  ], DESC_MAX);
  return { title: surcharge?.title || title, description: surcharge?.description || description };
};
