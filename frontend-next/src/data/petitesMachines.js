// Textes partagés des blocs « machines accessibles » (accueil, /gamme/usinage, pages marques).
// Cahier SEO section 6 : arguments sans aucun chiffre, aucun prix.

// Bloc « Machines accessibles, livrées rapidement » de l'accueil : 6 cartes, dans cet ordre.
// 11/12 : Hartford LG ajoutée en tête (centre d'usinage CN), à la place de la deuxième scie
// (Everising S, toujours sur sa page marque, sa fiche et dans le filtre de la gamme usinage).
export const HOME_ACCESSIBLE_SLUGS = ['hartford-lg', 'akira-pc', 'xyz-rlx', 'zmm-cu', 'xyz-rmx', 'imet-bs'];

// Les blocs ne s'affichent qu'avec au moins 4 machines étiquetées (cahier SEO section 6).
export const MIN_ACCESSIBLE = 4;

export const ACCESSIBLE_ARGUMENTS = [
  {
    title: 'Réintégrer des opérations sous-traitées',
    text: "Les petites séries, reprises et perçages que vous confiez aujourd'hui à un sous-traitant peuvent revenir dans votre atelier.",
  },
  {
    title: 'Libérer une grosse machine des petites séries',
    text: "Votre centre d'usinage principal reste dédié aux pièces qui le justifient.",
  },
  {
    title: 'Des délais courts',
    text: 'Des machines choisies aussi pour leur délai de livraison : votre atelier produit plus tôt.',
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
    title: 'Solutions de financement',
    text: 'Des solutions de financement adaptées à votre projet, dont la location.',
    href: '/services/financement',
  },
];
