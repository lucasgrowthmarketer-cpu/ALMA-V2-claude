// Textes partagés des blocs « petites machines » (accueil, /gamme/usinage, pages marques).
// Cahier SEO section 6 : arguments sans aucun chiffre, aucun prix.

// Bloc « Équiper un petit atelier » de l'accueil : 6 cartes, dans cet ordre.
export const HOME_COMPACT_SLUGS = ['akira-pc', 'xyz-rmx', 'xyz-rlx', 'zmm-cu', 'everising-s', 'imet-bs'];

// Le bloc ne s'affiche qu'avec au moins 4 machines étiquetées (cahier SEO section 6).
export const MIN_COMPACT = 4;

export const COMPACT_ARGUMENTS = [
  {
    title: 'Réintégrer des opérations sous-traitées',
    text: "Les petites séries, reprises et perçages que vous confiez aujourd'hui à un sous-traitant peuvent revenir dans votre atelier.",
  },
  {
    title: 'Libérer une grosse machine des petites séries',
    text: "Votre centre d'usinage principal reste dédié aux pièces qui le justifient.",
  },
  {
    title: 'Le même SAV que les grosses machines',
    text: 'Installation, hotline et intervention sur site par Ernault Services, comme pour toute machine vendue par ALMA.',
    href: '/ernault-services',
  },
  {
    title: 'Reprise de votre ancienne machine',
    text: "Nous étudions la reprise de la machine que vous remplacez, lors de l'achat de la neuve.",
    href: '/occasion',
  },
  {
    title: 'Financement',
    text: 'Des solutions de financement, dont la location, via notre partenaire financier.',
    href: '/services/financement',
  },
];
