// Contenus SEO des pages marques refondues (cahier SEO 3.2 et 3.9).
// Uniquement des faits tirés de machines.json, brandDescriptions.json, installations.js et du kit.
// Statut de distribution non confirmé : jamais « distributeur officiel » ni « exclusif ».
// Une marque absente de ce fichier garde le gabarit d'origine.


// Marques « machines accessibles » (D11, docs/seo/D11-PAGES-MACHINES-ACCESSIBLES.md).
// Capacités affichées mot pour mot depuis machines.json (capacite: true). Aucun prix, aucun délai chiffré.
const SAV_REPRISE = {
  titre: 'Installation, SAV et reprise',
  apresCatalogue: true,
  paragraphes: [
    "ALMA organise l'installation et la mise en service. Le SAV est assuré par Ernault Services, le SAV exclusif du réseau Arcane Group dont ALMA est membre. Ernault Services intervient sur toutes les marques, en Provence-Alpes-Côte d'Azur, en Occitanie et en Corse, et partout en France sur demande.",
    "Vous remplacez une machine ? Nous étudions la reprise de l'ancienne lors de l'achat de la neuve. ALMA ne vend pas de machines d'occasion. Des solutions de financement sont aussi possibles.",
  ],
  liens: [
    { href: '/ernault-services', label: 'Le SAV Ernault Services en détail' },
    { href: '/occasion', label: 'Demander une étude de reprise' },
    { href: '/services/financement', label: 'Financement' },
  ],
};

const FAQ_SAV = (marque) => ({
  q: `Qui installe et dépanne les machines ${marque} dans le Sud ?`,
  a: "ALMA organise l'installation et la mise en service. Le SAV est assuré par Ernault Services, le SAV exclusif du réseau Arcane Group, en Provence-Alpes-Côte d'Azur, en Languedoc et en Corse, et partout en France sur demande.",
});

// Gabarit « débit d'atelier, accessible et fiable » (D11 §4) : Everising, IMET, Tyro.
const ATELIERS_DEBIT = [
  'Serrurerie et métallerie.',
  'Chaudronnerie légère.',
  'Menuiserie aluminium.',
  'Ateliers de maintenance.',
];
const FAQ_ALU = {
  q: "Quelle scie pour l'aluminium ?",
  a: "Pour les profilés et tubes aluminium : la Tyro AL (manuelle), la Tyro Carfer (semi-automatique) et l'IMET VELOX, trois scies circulaires conçues pour une coupe nette des non ferreux. Le choix dépend de vos sections et de vos cadences : à étudier ensemble selon vos pièces.",
};

export const seoMarques = {
  cmz: {
    title: 'Tour CMZ : tours CNC neufs en PACA et Occitanie | ALMA',
    description:
      'Tours CNC CMZ neufs (séries TTS, TTL, TD, TA) avec installation et SAV dans le Sud. Catalogue CMZ en PDF, cas client à Carros, étude de vos pièces.',
    h1: "Tours CMZ : tours CNC pour l'industrie du Sud de la France",
    intro:
      "ALMA vous accompagne sur les tours CNC CMZ, en direct constructeur. Cinq séries sont présentées sur notre site, du tour de décolletage au tour de production pour pièces longues.",
    accessibleTexte:
      "CMZ TA : tour numérique à banc incliné de petite et moyenne dimension, Ø maxi usinable 460 mm, banc à partir de 400 mm.",
    catalogueTitre: 'Télécharger le catalogue CMZ (PDF)',
    ctaTitre: 'Étudier votre pièce avec nous',
    ctaTexte: "Envoyez-nous le plan de votre pièce, vos quantités et vos tolérances : nous vous indiquons la série CMZ adaptée.",
    ctaBouton: 'Envoyer un plan',
    sections: [
      {
        titre: 'Les séries CMZ et leurs usages',
        sousSections: [
          {
            titre: 'CMZ TA : tour à banc incliné, petites et moyennes pièces',
            slug: 'cmz-ta',
            texte:
              "Diamètre maximal usinable de 460 mm, bancs de 400, 640 ou 1 100 mm. Le banc incliné facilite l'évacuation des copeaux et l'accès de l'opérateur. La série TA vise les pièces unitaires, les petites et les moyennes séries, en mécanique générale comme en sous-traitance. C'est un tour de cette série qui figure parmi les trois tours CMZ installés chez Technidrill, à Carros.",
          },
          {
            titre: 'CMZ TD : tour à banc incliné de production',
            slug: 'cmz-td',
            texte:
              "Diamètre maximal usinable de 550 mm, bancs de 800 ou 1 350 mm. Le TD est conçu pour tourner en continu sur des cycles longs, avec une qualité d'usinage constante. Il s'adresse aux ateliers qui cherchent cadence et répétabilité : automobile, équipement industriel, mécanique de série.",
          },
          {
            titre: 'CMZ TD Long : pièces longues',
            slug: 'cmz-td-long',
            texte:
              "Même base que le TD, avec des bancs de 2 200 ou 3 200 mm pour un diamètre maximal usinable de 550 mm. Il vise les pièces longues : arbres mécaniques, énergie, mécanique lourde, sous-traitance spécialisée. Sa structure rigide conserve la tenue géométrique sur toute la longueur.",
          },
          {
            titre: 'CMZ TTL : bi-broches, bi-tourelles',
            slug: 'cmz-ttl',
            texte:
              "Diamètre maximal usinable de 220 mm, banc de 800 mm, axe X3. Deux broches et deux tourelles permettent d'enchaîner ou de mener en parallèle plusieurs opérations, ce qui réduit les temps de cycle. Le TTL est fait pour la production en série de pièces complexes.",
          },
          {
            titre: 'CMZ TTS : tour multi-axes de décolletage',
            slug: 'cmz-tts',
            texte:
              "Diamètre maximal usinable de 120 mm, banc de 638 mm, axe X3. Le TTS réalise plusieurs opérations en un seul serrage sur des pièces techniques de petit diamètre : micromécanique, médical, aéronautique légère, composants à forte valeur ajoutée.",
          },
        ],
      },
      {
        titre: 'Applications et secteurs',
        intro:
          "Quelles sont les principales applications des tours CMZ ? D'après les fiches de la gamme, chaque série répond à un type de production :",
        liste: [
          'Micromécanique, médical et aéronautique légère : décolletage de pièces de petit diamètre sur TTS.',
          'Production en série de pièces complexes : TTL bi-broches et bi-tourelles.',
          'Automobile, équipement industriel, mécanique de série : TD, pour les cadences élevées.',
          'Énergie, mécanique lourde, arbres : TD Long, pour les pièces longues.',
          'Mécanique générale et sous-traitance, de la pièce unitaire à la moyenne série : TA.',
        ],
      },
      {
        titre: 'Trois tours CMZ chez Technidrill à Carros',
        installation: 'technidrill-carros-trois-tours-cmz',
        paragraphes: [
          "Technidrill exploitait une machine robotisée dont les mensualités étaient élevées au regard de la production souhaitée. ALMA a construit un dossier global : trois tours CNC CMZ choisis ensemble, dont un tour de la série TA, et la reprise de la machine robotisée dans la même opération. Le parc est désormais dimensionné sur la production visée.",
        ],
      },
      {
        titre: "Vous cherchez un tour CMZ d'occasion ?",
        apresCatalogue: true,
        paragraphes: [
          "ALMA vend des tours CMZ neufs, en direct constructeur : nous n'avons pas de stock d'occasion. Si votre projet consiste à remplacer une machine, nous étudions sa reprise lors de l'achat du neuf, comme nous l'avons fait pour Technidrill.",
        ],
        lien: { href: '/occasion', label: 'La reprise de votre ancienne machine' },
      },
    ],
    faq: [
      {
        q: 'Quelles sont les principales applications des tours CMZ ?',
        a: "Le décolletage de pièces de petit diamètre (TTS) pour la micromécanique, le médical ou l'aéronautique légère, la production en série de pièces complexes (TTL), les fortes cadences en automobile et en mécanique de série (TD), les pièces longues pour l'énergie et la mécanique lourde (TD Long), et la mécanique générale ou la sous-traitance (TA).",
      },
      {
        q: 'Quelle différence entre les séries CMZ TTS, TTL, TD et TA ?',
        a: "Le TA est un tour à banc incliné pour pièces petites et moyennes (Ø maxi 460 mm). Le TD est un tour de production à banc incliné (Ø maxi 550 mm), décliné en TD Long pour les pièces longues. Le TTL est un tour bi-broches et bi-tourelles (Ø maxi 220 mm). Le TTS est un tour multi-axes de décolletage (Ø maxi 120 mm).",
      },
      {
        q: 'Où télécharger le catalogue CMZ ?',
        a: "Sur cette page, avec le bouton « Télécharger le catalogue » : un court formulaire est demandé à la première demande, puis le PDF se télécharge directement. Il est aussi disponible sur notre page Brochures.",
      },
      {
        q: 'Qui installe et dépanne les tours CMZ dans le Sud ?',
        a: "ALMA organise l'installation et la mise en service. Le SAV est assuré par Ernault Services, qui intervient sur toutes les marques, en Provence-Alpes-Côte d'Azur, en Occitanie et en Corse, et partout en France sur demande.",
      },
      {
        q: "Peut-on acheter un tour CMZ d'occasion chez ALMA ?",
        a: "Non. ALMA vend des machines neuves, sans stock. En revanche, nous étudions la reprise de votre ancienne machine lors de l'achat d'un tour CMZ neuf.",
      },
    ],
  },

  geminis: {
    title: 'Tours Geminis : tours lourds et multifonctions | ALMA',
    description:
      'Tours Geminis neufs : tours horizontaux lourds GT et tours multiprocess GM, caractéristiques techniques et catalogue. Installation et SAV en PACA et Occitanie.',
    h1: 'Tours Geminis : modèles, usages et SAV dans le Sud',
    intro:
      "ALMA vous accompagne sur les tours Geminis, en direct constructeur. Deux gammes sont présentées sur notre site.",
    sections: [
      {
        titre: 'Modèles proposés : caractéristiques techniques',
        sousSections: [
          {
            titre: 'Geminis GT : tours horizontaux de très grande capacité',
            slug: 'geminis-gt',
            texte:
              "Tournage de pièces lourdes, volumineuses et de grande longueur, sur une structure mécano-soudée de forte rigidité.",
            specs: [
              ['Diamètre maximal usinable', "jusqu'à 3 600 mm"],
              ['Poids de pièce', "jusqu'à 150 000 kg"],
              ['Longueur de banc', "jusqu'à 24 000 mm"],
            ],
          },
          {
            titre: 'Geminis GM : tours multiprocess de grande capacité',
            slug: 'geminis-gm',
            texte:
              "Tournage, fraisage et perçage sur une seule machine, pour usiner intégralement des pièces volumineuses et limiter les manutentions.",
            specs: [
              ['Diamètre maximal usinable', "jusqu'à 2 500 mm"],
              ['Poids de pièce', "jusqu'à 80 000 kg"],
              ['Longueur de banc', "jusqu'à 24 000 mm"],
            ],
          },
        ],
      },
      {
        titre: 'Pour quels ateliers',
        liste: [
          "Énergie et industries de process : pièces de grand diamètre et de grande longueur.",
          'Mécanique lourde et construction navale : pièces lourdes, passes importantes.',
          'Aéronautique et équipements industriels spécifiques : pièces techniques volumineuses, usinage complet sur GM.',
          "Ateliers spécialisés dans les grandes pièces : reprise de production, renforcement de capacité, modernisation.",
        ],
      },
      {
        titre: 'Installation et SAV',
        apresCatalogue: true,
        paragraphes: [
          "Un tour de cette taille se prépare avec l'atelier : implantation, fondations, accès et mise en service. ALMA vous accompagne du choix du modèle jusqu'à la mise en production.",
          "Le SAV est assuré par Ernault Services, le SAV exclusif du réseau Arcane Group dont ALMA est membre. Ernault Services intervient sur toutes les marques, en Provence-Alpes-Côte d'Azur, en Occitanie et en Corse, et partout en France sur demande.",
        ],
        lien: { href: '/ernault-services', label: 'Le SAV Ernault Services en détail' },
      },
    ],
    faq: [
      {
        q: 'Quelle différence entre les tours Geminis GT et GM ?',
        a: "La gamme GT regroupe des tours horizontaux de très grande capacité, dédiés au tournage de pièces lourdes. La gamme GM regroupe des tours multiprocess, qui combinent tournage, fraisage et perçage pour usiner une pièce volumineuse sur une seule machine.",
      },
      {
        q: 'Quelles sont les caractéristiques techniques des tours Geminis ?',
        a: "Geminis GT : diamètre maximal usinable jusqu'à 3 600 mm, pièces jusqu'à 150 000 kg, bancs jusqu'à 24 000 mm. Geminis GM : diamètre maximal usinable jusqu'à 2 500 mm, pièces jusqu'à 80 000 kg, bancs jusqu'à 24 000 mm.",
      },
      {
        q: "Qui installe et assure le SAV d'un tour Geminis dans le Sud ?",
        a: "ALMA accompagne le projet jusqu'à la mise en production. Le SAV est assuré par Ernault Services, SAV exclusif du réseau Arcane Group, en PACA, en Occitanie, en Corse et partout en France sur demande.",
      },
      {
        q: 'Où télécharger le catalogue Geminis ?',
        a: "Sur cette page, avec le bouton « Télécharger le catalogue » : un court formulaire est demandé à la première demande, puis le PDF se télécharge directement.",
      },
    ],
  },

  akira: {
    title: "Akira Seiki : centres d'usinage et de perçage CNC | ALMA",
    description:
      "Centres d'usinage Akira Seiki (SV, V, HV, 5-AX) et centres de perçage PC, pour ateliers de mécanique générale. Installation et SAV en PACA et Occitanie.",
    h1: "Centres d'usinage Akira Seiki : la CN accessible pour la mécanique générale",
    intro:
      "Akira Seiki est un constructeur taïwanais fondé en 1985, reconnu pour la rigidité et le rapport performance/coût de ses centres d'usinage. ALMA vous accompagne du choix de la machine à sa mise en service, avec le SAV Ernault Services.",
    sections: [
      {
        titre: 'Les séries et leurs usages',
        sousSections: [
          {
            titre: 'Akira Seiki PC : centre de perçage rapide',
            slug: 'akira-pc',
            capacite: true,
            texte:
              "Pour le perçage, le taraudage et les opérations répétitives à forte cadence. C'est le modèle le plus compact de la gamme, adapté à la sous-traitance et à la fabrication de pièces en série.",
          },
          {
            titre: "Akira Seiki SV : centre d'usinage 3 ou 5 axes à grandes vitesses",
            slug: 'akira-sv',
            capacite: true,
            texte:
              "Pour les pièces où la vitesse d'usinage, la précision et l'état de surface sont déterminants. La configuration 5 axes permet d'intégrer des opérations multi-axes sur des pièces complexes.",
          },
          {
            titre: "Akira Seiki SV XP : centre d'usinage vertical haute performance",
            slug: 'akira-sv-xp',
            capacite: true,
            texte:
              "Une évolution de la SV, avec une broche haute vitesse et un changeur d'outils rapide, pour réduire les temps de cycle sur des pièces de moyenne dimension.",
          },
          {
            titre: "Akira Seiki V : centre d'usinage 3 ou 4 axes puissant",
            slug: 'akira-v',
            capacite: true,
            texte:
              "Pour les pièces plus volumineuses et les efforts de coupe élevés, avec une charge jusqu'à 4 300 kg sur la table.",
          },
          {
            titre: "Akira Seiki HV : fort enlèvement de copeaux",
            slug: 'akira-hv',
            capacite: true,
            texte:
              "Dédiée au fraisage intensif : la structure est conçue pour la rigidité et pour absorber de forts efforts de coupe, en production exigeante.",
          },
          {
            titre: "Akira Seiki 5-AX : centre d'usinage 5 axes",
            slug: 'akira-5-ax',
            capacite: true,
            texte:
              "Usinage 5 axes simultanés : la pièce est usinée complètement en un seul serrage, avec moins de reprises.",
          },
          {
            titre: 'Akira Seiki RMV : centre de production',
            slug: 'akira-rmv',
            capacite: true,
            texte:
              "Conçu pour les cycles longs, la disponibilité et la répétabilité : sous-traitance, mécanique générale et fabrication de pièces en série.",
          },
        ],
      },
      {
        titre: 'Pour quels ateliers',
        liste: [
          "Les ateliers de mécanique générale et de sous-traitance qui veulent une première CN, ou une CN supplémentaire, sans changer d'échelle d'investissement.",
          "Les ateliers de maintenance d'usine.",
          "Les ateliers qui veulent libérer une grosse machine des petites séries.",
        ],
      },
      {
        titre: 'Documentation de la commande numérique',
        paragraphes: [
          "Akira Seiki a développé, avec Mitsubishi, son propre système CNC « Akira Mi ». La documentation de la commande numérique est disponible sur demande, pour le modèle et la version qui vous concernent.",
        ],
        lien: { href: '/contact', label: 'Demander la documentation' },
      },
      SAV_REPRISE,
    ],
    faq: [
      {
        q: "Quel centre d'usinage Akira Seiki pour un atelier de mécanique générale ?",
        a: "Pour le perçage et le taraudage en cadence, le centre de perçage PC. Pour l'usinage polyvalent, la série SV, en 3 ou 5 axes. Le choix s'affine selon vos pièces, vos matières et vos séries : envoyez-nous un plan, nous l'étudions avec vous.",
      },
      {
        q: 'Quelle différence entre les séries SV, V et HV ?',
        a: "D'après les fiches : la SV vise la vitesse d'usinage, la précision et l'état de surface. La V vise la puissance et les pièces lourdes, avec une charge jusqu'à 4 300 kg. La HV vise le fort enlèvement de copeaux, avec une structure conçue pour absorber de forts efforts de coupe.",
      },
      {
        q: 'Quelle commande numérique sur les Akira Seiki ?',
        a: "Akira Seiki a développé, en collaboration avec Mitsubishi, son propre système CNC « Akira Mi », optimisé pour les opérations d'usinage complexes. La configuration de la CN et sa documentation se vérifient modèle par modèle : demandez-la-nous.",
      },
      FAQ_SAV('Akira Seiki'),
    ],
  },

  zmm: {
    title: 'Tours ZMM : tours conventionnels, cyclés et CN | ALMA',
    description:
      "Tours ZMM (gammes CU, CUXXRD, LS, LT, CXT) : tours conventionnels robustes jusqu'à 940 mm de diamètre usinable. Conseil, installation et SAV dans le Sud.",
    h1: 'Tours ZMM : des tours robustes à coût maîtrisé',
    intro:
      "ZMM est un fabricant bulgare de tours conventionnels et CNC, apprécié des ateliers de mécanique générale et des centres de formation pour sa simplicité et sa durabilité. ALMA vous accompagne du choix du tour à sa mise en service.",
    sections: [
      {
        titre: 'Les séries et leurs usages',
        sousSections: [
          {
            titre: 'ZMM CU : tour conventionnel',
            slug: 'zmm-cu',
            capacite: true,
            texte:
              "Pour le tournage lourd de pièces de grand diamètre et de grande longueur. Une machine simple, robuste et fiable, pour la mécanique générale, la maintenance industrielle et la réparation de pièces lourdes.",
          },
          {
            titre: 'ZMM CUXXRD : tour conventionnel à variateur de vitesses',
            slug: 'zmm-cuxxrd',
            capacite: true,
            texte:
              "Le variateur donne plus de souplesse : la vitesse s'adapte aux matériaux usinés et aux dimensions des pièces. Pour les pièces longues et lourdes.",
          },
          {
            titre: 'ZMM LS : tour cyclé',
            slug: 'zmm-ls',
            capacite: true,
            texte:
              "Pour la production répétitive : une partie des opérations est automatisée et la machine reste simple pour l'opérateur. De quoi gagner en productivité sans passer tout de suite à une CN complexe.",
          },
          {
            titre: 'ZMM LT : tour avec commande numérique',
            slug: 'zmm-lt',
            capacite: true,
            texte:
              "La structure lourde des tours ZMM avec la programmation CNC, pour la précision et la répétabilité sur des pièces de grande dimension.",
          },
          {
            titre: 'ZMM CXT : tour pétrolier',
            slug: 'zmm-cxt',
            capacite: true,
            texte:
              "Conçu pour l'usinage de tubes, de raccords et de pièces cylindriques : maintenance pétrolière, composants pour l'énergie, pièces tubulaires de grande dimension.",
          },
        ],
      },
      {
        titre: 'Pour quels ateliers',
        liste: [
          'La mécanique générale et la maintenance : pièces unitaires, réparation.',
          'Les centres de formation, lycées professionnels et CFA.',
          'Les ateliers qui ont un tour CNC et veulent garder un tour conventionnel pour les pièces unitaires.',
        ],
      },
      SAV_REPRISE,
    ],
    faq: [
      {
        q: 'Quelle capacité pour un tour ZMM ?',
        a: "Selon la gamme, de 690 à 940 mm de diamètre maximal usinable, avec des bancs de 6 000 à 10 000 mm : 940 mm sur CU, CUXXRD et LT, 780 mm sur CXT, 690 mm sur LS. Le détail est sur chaque fiche.",
      },
      {
        q: 'Un tour conventionnel est-il encore utile à côté d\'un tour CNC ?',
        a: "Oui, pour les pièces unitaires, la réparation et la maintenance, où une programmation ne se justifie pas. Il laisse le tour CNC aux séries, et il sert à former les opérateurs.",
      },
      {
        q: 'Quelle différence entre un tour conventionnel, un tour cyclé et un tour CN chez ZMM ?',
        a: "Sur le CU, tour conventionnel, l'opérateur pilote chaque passe. Le LS est un tour cyclé : une partie des opérations est automatisée pour la production répétitive. Le LT est un tour à commande numérique : la pièce est programmée, pour la précision et la répétabilité.",
      },
      {
        q: 'Les tours ZMM conviennent-ils à la formation ?',
        a: "Oui. Les tours ZMM sont appréciés des ateliers de mécanique générale et des centres de formation pour leur facilité d'utilisation et leur durabilité. Leur conception simple facilite aussi la maintenance.",
      },
      FAQ_SAV('ZMM'),
    ],
  },

  xyz: {
    title: 'XYZ : tours et fraiseuses par apprentissage | ALMA',
    description:
      "Tour XYZ RLX et fraiseuse XYZ RMX par apprentissage (semi-numériques), pour passer du conventionnel à la CN. Installation et SAV en PACA et Occitanie.",
    h1: "XYZ : passer du conventionnel à la CN sans changer d'atelier",
    intro:
      "XYZ Machine Tools est un constructeur britannique fondé en 1984, connu pour la commande ProtoTRAK. Ses machines par apprentissage font la transition entre le conventionnel et la CNC, avec une prise en main rapide pour des opérateurs habitués au conventionnel.",
    sections: [
      {
        titre: 'Les séries et leurs usages',
        sousSections: [
          {
            titre: 'XYZ RLX : tour par apprentissage, semi-numérique',
            slug: 'xyz-rlx',
            capacite: true,
            texte:
              "La transition entre le tournage conventionnel et le tournage CNC : simplicité d'utilisation, flexibilité et productivité accrue. Pour moderniser un parc machines en gardant une prise en main intuitive.",
          },
          {
            titre: 'XYZ RMX : fraiseuse par apprentissage, semi-numérique',
            slug: 'xyz-rmx',
            capacite: true,
            texte:
              "La simplicité d'une fraiseuse conventionnelle avec une assistance numérique : la prise en main est rapide, la précision et la répétabilité progressent.",
          },
        ],
      },
      {
        titre: 'Pour quels ateliers',
        liste: [
          "Les ateliers de mécanique générale qui veulent passer à la CN sans perdre la prise en main de leurs opérateurs.",
          'Les petites séries et les prototypes.',
          'La maintenance industrielle.',
          'Les centres de formation.',
        ],
      },
      SAV_REPRISE,
    ],
    faq: [
      {
        q: "Qu'est-ce qu'une machine « par apprentissage » ?",
        a: "Une machine semi-numérique : elle garde la logique d'une machine conventionnelle et ajoute une assistance numérique, qui améliore la précision et la répétabilité. XYZ s'appuie sur la commande ProtoTRAK, conçue pour rendre la programmation accessible et intuitive.",
      },
      {
        q: 'Pour qui sont faites les machines XYZ par apprentissage ?',
        a: "Pour les ateliers de mécanique générale et de maintenance, les petites séries et les prototypes, et la formation : la prise en main est rapide pour des opérateurs habitués au conventionnel.",
      },
      {
        q: 'XYZ RLX ou XYZ RMX ?',
        a: "Le RLX est un tour (diamètre maximal usinable 780 mm, banc 3 000 mm), la RMX une fraiseuse. Les deux suivent la même logique par apprentissage : le choix dépend de vos pièces, et ils se complètent dans un même atelier.",
      },
      FAQ_SAV('XYZ'),
    ],
  },

  everising: {
    title: 'Scies Everising : scies à ruban et circulaires | ALMA',
    description:
      "Scies à ruban Everising (S, H, E, V) et scies circulaires ILA pour le débit d'atelier et les grandes sections. Installation et SAV en PACA et Occitanie.",
    h1: 'Scies Everising : modèles, usages et SAV dans le Sud',
    intro:
      "Everising est un fabricant taïwanais de scies à ruban et de scies circulaires, fondé en 1982. Du débit d'atelier aux grandes sections, ALMA vous accompagne du choix de la scie à sa mise en service.",
    sections: [
      {
        titre: 'Les séries et leurs usages',
        sousSections: [
          {
            titre: 'Everising S : scie à ruban automatique pendulaire',
            slug: 'everising-s',
            capacite: true,
            texte:
              "Débit automatique de pièces pleines ou profilées. La descente pendulaire de l'archet donne une coupe régulière. Pour la mécanique générale, la chaudronnerie, la maintenance et la sous-traitance.",
          },
          {
            titre: 'Everising ILA : scie circulaire automatique de production',
            slug: 'everising-ila',
            capacite: true,
            texte:
              "Débit rapide et précis de barres pleines ou profilées, avec une bonne qualité de coupe sur les pièces à tolérances serrées. Pour la production en série.",
          },
          {
            titre: 'Everising H : scie à ruban automatique horizontale',
            slug: 'everising-h',
            capacite: true,
            texte:
              "Pour les pièces lourdes et de grande dimension : mécanique lourde, énergie, construction métallique.",
          },
          {
            titre: 'Everising E : scie à ruban horizontale de production',
            slug: 'everising-e',
            capacite: true,
            texte:
              "Pour la production en série, avec un cycle de sciage automatisé et des cadences élevées.",
          },
          {
            titre: 'Everising V : scie à ruban pour blocs',
            slug: 'everising-v',
            capacite: true,
            texte:
              "Pour le sciage de blocs massifs, qui demande un grand dégagement et une forte rigidité : mécanique lourde, fonderie, énergie.",
          },
        ],
      },
      {
        titre: 'Pour quels ateliers',
        liste: [
          ...ATELIERS_DEBIT,
          'Pour les grandes sections (gammes H, E et V) : mécanique lourde, fonderie, énergie, construction métallique.',
        ],
      },
      SAV_REPRISE,
    ],
    faq: [
      {
        q: 'Scie à ruban ou scie circulaire ?',
        a: "La scie à ruban coupe les grandes sections : jusqu'à 460 mm de diamètre sur l'Everising S, et bien plus sur les gammes H et E. La scie circulaire vise le débit rapide et précis de barres et profilés de plus petite section, jusqu'à 230 mm sur l'Everising ILA. Le choix dépend de vos sections et de vos cadences.",
      },
      {
        q: 'Scie manuelle, semi-automatique ou automatique ?',
        a: "Les Everising S, ILA, H et E sont des scies automatiques : le cycle de coupe s'enchaîne, pour des débits réguliers. Pour une scie manuelle ou semi-automatique, regardez les gammes Tyro et IMET.",
      },
      FAQ_ALU,
      FAQ_SAV('Everising'),
    ],
  },

  imet: {
    title: "Scies IMET : scies à ruban et circulaires d'atelier | ALMA",
    description:
      "Scies à ruban IMET (BS, CUBO, KS) et scies circulaires SIRIO et VELOX pour le débit de l'acier et de l'aluminium. Installation et SAV en PACA et Occitanie.",
    h1: 'Scies IMET : modèles, usages et SAV dans le Sud',
    intro:
      "IMET est un constructeur italien de scies à ruban et de scies circulaires, avec plus de 50 ans d'expérience dans le débit des métaux. ALMA vous accompagne du choix de la scie à sa mise en service.",
    sections: [
      {
        titre: 'Les séries et leurs usages',
        sousSections: [
          {
            titre: 'IMET BS : scie à ruban pendulaire compacte',
            slug: 'imet-bs',
            capacite: true,
            texte:
              "Débit de profilés et de barres en chaudronnerie et en mécanique générale. Une solution compacte, fiable et facile à exploiter.",
          },
          {
            titre: 'IMET CUBO : scie à ruban pendulaire automatique',
            slug: 'imet-cubo',
            capacite: true,
            texte:
              "La même capacité que la BS, avec des cycles de coupe automatisés : plus de productivité et de répétabilité pour les débits réguliers.",
          },
          {
            titre: "IMET SIRIO : scie circulaire d'atelier",
            slug: 'imet-sirio',
            capacite: true,
            texte:
              "Débit précis des petites sections, avec une bonne qualité de coupe. Compacte, elle s'intègre facilement dans l'atelier.",
          },
          {
            titre: 'IMET VELOX : scie circulaire pour aluminium',
            slug: 'imet-velox',
            capacite: true,
            texte:
              "Conçue pour le débit de profilés aluminium, avec une coupe nette et régulière, essentielle pour des assemblages précis.",
          },
          {
            titre: 'IMET KS : scie à ruban pendulaire de grandes dimensions',
            slug: 'imet-ks',
            capacite: true,
            texte:
              "Pour les sections importantes et les pièces plus lourdes : chaudronnerie lourde, construction métallique, maintenance industrielle.",
          },
        ],
      },
      { titre: 'Pour quels ateliers', liste: ATELIERS_DEBIT },
      SAV_REPRISE,
    ],
    faq: [
      {
        q: 'Scie à ruban ou scie circulaire ?',
        a: "La scie à ruban coupe les plus grandes sections : jusqu'à 310 mm de diamètre sur l'IMET BS et la CUBO, 500 mm sur la KS. La scie circulaire vise le débit précis de petites sections, jusqu'à 120 mm sur la SIRIO et la VELOX. Le choix dépend de vos sections et de vos cadences.",
      },
      {
        q: 'Scie manuelle, semi-automatique ou automatique ?',
        a: "La CUBO est la version automatique, à capacité égale, de la scie à ruban BS : le cycle de coupe s'enchaîne, pour des débits réguliers et répétables. Le bon choix dépend de vos volumes : à étudier ensemble selon vos pièces.",
      },
      FAQ_ALU,
      FAQ_SAV('IMET'),
    ],
  },

  tyro: {
    title: 'Scies Tyro : débit aluminium et acier, butées | ALMA',
    description:
      "Scies circulaires Tyro pour l'aluminium (AL, Carfer) et l'acier (TP, Aqualab), tables à rouleaux et butées de mesure. Installation et SAV en PACA et Occitanie.",
    h1: 'Scies Tyro : modèles, usages et SAV dans le Sud',
    intro:
      "Tyro est une marque française de machines de coupe, présente depuis 1945. Elle est aussi connue sous le nom Roty & Fils / Tyro, ce qui explique le logo « ROTY ». ALMA vous accompagne du choix de la machine à sa mise en service.",
    sections: [
      {
        titre: 'Les séries et leurs usages',
        sousSections: [
          {
            titre: 'Tyro AL : scie circulaire carbure manuelle',
            slug: 'tyro-al',
            capacite: true,
            texte:
              "Débit manuel précis de profilés et de tubes, principalement en aluminium, pour des travaux ponctuels ou de petites séries.",
          },
          {
            titre: 'Tyro Carfer : scie circulaire carbure semi-automatique pour aluminium',
            slug: 'tyro-carfer',
            capacite: true,
            texte:
              "Débit semi-automatique de profilés aluminium : un bon compromis entre cadence, précision et simplicité d'utilisation.",
          },
          {
            titre: 'Tyro TP : scie circulaire abrasive semi-automatique pour acier',
            slug: 'tyro-tp',
            capacite: true,
            texte:
              "Débit de l'acier par disque abrasif, avec une répétabilité améliorée. Pour la chaudronnerie, la construction métallique et la maintenance.",
          },
          {
            titre: 'Tyro Aqualab : scie abrasive pour acier sous arrosage',
            slug: 'tyro-aqualab',
            capacite: true,
            texte:
              "L'arrosage limite l'échauffement : la coupe est plus régulière et le confort d'utilisation meilleur qu'avec une scie abrasive classique.",
          },
          {
            titre: 'Tables à rouleaux et butées de mesure',
            texte:
              "En accessoires : tables à rouleaux TRT (légère) et TRS (lourde), butées de mesure GUIDAL (manuelle à affichage digital), VISIONIC (au volant), TYROBUT (motorisée) et VISUMATIC (automatique), adaptables sur scie ou poinçonneuse.",
          },
        ],
      },
      { titre: 'Pour quels ateliers', liste: ATELIERS_DEBIT },
      SAV_REPRISE,
    ],
    faq: [
      {
        q: 'Scie à ruban ou scie circulaire ?',
        a: "Tyro propose des scies circulaires : au carbure pour l'aluminium, abrasives pour l'acier. Pour les plus grandes sections, une scie à ruban est souvent plus adaptée : voyez les gammes IMET et Everising.",
      },
      {
        q: 'Scie manuelle, semi-automatique ou automatique ?',
        a: "La Tyro AL est manuelle, pour les travaux ponctuels et les petites séries. La Carfer, la TP et l'Aqualab sont semi-automatiques, pour plus de répétabilité. Les butées de mesure, jusqu'à la VISUMATIC automatique, fiabilisent les longueurs de coupe.",
      },
      FAQ_ALU,
      FAQ_SAV('Tyro'),
    ],
  },

  // Extension D11 du 11/12 : Hartford (compacts LG et 5A, grandes capacités et portiques).
  hartford: {
    title: "Centres d'usinage Hartford : compacts LG, 5A et portiques | ALMA",
    description:
      "Centres d'usinage Hartford LG et 5A, centre HCMC et portiques HSA, SW et HSA-EA. SAV Ernault Services, exclusif Hartford en France. PACA et Occitanie.",
    h1: "Centres d'usinage Hartford : du centre compact au portique",
    intro:
      "Hartford est un constructeur taïwanais de centres d'usinage, des modèles compacts aux portiques de grande capacité. ALMA vous accompagne du choix de la machine à sa mise en service, avec le SAV Ernault Services.",
    sections: [
      {
        titre: 'Les séries et leurs usages',
        intro:
          "Deux centres compacts, le LG et le 5A, pour la plupart des ateliers. Pour les grandes pièces, un centre à fort enlèvement de copeaux et trois portiques.",
        sousSections: [
          {
            titre: 'Hartford LG : centre compact 3 ou 4 axes',
            slug: 'hartford-lg',
            capacite: true,
            texte:
              "Un centre d'usinage agile, à la structure rigide, dans un encombrement maîtrisé. Pour la mécanique générale, la sous-traitance et les pièces unitaires ou en petites séries.",
          },
          {
            titre: 'Hartford 5A : centre compact 5 axes',
            slug: 'hartford-5a',
            capacite: true,
            texte:
              "Pour les pièces complexes usinées en un seul serrage, avec des temps de cycle réduits. Mécanique de précision, aéronautique, médical, pièces techniques à forte valeur ajoutée.",
          },
          {
            titre: 'Hartford HCMC : grande capacité, fort enlèvement de copeaux',
            slug: 'hartford-hcmc',
            capacite: true,
            texte:
              "Pour les efforts de coupe importants et les cadences élevées, avec une stabilité mécanique renforcée : mécanique lourde, équipement industriel, énergie.",
          },
          {
            titre: "Hartford HSA : portique d'usinage agile",
            slug: 'hartford-hsa',
            capacite: true,
            texte:
              "Un portique de grandes dimensions qui garde une bonne dynamique, pour les pièces volumineuses : mécanique lourde, structures, énergie, industries de process.",
          },
          {
            titre: 'Hartford SW : portique à fort enlèvement de copeaux',
            slug: 'hartford-sw',
            capacite: true,
            texte:
              "Pour le fraisage intensif de pièces lourdes et massives, avec une bonne tenue géométrique sous de fortes contraintes.",
          },
          {
            titre: "Hartford HSA-EA : portique d'usinage 5 axes",
            slug: 'hartford-hsa-ea',
            capacite: true,
            texte:
              "L'usinage complet de pièces complexes et volumineuses en un nombre réduit de montages : aéronautique, énergie, mécanique lourde de précision.",
          },
        ],
      },
      {
        titre: 'Pour quels ateliers',
        liste: [
          "La mécanique générale et la sous-traitance qui veulent un centre d'usinage polyvalent dans un encombrement maîtrisé (LG).",
          'La mécanique de précision, l\'aéronautique et le médical, pour des pièces complexes en un seul serrage (5A).',
          'La mécanique lourde, l\'énergie et la fabrication de structures, pour les pièces lourdes et volumineuses (HCMC et portiques).',
        ],
      },
      {
        titre: 'Un centre Hartford LG1000 dans le Var (83)',
        installation: 'var-centre-usinage-hartford-lg1000',
        paragraphes: [
          "Un fabricant de pompes et d'actionneurs pour la pétrochimie, dans le Var (83), travaillait déjà depuis des années avec Ernault Services pour la maintenance de son centre d'usinage horizontal. Pour sa nouvelle machine, ALMA a proposé un centre Hartford LG1000 : la confiance déjà construite avec le SAV du réseau Arcane Group a fait pencher la balance.",
        ],
      },
      {
        titre: 'SAV Hartford et reprise',
        apresCatalogue: true,
        paragraphes: [
          "Ernault Services est le SAV exclusif en France des centres d'usinage Hartford depuis septembre 2010 (source : ernault.com). C'est aussi le SAV exclusif du réseau Arcane Group dont ALMA est membre : hotline, intervention sur site, réparation et pièces détachées, en Provence-Alpes-Côte d'Azur, en Occitanie et en Corse, et partout en France sur demande.",
          "Vous remplacez une machine ? Nous étudions la reprise de l'ancienne lors de l'achat de la neuve. ALMA ne vend pas de machines d'occasion. Des solutions de financement sont aussi possibles.",
        ],
        liens: [
          { href: '/ernault-services', label: 'Le SAV Ernault Services en détail' },
          { href: '/occasion', label: 'Demander une étude de reprise' },
          { href: '/services/financement', label: 'Financement' },
        ],
      },
    ],
    faq: [
      {
        q: "Quel centre d'usinage Hartford pour un petit atelier ?",
        a: "Le Hartford LG, centre 3 ou 4 axes agile : table jusqu'à 1 600 x 700 mm et charge jusqu'à 1 000 kg, dans un encombrement maîtrisé. Pour des pièces complexes en un seul serrage, le 5A. Le choix s'affine selon vos pièces : envoyez-nous un plan.",
      },
      {
        q: 'Hartford LG ou Hartford 5A ?',
        a: "Le LG usine en 3 ou 4 axes sur une table jusqu'à 1 600 x 700 mm : c'est le centre polyvalent de la mécanique générale. Le 5A usine en 5 axes, sur un plateau jusqu'à 800 mm de diamètre et 850 kg, pour des pièces complexes en un seul serrage.",
      },
      {
        q: "Portique ou centre d'usinage ?",
        a: "Les centres LG, 5A et HCMC couvrent les pièces jusqu'à 2 250 x 1 200 mm de table et 3 000 kg (HCMC). Les portiques prennent le relais pour les pièces très grandes ou très lourdes : jusqu'à 8 000 x 3 000 mm et 30 000 kg sur les HSA et HSA-EA.",
      },
      {
        q: 'Qui assure le SAV Hartford dans le Sud ?',
        a: "Ernault Services, SAV exclusif en France des centres Hartford depuis septembre 2010, et SAV exclusif du réseau Arcane Group dont ALMA est membre. Il intervient en Provence-Alpes-Côte d'Azur, en Occitanie et en Corse, et partout en France sur demande.",
      },
    ],
  },
};

export const getSeoMarque = (slug) => seoMarques[slug] || null;
