// Source unique du module Services : alimente le menu header, le footer,
// le hub /services et les pages détail /services/[slug].
// L'icône est une chaîne (résolue via une table d'icônes côté client) pour
// que ce module reste importable depuis les Server Components (metadata).

export const services = [
  {
    slug: 'installation-intervention',
    seoTitle: 'Installation et maintenance de machines-outils en PACA | ALMA',
    seoDescription:
      "Installation, mise en service et maintenance de machines-outils en PACA et Occitanie : préparation en atelier, intervention sur site, diagnostic et dépannage.",
    menuLabel: 'Installation & intervention',
    title: 'Installation & intervention sur site',
    // H1 aligné sur le title SEO (cahier 3.7) ; le titre court reste en surtitre.
    h1: 'Installation et maintenance de machines-outils en PACA et en Occitanie',
    tagline: "De la réception en atelier à la mise en route sur site, partout en France.",
    excerpt:
      "Préparation, installation et mise en service de vos machines-outils, puis intervention sur site partout en France par nos techniciens itinérants.",
    icon: 'Wrench',
    heroImage: '/images/services/services-hero.webp',
    externalUrl: 'https://ernault-services.com/installation-reparation-machines-outils/',
    ctaLabel: 'Demander une installation ou une intervention',
    intro: [
      "La préparation et l'installation d'une machine-outil sont des étapes essentielles pour garantir sa performance, sa précision et sa sécurité avant la mise en production. De la réception de la machine, neuve ou d'occasion, dans notre atelier jusqu'à sa mise en route sur site, chaque phase suit un protocole rigoureux pour une intégration optimale dans votre environnement de travail.",
    ],
    sections: [
      {
        title: 'Préparation et installation, un processus complet',
        text: ["Les étapes d'une installation, de l'étude de l'atelier à la mise en production :"],
        ordered: true,
        items: [
          "Étude de l'implantation : avant la livraison, ALMA prépare avec vous l'emplacement de la machine, les accès et, si la machine l'exige, les fondations.",
          "Réception et contrôle complet : vérification de tous les éléments mécaniques, électriques et électroniques.",
          "Préparation en atelier : optimisation, réglages, tests, et ajout d'options si nécessaire (diviseur, palpeurs, porte automatique…).",
          "Expédition et installation : acheminement puis mise en place dans l'implantation définitive sur site client.",
          "Mise en route et paramétrages finaux : derniers contrôles, prise en main client, et formation si besoin.",
          "Suivi en production : la hotline et les techniciens itinérants d'Ernault Services prennent le relais, pour le diagnostic à distance et l'intervention sur site.",
        ],
      },
      {
        title: 'Intervention sur site, partout en France',
        text: [
          "Au-delà de l'atelier, nous réalisons un diagnostic à distance puis intervenons directement sur site grâce à nos techniciens itinérants qualifiés, pour limiter les arrêts de production et garantir une remise en service optimale.",
        ],
        items: [
          "Tours, centres d'usinage, scies… : préventif, curatif, géométrie, rénovation, contrôle ballbar, installation ou déménagement.",
          "Couverture nationale : tous les départements sont couverts par un technicien formé et compétent.",
          "Service complet : recherche de panne, réparation, tests de fonctionnement, vérifications de sécurité et mise en route finale.",
        ],
      },
      {
        title: 'Ernault Services, le SAV qui prend le relais',
        text: [
          "L'installation et la maintenance sont assurées par Ernault Services, le SAV exclusif du réseau Arcane Group dont ALMA est membre, héritier de la maison Ernault (1892).",
          "Ernault Services intervient sur toutes les marques : une machine que vous n'avez pas achetée chez ALMA peut aussi être installée, déménagée ou dépannée.",
        ],
        links: [
          { href: '/ernault-services', label: 'Le SAV Ernault Services en détail' },
          { href: '/services/hotline-formations', label: 'Hotline et formations' },
        ],
      },
      {
        title: "Zone d'intervention",
        text: [
          "Basés à Marseille, nous intervenons en Provence-Alpes-Côte d'Azur, en Languedoc (Occitanie) et en Corse, et partout en France sur demande. Les techniciens itinérants d'Ernault Services couvrent tous les départements.",
        ],
        links: [
          { href: '#zone-intervention', label: "Départements et villes couverts" },
          { href: '/ernault-services#zone-intervention', label: 'La carte du réseau' },
        ],
      },
    ],
    // Section « Notre zone d'intervention » affichée sous le contenu (ancre #zone-intervention).
    zone: true,
    faq: [
      {
        q: 'Qui installe et met en service la machine ?',
        a: "ALMA organise le projet, de l'étude de l'implantation à la mise en production. La préparation, l'installation et la mise en route sont assurées par les techniciens d'Ernault Services, le SAV exclusif du réseau Arcane Group.",
      },
      {
        q: 'Intervenez-vous en PACA et en Occitanie ?',
        a: "Oui. Nous couvrons la Provence-Alpes-Côte d'Azur, le Languedoc (Gard, Hérault) et la Corse. Ailleurs en France, sur demande : les techniciens itinérants d'Ernault Services couvrent tous les départements.",
      },
      {
        q: "Intervenez-vous sur une machine qui n'a pas été achetée chez ALMA ?",
        a: "Oui. Ernault Services intervient sur toutes les marques : installation, déménagement, maintenance préventive ou curative, dépannage.",
      },
      {
        q: 'Que comprend la mise en route ?',
        a: "Les derniers contrôles et paramétrages, la prise en main par vos équipes et, si besoin, une formation. Ensuite, la hotline et les techniciens itinérants prennent le relais pour le diagnostic et l'intervention sur site.",
      },
    ],
  },
  {
    slug: 'hotline-formations',
    menuLabel: 'Hotline & formations',
    title: 'Hotline clients & formations',
    tagline: "Une équipe technique au téléphone pour vous répondre et poser un diagnostic.",
    excerpt:
      "Assistance téléphonique par nos techniciens pour vous aiguiller, poser un diagnostic à distance, et former vos équipes.",
    icon: 'LifeBuoy',
    heroImage: '/images/services/hotline-hero.jpg',
    externalUrl: 'https://ernault-services.com/hotline-formation/',
    ctaLabel: 'Contacter la hotline',
    intro: [
      "Avant de programmer une intervention, nos équipes techniques sont disponibles au téléphone pour répondre à vos questions et poser un premier diagnostic. Grâce à nos techniciens qualifiés, nous pouvons souvent résoudre le problème à distance et limiter les arrêts de production.",
    ],
    sections: [
      {
        title: 'Une assistance qui vous aiguille',
        items: [
          "Réponse à vos questions techniques par une équipe qualifiée.",
          "Diagnostic à distance avant toute intervention sur site.",
          "Résolution à distance quand c'est possible, pour éviter un déplacement.",
        ],
      },
      {
        title: 'Formations',
        text: [
          "À l'issue d'une installation ou sur simple demande, nous organisons des formations client pour une prise en main complète de votre machine et de ses options.",
        ],
      },
    ],
  },
  {
    slug: 'options-machines-outils',
    menuLabel: 'Options & optimisations',
    title: 'Options & optimisations machines-outils',
    tagline: "Diviseurs, palpeurs, robotisation : améliorez les performances de votre machine.",
    excerpt:
      "Intégration d'options, de palpeurs de mesure et de robots pour améliorer la performance, la précision et la productivité de vos machines.",
    icon: 'Puzzle',
    heroImage: '/images/services/options-hero.jpg',
    externalUrl: 'https://ernault-services.com/options-machines-outils/',
    ctaLabel: 'Étudier une option ou une automatisation',
    intro: [
      "Nous proposons un service complet d'intégration de process, d'ajout d'options et de préparation à la robotisation pour optimiser les performances et la productivité de vos machines-outils, sur tours comme sur centres d'usinage.",
    ],
    sections: [
      {
        title: 'Des options sur mesure',
        text: [
          "Nous améliorons les capacités d'origine de votre machine en ajoutant des options techniques adaptées à vos besoins de production :",
        ],
        items: [
          'Diviseur (4ᵉ axe)',
          'Tilting (5ᵉ axe)',
          'Ajout de règle linéaire',
          'Porte(s) automatique(s)',
          'Soufflage',
          'Pressurisation',
        ],
      },
      {
        title: 'Intégration de palpeurs pièce et outil',
        text: [
          "Fourniture et intégration de palpeurs Renishaw, Heidenhain, Blum… sur une large variété de commandes numériques (Fanuc, Heidenhain, Siemens, NUM, Mitsubishi). Les gains :",
        ],
        items: [
          'Contrôle automatique des pièces et des outils',
          'Correction dynamique des offsets',
          'Réduction des erreurs de réglage',
          'Meilleure qualité et répétabilité',
          'Temps de cycle réduits',
        ],
      },
      {
        title: 'Préparation à la robotisation',
        text: [
          "Pour accompagner votre atelier vers l'industrie du futur, nous intégrons des solutions automatisées, notamment les robots Robojob, référence en automatisation d'usinage.",
        ],
        items: [
          "Intégration de robots sur tours CNC et centres d'usinage",
          'Configuration du système selon vos besoins de production',
          'Mise en marche en conditions réelles',
          'Optimisation du process robotisé',
        ],
      },
    ],
  },
  {
    slug: 'financement',
    menuLabel: 'Financement',
    title: 'Financement',
    tagline: "Des solutions personnalisées, via notre partenaire financier.",
    excerpt:
      "ALMA vous propose des solutions de financement adaptées à votre projet, via notre partenaire financier.",
    icon: 'Banknote',
    heroImage: '/images/services/financement-hero.jpg',
    externalUrl: null,
    ctaLabel: 'Parler de votre financement',
    intro: [
      "ALMA Machines-Outils vous propose des solutions de financement personnalisées en fonction de vos attentes, via notre partenaire financier. Nous connaissons bien les problématiques que rencontrent nos clients et savons y répondre.",
    ],
    sections: [
      {
        title: 'Nos atouts',
        items: [
          'Rapidité de réponse',
          'Prise de risque supérieure sur les dossiers « difficiles »',
          'Solutions de location',
        ],
      },
    ],
  },
];

// FAQ de la page /ernault-services (affichée sur la page et balisée en FAQPage).
// Uniquement des faits déjà publiés sur le site ou sourcés dans le cahier SEO.
export const ernaultFaq = [
  {
    q: 'Intervenez-vous en PACA et en Occitanie ?',
    a: "Oui. ALMA Machines-Outils couvre la région Provence-Alpes-Côte d'Azur, le Gard, l'Hérault et la Corse. Les techniciens itinérants d'Ernault Services interviennent sur site dans tous les départements, y compris en Île-de-France : la couverture est nationale.",
  },
  {
    q: 'Comment joindre la hotline ?',
    a: "La hotline clients d'Ernault Services est gratuite. Un technicien vous pose des questions, établit un premier diagnostic à distance et résout le problème sans déplacement quand c'est possible. Vous pouvez aussi appeler ALMA au +33 6 03 31 56 88.",
  },
  {
    q: "Intervenez-vous sur une machine qui n'a pas été achetée chez ALMA ?",
    a: "Oui. Ernault Services intervient aussi sur les machines d'autres marques que celles vendues par ALMA : installation, maintenance, dépannage. Décrivez-nous votre machine : marque, modèle, année, commande numérique et défaut constaté.",
  },
  {
    q: 'Pouvez-vous fournir des pièces détachées ?',
    a: "Oui. Ernault Services gère 100 000 références de pièces détachées, dont 12 000 en stock : pièces hydrauliques, pneumatiques, électroniques, électriques et mécaniques.",
  },
  {
    q: 'Proposez-vous des formations ?',
    a: "Oui. À l'issue d'une installation ou sur simple demande, une formation est organisée pour la prise en main de la machine et de ses options par vos opérateurs.",
  },
];

export function getService(slug) {
  return slug ? services.find((s) => s.slug === slug) || null : null;
}
