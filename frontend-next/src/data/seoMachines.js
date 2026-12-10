// Contenus SEO des fiches machines refondues (cahier SEO 3.3 : fiches CMZ TTS, TTL, TD, TA).
// Caractéristiques reprises telles quelles de machines.json (champ capacite et type).
// Une fiche absente de ce fichier garde le gabarit d'origine.

const SAV_SUD =
  "ALMA organise l'installation et la mise en service. Le SAV est assuré par Ernault Services, qui intervient sur toutes les marques, en Provence-Alpes-Côte d'Azur, en Occitanie et en Corse, et partout en France sur demande.";

const CATALOGUE_CMZ =
  "Le catalogue CMZ en PDF se télécharge sur cette page : un court formulaire est demandé à la première demande, puis le fichier se télécharge directement.";

const OPTIONS_CMZ =
  "Selon la configuration, la gamme CMZ peut recevoir un axe Y et des outils tournants. Pour automatiser le chargement, ALMA propose aussi les cellules robotisées RoboJob pour tours CNC : leur intégration sur votre tour CMZ s'étudie selon vos pièces et vos séries.";

export const seoMachines = {
  'cmz-tts': {
    title: 'CMZ TTS : tour CNC, caractéristiques et catalogue | ALMA',
    description:
      "Tour CNC CMZ TTS multi-axes de décolletage : diamètre maximal usinable 120 mm, banc de 638 mm, axe X3. Catalogue CMZ, installation et SAV dans le Sud.",
    h1: 'Tour CNC CMZ TTS',
    pieces: [
      "Le TTS est un tour multi-axes de décolletage. Il réalise plusieurs opérations en un seul serrage sur des pièces techniques de petit diamètre, jusqu'à 120 mm.",
      "Il est utilisé en micromécanique, dans le médical, l'aéronautique légère et pour les composants techniques à forte valeur ajoutée. C'est la série à regarder si vous voulez internaliser des pièces complexes aujourd'hui sous-traitées.",
    ],
    specs: [
      ['Type', 'Tour numérique multi-axes de décolletage'],
      ['Diamètre maximal usinable', '120 mm'],
      ['Longueur de banc', '638 mm'],
      ['Axes', 'Axe X3'],
    ],
    options: OPTIONS_CMZ,
    faq: [
      {
        q: 'Quel diamètre peut-on usiner sur un CMZ TTS ?',
        a: "Le diamètre maximal usinable du CMZ TTS est de 120 mm, avec une longueur de banc de 638 mm. Pour des pièces plus grosses, regardez le TTL (220 mm) ou le TA (460 mm).",
      },
      { q: 'Où télécharger le catalogue CMZ ?', a: CATALOGUE_CMZ },
      { q: 'Qui installe et dépanne un tour CMZ dans le Sud ?', a: SAV_SUD },
    ],
  },
  'cmz-ttl': {
    title: 'CMZ TTL : tour CNC, caractéristiques et catalogue | ALMA',
    description:
      "Tour CNC CMZ TTL bi-broches et bi-tourelles : diamètre maximal usinable 220 mm, banc de 800 mm, axe X3. Catalogue CMZ, installation et SAV dans le Sud.",
    h1: 'Tour CNC CMZ TTL',
    pieces: [
      "Le TTL associe deux broches et deux tourelles. Les opérations s'enchaînent ou se mènent en parallèle, ce qui réduit les temps de cycle sur des pièces complexes jusqu'à 220 mm de diamètre.",
      "Il est fait pour la production en série et les ateliers qui ont une forte exigence de rendement.",
    ],
    specs: [
      ['Type', 'Tour numérique bi-broches bi-tourelles'],
      ['Diamètre maximal usinable', '220 mm'],
      ['Longueur de banc', '800 mm'],
      ['Axes', 'Axe X3'],
    ],
    options: OPTIONS_CMZ,
    faq: [
      {
        q: 'Quelle différence entre le CMZ TTL et le CMZ TTS ?',
        a: "Le TTL est un tour bi-broches et bi-tourelles pour la production en série, jusqu'à 220 mm de diamètre usinable. Le TTS est un tour multi-axes de décolletage pour les pièces de petit diamètre, jusqu'à 120 mm.",
      },
      { q: 'Où télécharger le catalogue CMZ ?', a: CATALOGUE_CMZ },
      { q: 'Qui installe et dépanne un tour CMZ dans le Sud ?', a: SAV_SUD },
    ],
  },
  'cmz-td': {
    title: 'CMZ TD : tour CNC, caractéristiques et catalogue | ALMA',
    description:
      "Tour CNC CMZ TD à banc incliné de production : diamètre maximal usinable 550 mm, bancs de 800 ou 1 350 mm. Catalogue CMZ, installation et SAV dans le Sud.",
    h1: 'Tour CNC CMZ TD',
    pieces: [
      "Le TD est un tour à banc incliné conçu pour la production : il tourne en continu sur des cycles longs avec une qualité d'usinage constante, pour des pièces jusqu'à 550 mm de diamètre.",
      "Il répond aux besoins de cadence et de répétabilité de l'automobile, de l'équipement industriel et de la mécanique de série. Pour les pièces longues, la version TD Long monte à 2 200 ou 3 200 mm de banc.",
    ],
    specs: [
      ['Type', 'Tour numérique à banc incliné de production'],
      ['Diamètre maximal usinable', '550 mm'],
      ['Longueur de banc', '800 mm ou 1 350 mm'],
    ],
    options: OPTIONS_CMZ,
    lienSerie: { href: '/machine/cmz-td-long', label: 'Voir le CMZ TD Long, pour les pièces longues' },
    faq: [
      {
        q: 'Quelle longueur de banc pour un CMZ TD ?',
        a: "Le CMZ TD existe avec des bancs de 800 mm ou 1 350 mm, pour un diamètre maximal usinable de 550 mm. Le TD Long propose des bancs de 2 200 ou 3 200 mm.",
      },
      { q: 'Où télécharger le catalogue CMZ ?', a: CATALOGUE_CMZ },
      { q: 'Qui installe et dépanne un tour CMZ dans le Sud ?', a: SAV_SUD },
    ],
  },
  'cmz-ta': {
    title: 'CMZ TA : tour CNC, caractéristiques et catalogue | ALMA',
    description:
      "Tour CNC CMZ TA à banc incliné : diamètre maximal usinable 460 mm, bancs de 400, 640 ou 1 100 mm. Catalogue CMZ, installation et SAV dans le Sud.",
    h1: 'Tour CNC CMZ TA',
    pieces: [
      "Le TA est un tour à banc incliné pour les pièces de petite et moyenne dimension, jusqu'à 460 mm de diamètre. Le banc incliné facilite l'évacuation des copeaux et l'accès de l'opérateur.",
      "Il couvre la pièce unitaire, la petite et la moyenne série, en mécanique générale comme en sous-traitance industrielle.",
    ],
    specs: [
      ['Type', 'Tour numérique à banc incliné de petite et moyenne dimension'],
      ['Diamètre maximal usinable', '460 mm'],
      ['Longueur de banc', '400 mm, 640 mm ou 1 100 mm'],
    ],
    options: OPTIONS_CMZ,
    installation: 'technidrill-carros-trois-tours-cmz',
    faq: [
      {
        q: 'Quelles longueurs de banc pour un CMZ TA ?',
        a: "Le CMZ TA existe avec des bancs de 400 mm, 640 mm ou 1 100 mm, pour un diamètre maximal usinable de 460 mm.",
      },
      { q: 'Où télécharger le catalogue CMZ ?', a: CATALOGUE_CMZ },
      { q: 'Qui installe et dépanne un tour CMZ dans le Sud ?', a: SAV_SUD },
    ],
  },
};

export const getSeoMachine = (slug) => seoMachines[slug] || null;
