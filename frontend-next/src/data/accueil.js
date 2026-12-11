// Textes ajoutés à l'accueil (cahier SEO 3.1). Uniquement des faits déjà publiés sur le site
// (zone validée, SAV Ernault Services, réseau Arcane Group, reprise, pas de sous-traitance).
// nbMarques est calculé depuis brands_simple.json par la page serveur.

export const accueilIntro = [
  "ALMA Machines-Outils vend des machines-outils industrielles neuves, en direct constructeur, aux ateliers de Provence-Alpes-Côte d'Azur et d'Occitanie. Nous n'avons pas de stock à écouler : nous partons de vos pièces, de vos cadences et des contraintes de votre atelier pour choisir la machine.",
  "Tournage, fraisage, rectification, électroérosion, mesure, tôlerie, chaudronnerie : chaque gamme regroupe des constructeurs que nous connaissons, et nous suivons le projet jusqu'à la mise en service.",
];

export const accueilSav = [
  "Vous traitez avec ALMA, à Marseille, du choix de la machine à sa mise en production.",
  "Le SAV est assuré par Ernault Services, le SAV exclusif du réseau Arcane Group dont ALMA est membre : hotline, intervention sur site, réparation et pièces détachées. Ernault Services intervient sur toutes les marques, en PACA, en Occitanie et en Corse, et partout en France sur demande.",
];

export const accueilReprise = [
  "Vous remplacez une machine ? Lors de l'achat d'une machine neuve, nous étudions la reprise de l'ancienne. Décrivez-la en quelques mots : marque, modèle, année, état.",
  "ALMA ne vend pas de machines d'occasion et n'a pas de stock : la reprise accompagne un projet neuf.",
];

export const accueilFaq = (nbMarques) => [
  {
    q: 'Quelles marques distribuez-vous ?',
    a: `Nous proposons les machines neuves de ${nbMarques} constructeurs, dont CMZ (tours CNC), Geminis (tours lourds), Hartford et Akira Seiki (centres d'usinage), Soraluce (fraiseuses), HACO (tôlerie), Spaleck (ébavurage) et Wenzel (machines à mesurer). La liste complète est sur la page Marques.`,
  },
  {
    q: 'Intervenez-vous en Occitanie ?',
    a: "Oui. Nous accompagnons les ateliers de Provence-Alpes-Côte d'Azur, du Languedoc et de toute l'Occitanie, ainsi que de Corse. Partout ailleurs en France, sur demande, avec le réseau Arcane Group et les techniciens d'Ernault Services.",
  },
  {
    q: 'Qui assure le SAV des machines ?',
    a: "Ernault Services, le SAV exclusif du réseau Arcane Group dont ALMA est membre : hotline, intervention sur site, réparation et pièces détachées. Ernault Services intervient aussi sur les machines d'autres marques.",
  },
  {
    q: 'Reprenez-vous une machine lors d\'un achat neuf ?',
    a: "Oui. Lors de l'achat d'une machine neuve, nous étudions la reprise de celle que vous remplacez. ALMA ne vend pas de machines d'occasion et n'a pas de stock.",
  },
  {
    q: "Réalisez-vous de l'usinage en sous-traitance ?",
    a: "Non. ALMA vend des machines-outils et ne fabrique pas de pièces pour des tiers. Si vous êtes un atelier et que vous voulez internaliser une production ou augmenter votre capacité, nous vous aidons à choisir la machine.",
  },
];
