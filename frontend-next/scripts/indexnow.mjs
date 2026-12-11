// Envoi des URL modifiées à IndexNow (Bing, Yandex, Seznam...), cahier SEO, lot 0, point 10.
// À lancer à la main par Lucas APRÈS le déploiement Railway, jamais au build.
//
// Usage (depuis frontend-next/) :
//   node scripts/indexnow.mjs /marque/cmz /machine/cmz-ta          URL données une à une
//   node scripts/indexnow.mjs --depuis 2026-12-11                  pages du sitemap en ligne modifiées depuis cette date
//   node scripts/indexnow.mjs --depuis 2026-12-11 --simulation     affiche la liste sans rien envoyer
//
// Une réponse 200 ou 202 veut dire « reçu », pas « indexé ».
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HOTE = 'www.alma-machines-outils.fr';
const BASE = `https://${HOTE}`;
const RACINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// La clé est le nom du fichier .txt de 32 caractères hexadécimaux dans public/ (son contenu est la clé).
const fichierCle = fs.readdirSync(path.join(RACINE, 'public')).find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (!fichierCle) {
  console.error('Fichier clé IndexNow introuvable dans public/.');
  process.exit(1);
}
const CLE = fs.readFileSync(path.join(RACINE, 'public', fichierCle), 'utf8').trim();

const args = process.argv.slice(2);
const simulation = args.includes('--simulation');
const iDepuis = args.indexOf('--depuis');
const depuis = iDepuis >= 0 ? args[iDepuis + 1] : null;
const chemins = args.filter((a, i) => !a.startsWith('--') && !(iDepuis >= 0 && i === iDepuis + 1));

let urls = [];
if (depuis) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(depuis)) {
    console.error('Date attendue au format AAAA-MM-JJ après --depuis.');
    process.exit(1);
  }
  const xml = await (await fetch(`${BASE}/sitemap.xml`)).text();
  const entrees = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({
    loc: m[1].match(/<loc>(.*?)<\/loc>/)?.[1],
    lastmod: m[1].match(/<lastmod>(.*?)<\/lastmod>/)?.[1] || '',
  }));
  urls = entrees.filter((e) => e.loc && e.lastmod.slice(0, 10) >= depuis).map((e) => e.loc);
} else {
  urls = chemins.map((c) => (c.startsWith('http') ? c : `${BASE}${c.startsWith('/') ? c : `/${c}`}`));
}

urls = [...new Set(urls)].filter((u) => u.startsWith(BASE));
if (!urls.length) {
  console.error('Aucune URL à envoyer. Exemple : node scripts/indexnow.mjs /marque/cmz');
  process.exit(1);
}

console.log(`${urls.length} URL :`);
for (const u of urls) console.log(`  ${u}`);
if (simulation) {
  console.log('\nSimulation : rien n\'a été envoyé.');
  process.exit(0);
}

// 10 000 URL au maximum par envoi (limite IndexNow).
for (let i = 0; i < urls.length; i += 10000) {
  const lot = urls.slice(i, i + 10000);
  const reponse = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOTE, key: CLE, keyLocation: `${BASE}/${fichierCle}`, urlList: lot }),
  });
  console.log(`\nIndexNow : HTTP ${reponse.status} ${reponse.statusText} (${lot.length} URL)`);
  if (reponse.status === 200 || reponse.status === 202) {
    console.log('Reçu par IndexNow. Cela ne garantit pas l\'indexation.');
  } else {
    console.log(await reponse.text());
    process.exitCode = 1;
  }
}
