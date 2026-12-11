// Outils communs aux fichiers SEO (titles et méta descriptions).
// Règles contrôlées au build par scripts/check-seo.mjs (cahier SEO, lot 0) :
// title de 40 à 65 caractères, description de 140 à 160, aucun doublon, aucun tiret cadratin ni demi-cadratin.
// Ces fichiers n'importent que d'autres fichiers de ce dossier : le script de contrôle les charge sans Next.

export const TITLE_MIN = 40;
export const TITLE_MAX = 65;
export const DESC_MIN = 140;
export const DESC_MAX = 160;

// Premier candidat dont la longueur tient dans [min, max] ; à défaut le premier candidat
// (le contrôle de build signalera alors la page).
export const premierQuiTient = (candidats, min = TITLE_MIN, max = TITLE_MAX) => {
  const liste = candidats.filter(Boolean);
  return liste.find((c) => c.length >= min && c.length <= max) || liste[0] || '';
};

// Assemble des phrases dans l'ordre, en sautant celles qui feraient dépasser max.
export const composer = (phrases, max = DESC_MAX) =>
  phrases.filter(Boolean).reduce((texte, phrase) => {
    const suite = texte ? `${texte} ${phrase}` : phrase;
    return suite.length <= max ? suite : texte;
  }, '');

export const minusculeInitiale = (s) => (s ? s.charAt(0).toLowerCase() + s.slice(1) : s);

// Corrections orthographiques appliquées aux seules métadonnées : les données des fiches
// (machines.json, categories.json) ne sont pas modifiées ici.
const CORRECTIONS = [
  [/éléctroérosion/g, 'électroérosion'],
  [/capacitées/g, 'capacités'],
  [/grandes capacité(?!s)/g, 'grande capacité'],
  [/controleur/g, 'contrôleur'],
  [/\butra\b/g, 'ultra'],
  [/dynanisme/g, 'dynamisme'],
  [/Poiconneuse|Poinconneuse/g, 'Poinçonneuse'],
  [/pendualire/g, 'pendulaire'],
  [/interieure?/g, 'intérieure'],
  [/exterieure?/g, 'extérieure'],
  [/Sysèmes/g, 'Systèmes'],
  [/perçeuses/g, 'perceuses'],
  [/charriot/g, 'chariot'],
  [/\bboites\b/g, 'boîtes'],
  [/Tour horizontaux/g, 'Tours horizontaux'],
  [/Tour cyclés/g, 'Tour cyclé'],
  [/juqu'à|jusquà/g, "jusqu'à"],
  [/double colonnes/g, 'double colonne'],
  [/de tours numérique$/g, 'de tours numériques'],
];
export const corriger = (s) => CORRECTIONS.reduce((t, [re, rep]) => t.replace(re, rep), s || '');

// Capacité lisible : « Ømaxi usinable 460mm, Lg banc 400mm » devient « Ø maxi usinable 460 mm, banc 400 mm ».
export const capaciteLisible = (s) =>
  corriger(s)
    .replace(/Ømaxi/g, 'Ø maxi')
    .replace(/\bLg banc\b/g, 'banc')
    .replace(/\bLg\b/g, 'longueur')
    .replace(/(\d)\.(\d{3})/g, '$1 $2')
    .replace(/\b(\d)(\d{3})(?=\s?(mm|kg|x)\b)/g, '$1 $2')
    .replace(/, tube lg$/, '')
    .replace(/, ([A-Z])(?=[a-zé])/g, (m, l) => `, ${l.toLowerCase()}`)
    .replace(/(\d)(mm|kg|kW|A|T)\b/g, '$1 $2')
    .replace(/\s+,/g, ',')
    .replace(/\s*;\s*/g, ', ')
    .replace(/\s{2,}/g, ' ')
    .replace(/[.\s]+$/, '')
    .trim();
