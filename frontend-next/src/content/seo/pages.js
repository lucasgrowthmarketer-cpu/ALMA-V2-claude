// Titles et méta descriptions des pages fixes, gammes, villes, services, installations et articles.
// Source : cahier SEO 2026-12 (titles fournis tels quels quand le cahier les donne), données du site.
// Toute modification passe le contrôle de build (scripts/check-seo.mjs).

// Pages fixes. nbMarques est calculé depuis brands_simple.json (jamais écrit en dur).
export const pagesFixes = ({ nbMarques }) => ({
  '/': {
    title: 'Machines-outils neuves à Marseille, PACA et Occitanie | ALMA',
    description:
      "Machines-outils neuves depuis Marseille : tours CNC, centres d'usinage, tôlerie, ébavurage. Installation et SAV Ernault Services, en PACA et en Occitanie.",
  },
  '/marques': {
    title: `Nos ${nbMarques} marques de machines-outils neuves | ALMA`,
    description: `Les ${nbMarques} constructeurs de machines-outils proposés par ALMA : CMZ, Geminis, Hartford, Soraluce, HACO, Spaleck, Wenzel... Achat neuf, installation et SAV.`,
  },
  '/partenaires': {
    title: 'Constructeurs partenaires de machines-outils | ALMA',
    description:
      "Les constructeurs avec lesquels ALMA travaille en direct : usinage, tôlerie, chaudronnerie, mesure, automatisation. Installation et SAV dans le Sud.",
  },
  '/brochures': {
    title: 'Catalogues machines-outils en PDF : CMZ, HACO, Toyoda | ALMA',
    description:
      "Téléchargez les catalogues PDF des constructeurs (CMZ, HACO, Toyoda, Hartford, Spaleck...) et les plaquettes ALMA usinage et chaudronnerie, ou une sélection.",
  },
  '/blog': {
    title: "Blog machines-outils : guides d'achat et conseils | ALMA",
    description:
      "Guides pour équiper un atelier : machines à mesurer, ébavurage, presses plieuses, découpe laser, plasma ou jet d'eau, robotisation, stockage de tôles.",
  },
  '/contact': {
    title: 'Contacter ALMA Machines-Outils à Marseille : devis, conseil',
    description:
      "Contactez ALMA Machines-Outils, 6 rue d'Oran à Marseille : demande de devis, conseil technique, étude de vos pièces sur plan. Téléphone : 06 03 31 56 88.",
  },
  '/a-propos': {
    title: 'À propos : ALMA Machines-Outils, distributeur à Marseille',
    description:
      "ALMA Machines-Outils, fondée par Jean-Baptiste Borron à Marseille : machines-outils neuves en direct constructeur, membre d'Arcane Group, en PACA et Occitanie.",
  },
  '/occasion': {
    title: "Reprise de votre machine-outil lors d'un achat neuf | ALMA",
    description:
      "Vous achetez une machine-outil neuve chez ALMA ? Nous étudions la reprise de votre ancienne machine. Décrivez-la en quelques mots : marque, modèle, année, état.",
  },
  '/arcane-group': {
    title: "Arcane Group : le réseau national dont ALMA est membre",
    description:
      "ALMA Machines-Outils est membre d'Arcane Group, réseau national de vente de machines-outils. Son SAV est assuré par Ernault Services, partout en France.",
  },
  '/services': {
    title: 'Services : installation, maintenance, hotline, financement | ALMA',
    description:
      "Installation et intervention sur site, hotline et formations, options, financement : les services ALMA, assurés avec Ernault Services (réseau Arcane Group).",
  },
  '/ernault-services': {
    title: 'Ernault Services : SAV machines-outils dans le Sud | ALMA',
    description:
      "Ernault Services assure le SAV des machines-outils vendues par ALMA : installation, hotline, réparation, pièces détachées. Intervention en PACA et Occitanie.",
  },
  '/installations': {
    title: 'Installations clients de machines-outils en PACA | ALMA',
    description:
      "Projets livrés par ALMA : le besoin de départ, la machine choisie, la mise en service. Tours CMZ, rectifieuse GER, découpe laser HACO, marquage laser LASIT.",
  },
  '/mentions-legales': {
    title: 'Mentions légales du site ALMA Machines-Outils',
    description:
      "Mentions légales du site alma-machines-outils.fr : éditeur, directeur de la publication, hébergement, propriété intellectuelle et conditions d'utilisation.",
    noindex: true,
  },
  '/politique-confidentialite': {
    title: 'Politique de confidentialité | ALMA Machines-Outils',
    description:
      "Comment ALMA collecte et utilise vos données personnelles (formulaires de contact, de devis et de catalogue), et comment exercer vos droits RGPD.",
    noindex: true,
  },
});

// Gammes (/gamme/[category]). Titles du cahier SEO 3.4, 3.5 et 3.6.
export const gammes = {
  usinage: {
    nom: 'Usinage',
    title: "Usinage : tours CNC, centres d'usinage et décolletage | ALMA",
    description:
      "Machines d'usinage neuves : tours CNC, centres d'usinage, rectifieuses, électroérosion, mesure 3D. En direct constructeur, installation et SAV dans le Sud.",
  },
  chaudronnerie: {
    nom: 'Chaudronnerie',
    title: 'Machines de chaudronnerie neuves : sciage, perçage, roulage',
    description:
      "Machines de chaudronnerie neuves : sciage, perçage, roulage, pliage, découpe, ébavurage, stockage. En direct constructeur, installation et SAV dans le Sud.",
  },
  tolerie: {
    nom: 'Tôlerie',
    title: 'Machines de tôlerie : plieuses, cisailles, laser, poinçonnage',
    description:
      "Machines de tôlerie neuves : presses plieuses, cisailles, découpe laser, plasma et jet d'eau, poinçonneuses, stockage de tôles. Installation et SAV dans le Sud.",
  },
  menuiserie: {
    nom: 'Menuiserie',
    title: "Menuiserie industrielle : centres d'usinage et scies | ALMA",
    description:
      "Machines pour la menuiserie industrielle : centres d'usinage 3, 4 et 5 axes, scies mono tête et double têtes, centres de débit. Offre sur demande, dans le Sud.",
  },
};

// Villes (/machines-outils/[ville]). Marseille : textes du rattrapage de novembre (cahier 3.8).
export const villes = {
  marseille: {
    nom: 'Marseille',
    title: 'Machines-outils à Marseille : usinage CNC, tôlerie, SAV | ALMA',
    description:
      "ALMA Machines-Outils, à Marseille : machines-outils neuves en direct constructeur pour les ateliers des Bouches-du-Rhône. Usinage, tôlerie, installation et SAV.",
  },
  toulon: {
    nom: 'Toulon',
    title: 'Machines-outils neuves à Toulon et dans le Var (83) | ALMA',
    description:
      "Machines-outils neuves pour les ateliers de Toulon et du Var : usinage, tôlerie, chaudronnerie. En direct constructeur depuis Marseille, installation et SAV.",
  },
  nice: {
    nom: 'Nice',
    title: 'Machines-outils neuves à Nice et dans les Alpes-Maritimes | ALMA',
    description:
      "Machines-outils neuves pour les ateliers de Nice et des Alpes-Maritimes : tournage, rectification, tôlerie. En direct constructeur, avec installation et SAV.",
  },
  'aix-en-provence': {
    nom: 'Aix-en-Provence',
    title: 'Machines-outils neuves à Aix-en-Provence (13) | ALMA',
    description:
      "Machines-outils neuves pour les ateliers d'Aix-en-Provence et du pays d'Aix : usinage, marquage laser, tôlerie. En direct constructeur, installation et SAV.",
  },
  montpellier: {
    nom: 'Montpellier',
    title: "Machines-outils neuves à Montpellier et dans l'Hérault | ALMA",
    description:
      "Machines-outils neuves pour les ateliers de Montpellier et de l'Hérault : fraisage, tournage, tôlerie. En direct constructeur, installation et SAV en Occitanie.",
  },
  avignon: {
    nom: 'Avignon',
    title: 'Machines-outils neuves à Avignon et dans le Vaucluse | ALMA',
    description:
      "Machines-outils neuves pour les ateliers d'Avignon et du Vaucluse : usinage, tôlerie, chaudronnerie. En direct constructeur depuis Marseille, installation, SAV.",
  },
  nimes: {
    nom: 'Nîmes',
    title: 'Machines-outils neuves à Nîmes et dans le Gard (30) | ALMA',
    description:
      "Machines-outils neuves pour les ateliers de Nîmes et du Gard : chaudronnerie, usinage, tôlerie. En direct constructeur, avec installation et SAV en Occitanie.",
  },
  gap: {
    nom: 'Gap',
    title: 'Machines-outils neuves à Gap et dans les Hautes-Alpes | ALMA',
    description:
      "Machines-outils neuves pour les ateliers de Gap et des Hautes-Alpes : usinage, tôlerie, chaudronnerie. En direct constructeur, avec installation et SAV.",
  },
  'digne-les-bains': {
    nom: 'Digne-les-Bains',
    // Aucun contenu de ville pour l'instant (la page affiche « Ville non trouvée ») : hors index et hors sitemap.
    noindex: true,
    title: 'Machines-outils neuves à Digne-les-Bains (04) | ALMA',
    description:
      "Machines-outils neuves pour les ateliers de Digne-les-Bains et des Alpes-de-Haute-Provence : usinage, tôlerie. En direct constructeur, avec installation et SAV.",
  },
  cannes: {
    nom: 'Cannes',
    // Aucun contenu de ville pour l'instant (la page affiche « Ville non trouvée ») : hors index et hors sitemap.
    noindex: true,
    title: 'Machines-outils neuves à Cannes et dans le pays cannois | ALMA',
    description:
      "Machines-outils neuves pour les ateliers de Cannes et de l'ouest des Alpes-Maritimes : usinage, tôlerie, chaudronnerie. En direct constructeur, avec SAV.",
  },
};

// Services (/services/[slug]). installation-intervention : title du cahier 3.7 (déjà dans services.js).
export const services = {
  'installation-intervention': {
    title: 'Installation et maintenance de machines-outils en PACA | ALMA',
    description:
      'Installation, mise en service et maintenance de machines-outils en PACA et Occitanie : préparation en atelier, intervention sur site, diagnostic et dépannage.',
  },
  'hotline-formations': {
    title: 'Hotline et formations machines-outils, Ernault Services | ALMA',
    description:
      "Hotline des techniciens Ernault Services pour vous aiguiller et poser un diagnostic à distance, et formation de vos équipes sur leurs machines-outils neuves.",
  },
  'options-machines-outils': {
    title: 'Options et optimisations de machines-outils | ALMA',
    description:
      "Intégration d'options, de palpeurs de mesure et de robots pour améliorer la performance, la précision et la productivité de vos machines-outils, dans le Sud.",
  },
  financement: {
    title: "Financement d'une machine-outil neuve | ALMA Machines-Outils",
    description:
      "Financer l'achat d'une machine-outil neuve : ALMA vous propose des solutions de financement adaptées à votre projet, via son partenaire financier, sur demande.",
  },
};

// Installations (/installations/[slug]). Client du Var : anonyme, sans marque dans le title (cahier 1 et 3.11).
// Sans description ici, la méta reprend l'accroche de installations.js.
export const installations = {
  'technidrill-carros-trois-tours-cmz': {
    title: 'Trois tours CMZ chez Technidrill, à Carros (06) | ALMA',
  },
  'var-centre-usinage-hartford-lg1000': {
    title: "Un centre d'usinage neuf chez un fabricant du Var | ALMA",
    description:
      "Un fabricant de pompes et d'actionneurs pour la pétrochimie, dans le Var, a choisi un centre d'usinage neuf. Le SAV du réseau Arcane Group a fait la différence.",
  },
  'vallauris-rectifieuse-plane-ger-sra-40-20': {
    title: 'Rectifieuse GER SRA-40/20 chez ERI, à Vallauris (06) | ALMA',
    description:
      "Face à une prévision de fabrication en forte hausse chez son client, ERI (Vallauris) est passé d'un projet de rétrofit à une rectifieuse GER SRA-40/20 neuve.",
  },
  'marseille-decoupe-laser-haco-nouveau-batiment': {
    title: 'Découpe laser HACO chez Territoire Métallerie, Marseille | ALMA',
    description:
      "Territoire Métallerie (Marseille) a équipé son nouveau bâtiment d'une découpe laser HACO et de racks de stockage de tôle, en place pour l'inauguration.",
  },
  'marquage-laser-lasit-compactmark-g9-reception-usine': {
    title: 'Marquage laser LASIT CompactMark G9 chez AMP, Éguilles',
    description:
      "Pour optimiser ses changements de série, AMP (Éguilles, 13) a choisi un marquage laser LASIT CompactMark G9, réceptionné chez le constructeur en Italie.",
  },
};

// Articles du blog : title proche du vrai titre (raccourci s'il dépasse 65 caractères), description propre.
export const articles = {
  'machine-mesurer-tridimensionnelle-neuve-comment-choisir': {
    title: 'Machine à mesurer tridimensionnelle neuve : comment la choisir',
    description:
      "Choisir une machine à mesurer tridimensionnelle (MMT, ou CMM) neuve : taille des pièces, type de contrôle, emplacement. Les critères, avec la gamme Wenzel.",
  },
  'ebavurage-tonnelage-automatise-spaleck': {
    title: 'Ébavurage par tonnelage : et si vous arrêtiez la meuleuse ?',
    description:
      "La bavure de la découpe thermique, enlevée à la meuleuse, coûte cher et fatigue les opérateurs. Comment le tonnelage automatisé Spaleck ébavure en série.",
  },
  'pourquoi-investir-machine-outil-occasion-2026': {
    title: "Pourquoi investir dans une machine-outil d'occasion en 2026 ?",
    description:
      "Délais d'approvisionnement, développement durable, coûts : neuf ou occasion, les arguments à peser avant d'investir dans une machine-outil en 2026.",
  },
  '5-gammes-incontournables-moderniser-atelier-usinage': {
    title: "Les 5 gammes incontournables pour moderniser un atelier d'usinage",
    description:
      "Moderniser un atelier d'usinage : tournage CNC, fraisage et usinage 5 axes, rectification, électroérosion, marquage laser. Les cinq gammes à envisager.",
  },
  'ou-trouver-machines-outils-fiables-region-paca': {
    title: 'Où trouver des machines-outils fiables en région PACA ?',
    description:
      "Industriel en Provence-Alpes-Côte d'Azur ? Pourquoi choisir un fournisseur de machines-outils local et expérimenté : proximité, accompagnement, visite.",
  },
  'bien-choisir-presse-plieuse-cisaille-criteres-essentiels': {
    title: 'Presse plieuse ou cisaille : les critères pour bien choisir',
    description:
      "Presse plieuse ou cisaille guillotine : les critères essentiels pour choisir le bon modèle selon vos besoins en tôlerie et en chaudronnerie. Le guide d'ALMA.",
  },
  'faut-il-robotiser-atelier-usinage-tolerie-2026': {
    title: "Faut-il robotiser son atelier d'usinage ou de tôlerie en 2026 ?",
    description:
      "La robotisation n'est plus réservée aux grands groupes. Est-elle pertinente pour votre PME d'usinage ou de tôlerie, et comment ALMA vous accompagne ?",
  },
  'machines-controle-dimensionnel-occasion-qualite-industrie-4-0': {
    title: "Contrôle dimensionnel d'occasion : la qualité à moindre coût",
    description:
      "Les machines à mesurer (MMT) et équipements de métrologie d'occasion permettent d'assurer la qualité sans exploser le budget. Les solutions Wenzel en détail.",
  },
  'quels-documents-preparer-revendre-machine-outil': {
    title: 'Quels documents préparer pour revendre sa machine-outil ?',
    description:
      "Revendre une machine-outil demande un dossier complet : déclaration CE, notice, historique de maintenance, VGP, documentation technique. La liste à réunir.",
  },
  'decoupe-laser-plasma-jet-eau-quelle-technologie': {
    title: "Découpe laser, plasma ou jet d'eau : quelle technologie choisir ?",
    description:
      "Laser, plasma ou jet d'eau : points forts et limites de chaque technologie de découpe, pour choisir la solution adaptée. Les solutions HACO et Phenix.",
  },
  'optimiser-stockage-toles-barres-outillages': {
    title: 'Optimiser le stockage de vos tôles, barres et outillages',
    description:
      "Un atelier bien organisé gagne de la place, du temps et de la sécurité. Les solutions de stockage vertical pour vos tôles, barres et outillages, dont Logitower.",
  },
};
