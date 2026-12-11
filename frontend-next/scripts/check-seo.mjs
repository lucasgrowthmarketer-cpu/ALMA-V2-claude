// Contrôle SEO lancé avant `next build` (cahier SEO 2026-12, lot 0, point 2).
// Échoue (code 1) si :
//   - un title sort de 40 à 65 caractères ;
//   - une méta description sort de 140 à 160 caractères ;
//   - deux pages partagent un title ou une description ;
//   - un texte du site contient un tiret cadratin (U+2014) ou demi-cadratin (U+2013).
// Compatible Node 18 (image Docker de Railway) : les fichiers de src/content/seo sont copiés
// en .mjs dans un dossier temporaire, et les JSON sont lus avec fs.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const RACINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const lire = (rel) => fs.readFileSync(path.join(RACINE, rel), 'utf8');
const lireJson = (rel) => JSON.parse(lire(rel));

// Copie un dossier de modules ESM en .mjs (imports relatifs réécrits) et renvoie le dossier.
const TEMP = fs.mkdtempSync(path.join(os.tmpdir(), 'alma-seo-'));
const copierModules = (relDossier, fichiers) => {
  for (const f of fichiers) {
    const source = lire(path.join(relDossier, f)).replace(/from '(\.\/[^']+)\.js'/g, "from '$1.mjs'");
    fs.writeFileSync(path.join(TEMP, f.replace(/\.js$/, '.mjs')), source);
  }
};
const importer = (nom) => import(pathToFileURL(path.join(TEMP, nom.replace(/\.js$/, '.mjs'))).href);

const dossierSeo = 'src/content/seo';
copierModules(dossierSeo, fs.readdirSync(path.join(RACINE, dossierSeo)).filter((f) => f.endsWith('.js')));
// Données JS sans import (lisibles telles quelles).
copierModules('src/data', ['seoMarques.js', 'seoMachines.js', 'installations.js', 'services.js']);

const { construireRegistre } = await importer('registre.js');
const { TITLE_MIN, TITLE_MAX, DESC_MIN, DESC_MAX } = await importer('outils.js');
const { seoMarques } = await importer('seoMarques.js');
const { seoMachines } = await importer('seoMachines.js');
const { installations } = await importer('installations.js');
const { services } = await importer('services.js');

const slugsCatalogues = (() => {
  const m = lire('src/data/catalogues.js').match(/BRAND_CATALOGUE_SLUGS\s*=\s*\[([\s\S]*?)\]/);
  return m ? [...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1]) : [];
})();

const registre = construireRegistre({
  marques: lireJson('src/data/brands_simple.json'),
  machines: lireJson('src/data/machines.json'),
  categories: lireJson('src/data/categories.json'),
  articlesBlog: lireJson('public/blogData.json').articles || [],
  installationsSite: installations,
  servicesSite: services,
  seoMarques,
  seoMachines,
  cataloguesMarques: slugsCatalogues,
});

const erreurs = [];

// 1. Longueurs.
for (const p of registre) {
  const t = p.title || '';
  const d = p.description || '';
  if (t.length < TITLE_MIN || t.length > TITLE_MAX) {
    erreurs.push(`${p.chemin} : title de ${t.length} caractères (attendu ${TITLE_MIN} à ${TITLE_MAX}) « ${t} »`);
  }
  if (d.length < DESC_MIN || d.length > DESC_MAX) {
    erreurs.push(`${p.chemin} : description de ${d.length} caractères (attendu ${DESC_MIN} à ${DESC_MAX}) « ${d} »`);
  }
}

// 2. Doublons.
for (const champ of ['title', 'description']) {
  const vus = new Map();
  for (const p of registre) {
    const v = (p[champ] || '').trim().toLowerCase();
    if (!v) continue;
    if (vus.has(v)) erreurs.push(`${champ} en double : ${vus.get(v)} et ${p.chemin} « ${p[champ]} »`);
    else vus.set(v, p.chemin);
  }
}

// 3. Tirets cadratin et demi-cadratin dans les textes du site.
const TIRETS = /[–—]/;
const fichiersTexte = [];
const parcourir = (rel) => {
  const abs = path.join(RACINE, rel);
  for (const e of fs.readdirSync(abs, { withFileTypes: true })) {
    const r = path.join(rel, e.name);
    if (e.isDirectory()) parcourir(r);
    else if (/\.(js|jsx|mjs|json|md|txt)$/.test(e.name)) fichiersTexte.push(r);
  }
};
parcourir('src');
for (const f of fs.readdirSync(path.join(RACINE, 'public'))) {
  if (/\.(json|txt)$/.test(f)) fichiersTexte.push(path.join('public', f));
}
for (const p of registre) {
  if (TIRETS.test(`${p.title} ${p.description}`)) erreurs.push(`${p.chemin} : tiret cadratin ou demi-cadratin dans le title ou la description`);
}
for (const f of fichiersTexte) {
  lire(f).split('\n').forEach((ligne, i) => {
    if (TIRETS.test(ligne)) erreurs.push(`${f}:${i + 1} : tiret cadratin ou demi-cadratin`);
  });
}

fs.rmSync(TEMP, { recursive: true, force: true });

if (erreurs.length) {
  console.error(`\nContrôle SEO : ${erreurs.length} erreur(s)\n`);
  for (const e of erreurs) console.error(`  - ${e}`);
  console.error('\nCorriger avant de builder (règles : docs/seo/CAHIER-DES-CHARGES-SEO-2026-12.md, section 2).\n');
  process.exit(1);
}
console.log(`Contrôle SEO : ${registre.length} pages, titles, descriptions et tirets conformes.`);
