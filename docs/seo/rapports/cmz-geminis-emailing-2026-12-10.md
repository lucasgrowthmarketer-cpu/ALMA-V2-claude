# CMZ, Geminis et emailing SAV · 10/12/2026

Branche `seo/petites-machines` (suite du lot petites machines). Build OK après chaque point. Non fusionnée.

## 1. État avant refonte
Rien n'était refondu : `/marque/cmz` et `/marque/geminis` avaient une méta générique avec coquille (« CMZneuves », « GEMINISneuves »), sans FAQ. Les fiches CMZ avaient un title automatique (« CMZ TTS - Tour numérique… »), sans méta ni FAQ. Aucune page ne liait l'installation Technidrill, hors `/installations`.

## 2. Refonte (cahier 3.2, 3.3, ligne Geminis de 3.9)
| Page | Title | Méta | H1 |
|---|---|---|---|
| `/marque/cmz` | Tour CMZ : tours CNC neufs en PACA et Occitanie \| ALMA | texte exact du cahier (147 car.) | Tours CMZ : tours CNC pour l'industrie du Sud de la France |
| `/machine/cmz-tts` | CMZ TTS : tour CNC, caractéristiques et catalogue \| ALMA | Ø 120 mm, banc 638 mm, axe X3 (150 car.) | Tour CNC CMZ TTS |
| `/machine/cmz-ttl` | CMZ TTL : … \| ALMA | Ø 220 mm, banc 800 mm, axe X3 (151 car.) | Tour CNC CMZ TTL |
| `/machine/cmz-td` | CMZ TD : … \| ALMA | Ø 550 mm, bancs 800 ou 1 350 mm (154 car.) | Tour CNC CMZ TD |
| `/machine/cmz-ta` | CMZ TA : … \| ALMA | Ø 460 mm, bancs 400, 640 ou 1 100 mm (145 car.) | Tour CNC CMZ TA |
| `/marque/geminis` | Tours Geminis : tours lourds et multifonctions \| ALMA | GT, GM, installation et SAV en PACA et Occitanie (159 car.) | Tours Geminis : modèles, usages et SAV dans le Sud |

- CMZ : 5 séries en H3 (TA, TD, TD Long, TTL, TTS), applications et secteurs, Technidrill à Carros, occasion (renvoi vers la reprise), FAQ de 5 questions, CTA « Étudier votre pièce avec nous », JSON-LD CollectionPage + ItemList (Product sans offre) + BreadcrumbList + FAQPage.
- Fiches CMZ : pour quelles pièces, tableau des caractéristiques (données de `machines.json`), options et automatisation (RoboJob, sans promesse de compatibilité), documentation (catalogue), FAQ de 3 questions + FAQPage. Le TA renvoie vers Technidrill.
- Geminis : GT et GM en H3 avec tableau « caractéristiques techniques », pour quels ateliers, installation et SAV (Arcane, Ernault), FAQ de 4 questions.
- Gabarits existants : sections ajoutées via `src/data/seoMarques.js` et `src/data/seoMachines.js`. Aucun contenu existant retiré : les textes « À propos » et les descriptions des fiches restent en place.
- Formulation : « ALMA vous accompagne sur les tours CMZ / Geminis ». Jamais « distributeur officiel ».

## 3. Emailing SAV
`docs/emailings/2026-12-maintenance-sav/` : `emailing.html` (18,7 Ko), `objet.md`, `apercu-desktop.png`, `apercu-mobile.png`. Image de la carte : `frontend-next/public/images/email/alma-zone-intervention-arcane.jpg`, en ligne après fusion et déploiement.

## 4. [À VALIDER PAR LUCAS] contenus existants laissés en place
- Description CMZ (`brandDescriptions.json`, section « À propos ») : « environ 8-10 % du chiffre d'affaires en R&D », « presque 3 tours par jour », « plus de 30 000 unités », « plus de 75 ans ». Chiffres non sourcés dans le kit.
- Description Geminis : « En tant que revendeur agréé ». Statut non confirmé (cahier §1). Même formule dans le texte bas de page des gammes (`CategoryPageClient`).
- Coquilles dans des fiches existantes : `cmz-td-long` (« Sur le marché de la machine-outil neuves »), `geminis-gm` (« En, les machines GEMINIS GM »).

## 5. Non fait
- Requête « cmz tour revolver avec passage de broche de 40 mm » : aucune donnée de passage de barre dans les fiches.
- FEDER Région Sud sur la page Geminis : montant et calendrier à revérifier avant publication (cahier §11).
- Secteurs clients CMZ complémentaires : à fournir par JB.

## 6. À vérifier en local (`cd frontend-next && npm run dev`)
`/marque/cmz`, `/marque/geminis`, `/machine/cmz-tts`, `/machine/cmz-ttl`, `/machine/cmz-td`, `/machine/cmz-ta`, `/` (bloc machines accessibles + mention « Avis Google »), `/gamme/usinage`.
