# Petites machines à rotation rapide · 10/12/2026

Branche : `seo/petites-machines`, créée depuis `seo/rattrapage-novembre` (elle contient donc aussi le rattrapage). Build OK (215 pages). Non fusionnée.
Référence : cahier SEO, section 6. Aucun nouveau design : la carte machine des gammes, les pastilles de filtre, la liste à coches d'Ernault Services et le bandeau catalogue des pages marques sont réutilisés.

## 1. Machines étiquetées `compacte` (15)
Champ `"etiquettes": ["compacte"]`, posé dans `machines.json` **et** `categories.json`.

| Marque | Modèles étiquetés | Écartés, et pourquoi (d'après `machines.json`) |
|---|---|---|
| Akira Seiki | **PC** (table 1 500 x 600 mm, 1 000 kg), **SV** (table 2 750 x 950 mm, 3 600 kg) | V (4 300 kg), HV (même table que la SV, orientée gros enlèvement), SV XP, 5-AX, RMV (aucune dimension dans les données) |
| XYZ | RLX, RMX | aucun |
| Tyro | Al, Carfer, TP, Aqualab (scies jusqu'à 140 mm en tube) | Alumatic (coupe jusqu'à 3 000 mm), 2 tables à rouleaux et 4 butées de mesure (accessoires, pas des machines) |
| ZMM | CU | CUXXRD, LS, LT, CXT (gamme CU demandée seule) |
| Everising | S (460 mm), ILA (230 mm) | H (2 500 mm), E (860 mm), V (scie à bloc) |
| IMET | BS, Cubo, Sirio, Velox | KS (« grandes dimensions ») |

**Akira, les deux plus compacts** : la PC est sans ambiguïté la plus petite. Pour la seconde, les données ne départagent pas la SV et la HV (même table maxi, même charge maxi). J'ai retenu la SV, centre d'usinage de base de la gamme. Le catalogue PDF Akira ne contient pas de texte exploitable pour trancher.

## 2. Ce qui a été ajouté
- **Accueil** : bloc « Équiper un petit atelier », entre « Pourquoi Alma ? » et les avis. 6 cartes (Akira PC, XYZ RMX, XYZ RLX, ZMM CU, Everising S, IMET BS), bouton « Demander une sélection adaptée à votre budget » vers `/contact`, lien « Toutes les machines compactes » vers la section de `/gamme/usinage`.
- **/gamme/usinage** : section H2 « Petits centres d'usinage et machines compactes » (ancre `#machines-compactes`), avec les 5 arguments et deux boutons : « Afficher les 7 machines compactes », qui active le filtre et remonte à la grille, et « Demander une sélection adaptée à votre budget ».
- **Filtre** : pastille « Compactes (n) » dans la barre de filtres. C'est un état côté navigateur, sans nouvelle URL. Elle apparaît sur toute gamme qui compte au moins 4 machines compactes : usinage (7) et chaudronnerie (8, avec Tyro et IMET). La section H2 n'existe que sur usinage.
- **Pages marques** Akira, XYZ, Tyro, ZMM, Everising, IMET : encadré « Modèles compacts » sous le bandeau catalogue, avec les modèles en liens, « Demander une sélection adaptée à votre budget » et « Pourquoi une machine compacte ? ». Les autres marques n'ont pas d'encadré.
- **Arguments** (`src/data/petitesMachines.js`) : réintégrer des opérations sous-traitées, libérer une grosse machine des petites séries, même SAV Ernault Services (lien), reprise de l'ancienne machine (lien `/occasion`), financement dont location (lien `/services/financement`). Aucun chiffre, aucun prix, aucun délai.
- Règle du cahier respectée : chaque bloc ne s'affiche qu'à partir de 4 machines étiquetées (`MIN_COMPACT`).

## 3. Points d'attention
- **ZMM CU** : sa fiche la décrit comme un « tour conventionnel de grande capacité » pour du « tournage lourd » (Ø 940 mm, banc 6 000 mm). Elle est étiquetée comme demandé, mais le mot « compacte » contredit la fiche. À confirmer, ou à présenter plutôt comme « machine simple ».
- Même remarque, plus légère, pour l'Akira SV (table jusqu'à 2 750 mm) et le XYZ RLX (banc 3 000 mm).
- Le bouton mène à `/contact` sans préremplir la demande : le formulaire ne lit pas de paramètre d'URL.
- Non fait (hors demande) : le comparatif dans l'article « 5 gammes » (cahier section 6).
- **Repéré sur l'accueil, à traiter en priorité** : la section avis affiche des témoignages signés Philippe M. (Aix-en-Provence), Laurent D. (Toulon) et Sophie R. (Montpellier). Rien dans le kit ne les source (`CLAUDE.md` interdit les témoignages inventés), et ils contiennent des tirets cadratins. Je n'y ai pas touché.

## 4. À fournir par JB
- Validation modèle par modèle des 15 machines, en particulier ZMM CU et Akira SV.
- Délai de livraison des petites machines (argument « délai court » non publié).
- Nom du partenaire financier.

## 5. À vérifier par Lucas (`cd frontend-next && npm run dev`)
- http://localhost:3000/ : bloc « Équiper un petit atelier ».
- http://localhost:3000/gamme/usinage : pastille « Compactes (7) », section en bas de grille, bouton « Afficher les 7 machines compactes ».
- http://localhost:3000/gamme/chaudronnerie : pastille « Compactes (8) ».
- http://localhost:3000/marque/akira (et xyz, tyro, zmm, everising, imet) : encadré « Modèles compacts ».
- http://localhost:3000/marque/cmz : pas d'encadré.

Fusion après relecture (elle inclut le rattrapage de novembre) :
`git checkout main && git pull && git merge --no-ff seo/petites-machines && git push`
