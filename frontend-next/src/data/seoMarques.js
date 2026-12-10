// Contenus SEO des pages marques refondues (cahier SEO 3.2 et 3.9).
// Uniquement des faits tirés de machines.json, brandDescriptions.json, installations.js et du kit.
// Statut de distribution non confirmé : jamais « distributeur officiel » ni « exclusif ».
// Une marque absente de ce fichier garde le gabarit d'origine.

export const seoMarques = {
  cmz: {
    title: 'Tour CMZ : tours CNC neufs en PACA et Occitanie | ALMA',
    description:
      'Tours CNC CMZ neufs (séries TTS, TTL, TD, TA) avec installation et SAV dans le Sud. Catalogue CMZ en PDF, cas client à Carros, étude de vos pièces.',
    h1: "Tours CMZ : tours CNC pour l'industrie du Sud de la France",
    intro:
      "ALMA vous accompagne sur les tours CNC CMZ, en direct constructeur. Cinq séries sont présentées sur notre site, du tour de décolletage au tour de production pour pièces longues.",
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
};

export const getSeoMarque = (slug) => seoMarques[slug] || null;
