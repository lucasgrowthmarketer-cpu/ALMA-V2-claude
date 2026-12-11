# D11 · Pages marques « machines accessibles » et article de blog
> Complément au cahier des charges SEO (section 3.9), rédigé le 11/12/2026.
> Marques : Akira Seiki, ZMM (prioritaires, demande de JB), puis XYZ, Tyro, Everising, IMET.
> Toutes les données ci-dessous viennent de `src/data/machines.json` et de `public/brandDescriptions.json`. Rien d'autre ne doit être ajouté sans source.

## 0. Règles communes
- On **ne supprime rien** : on enrichit et on réorganise (règle de `CLAUDE.md`).
- **Ordre de la page** :
  1. H1 et intro ;
  2. grille des machines ;
  3. encadré machines accessibles ;
  4. « Les séries et leurs usages » ;
  5. « Pour quels ateliers » ;
  6. installation liée s'il y en a une ;
  7. SAV et reprise ;
  8. catalogue ;
  9. « À propos de [marque] » ;
  10. FAQ.
- **Aucun prix, aucun délai chiffré, aucune revendication de distributeur officiel.** Formules autorisées : « délais courts », « solutions de financement », « ALMA vous accompagne sur les machines [marque] », « revendeur agréé » seulement là où c'est déjà validé.
- **Le mot « accessible »** désigne le prix et la simplicité d'usage, pas la taille. Ne jamais écrire « petite » pour une machine qui ne l'est pas (ZMM CU, Akira SV).
- Chaque série a son H3 (2 à 4 phrases), avec la capacité reprise **mot pour mot** de la fiche, et un lien « Voir la fiche ».
- La FAQ est rendue en HTML et balisée `FAQPage`. Les réponses tiennent en 2 à 4 phrases et reposent uniquement sur les fiches ; sinon, elles renvoient vers un échange (« à étudier ensemble selon vos pièces »).
- Tiret cadratin et demi-cadratin interdits, vouvoiement.

## 1. /marque/akira (priorité 1)
- **Requêtes** : akira seiki, centre d'usinage akira, akira sv, cn akira seiki doc.
- **Title** : `Akira Seiki : centres d'usinage et de perçage CNC | ALMA`
- **Méta** : Centres d'usinage Akira Seiki (SV, V, HV, 5-AX) et centres de perçage PC, pour ateliers de mécanique générale. Installation et SAV en PACA et Occitanie.
- **H1** : Centres d'usinage Akira Seiki : la CN accessible pour la mécanique générale
- **Intro (2 lignes)** : constructeur taïwanais fondé en 1985, réputé pour la rigidité et le rapport performance/coût de ses centres d'usinage. ALMA vous accompagne du choix à la mise en service, avec le SAV Ernault Services.
- **Les séries et leurs usages** (H3, données des fiches) :
  - **PC, centre de perçage rapide** : tables jusqu'à 1 500 x 600 mm, charge jusqu'à 1 000 kg. Pour le perçage, le taraudage et les opérations répétitives à forte cadence. C'est le modèle le plus compact de la gamme.
  - **SV, centre d'usinage 3 ou 5 axes à grandes vitesses** : tables jusqu'à 2 750 x 950 mm, charge jusqu'à 3 600 kg. Pour les pièces où la vitesse, la précision et l'état de surface comptent.
  - **SV XP** : évolution de la SV, broche haute vitesse et changeur d'outils rapide, pour les pièces de moyenne dimension.
  - **V, 3 ou 4 axes puissant** : charge jusqu'à 4 300 kg, pour les efforts de coupe élevés.
  - **HV, fort enlèvement de copeaux** : fraisage intensif, rigidité structurelle.
  - **5-AX** : usinage 5 axes simultanés, pièces complètes en un seul serrage.
  - **RMV, centre de production** : cycles longs et répétabilité en production.
- **Pour quels ateliers** :
  - mécanique générale et sous-traitance qui veulent une première CN ou une CN supplémentaire sans changer d'échelle d'investissement ;
  - ateliers de maintenance d'usine ;
  - ateliers qui veulent libérer une grosse machine des petites séries.
- **Encadré « documentation CN »** : uniquement si un PDF autorisé existe (sinon « documentation sur demande »). Bing remonte « cn akira seiki doc ».
- **FAQ (4)** :
  1. Quel centre d'usinage Akira Seiki pour un atelier de mécanique générale ? (PC pour le perçage-taraudage en cadence, SV pour l'usinage polyvalent, à affiner selon les pièces)
  2. Quelle différence entre les séries SV, V et HV ? (vitesse et état de surface, puissance et charge, enlèvement de copeaux : d'après les fiches)
  3. Quelle commande numérique sur les Akira Seiki ? (la marque a développé la CN « Akira Mi » avec Mitsubishi : source brandDescriptions)
  4. Qui installe et dépanne les Akira Seiki dans le Sud ? (ALMA + Ernault Services, PACA, Languedoc, Corse, France entière sur demande)

## 2. /marque/zmm (priorité 1)
- **Requêtes** : tour zmm, tour conventionnel zmm, zmm cu, capacité tour conventionnel zmm.
- **Title** : `Tours ZMM : tours conventionnels, cyclés et CN | ALMA`
- **Méta** : Tours ZMM (gammes CU, CUXXRD, LS, LT, CXT) : tours conventionnels robustes jusqu'à 940 mm de diamètre usinable. Conseil, installation et SAV dans le Sud.
- **H1** : Tours ZMM : des tours robustes à coût maîtrisé
- **Intro** : fabricant bulgare de tours conventionnels et CNC, apprécié des ateliers de mécanique générale et des centres de formation pour sa simplicité et sa durabilité.
- **Les séries et leurs usages** (capacités exactes des fiches) :
  - **CU, tour conventionnel** : Ø maxi usinable 940 mm, banc 6 000 mm. Tournage lourd, pièces de grand diamètre.
  - **CUXXRD, à variateur de vitesses** : Ø 940 mm, banc 10 000 mm. Plus de souplesse sur les conditions de coupe.
  - **LS, tour cyclé** : Ø 690 mm, banc 10 000 mm. Production répétitive, en restant simple pour l'opérateur.
  - **LT, avec commande numérique** : Ø 940 mm, banc 10 000 mm. Robustesse ZMM + programmation CNC.
  - **CXT, tour pétrolier** : Ø 780 mm, banc 6 000 mm. Tubes, raccords, pièces cylindriques de l'énergie.
- **Pour quels ateliers** :
  - mécanique générale et maintenance (pièces unitaires, réparation) ;
  - centres de formation, lycées professionnels et CFA ;
  - ateliers qui ont un tour CNC et veulent garder un conventionnel pour les pièces unitaires.
- **FAQ (4)** :
  1. Quelle capacité pour un tour ZMM ? (de 690 à 940 mm de diamètre usinable, banc de 6 000 à 10 000 mm selon la gamme)
  2. Un tour conventionnel est-il encore utile à côté d'un tour CNC ? (pièces unitaires, réparation, formation : réponse argumentée sans chiffre)
  3. Quelle différence entre un tour conventionnel, un tour cyclé et un tour CN chez ZMM ? (CU, LS, LT)
  4. Les tours ZMM conviennent-ils à la formation ? (oui, simplicité et robustesse, d'après la description de la marque)

## 3. /marque/xyz
- **Requêtes** : xyz machine tools, tour par apprentissage, fraiseuse semi-numérique.
- **Title** : `XYZ : tours et fraiseuses par apprentissage | ALMA`
- **H1** : XYZ : passer du conventionnel à la CN sans changer d'atelier
- **Séries** :
  - **RLX, tour par apprentissage / semi-numérique** : Ø maxi 780 mm, banc 3 000 mm ;
  - **RMX, fraiseuse par apprentissage / semi-numérique** : fraiseuse CNC compacte, courses adaptées à la mécanique générale.
- **Angle** : la transition entre tournage ou fraisage conventionnel et CNC, avec une prise en main rapide pour des opérateurs habitués au conventionnel. Historique sourcé : constructeur britannique fondé en 1984, connu pour la commande ProtoTRAK.
- **FAQ (4)** :
  - Qu'est-ce qu'une machine « par apprentissage » ?
  - Pour qui est-elle faite ?
  - RLX ou RMX ?
  - Installation et SAV dans le Sud.

## 4. /marque/everising, /marque/imet, /marque/tyro (débit)
Même gabarit, avec l'angle **« débit d'atelier, accessible et fiable »**.
- **Everising** (Taïwan, 1982) :
  - S, scie à ruban automatique pendulaire, Ø jusqu'à 460 mm ;
  - ILA, scie circulaire automatique, Ø jusqu'à 230 mm ;
  - H, E et V pour les grandes capacités (H jusqu'à Ø 2 500 mm).
- **IMET** (Italie, plus de 50 ans) :
  - BS, scie à ruban pendulaire compacte, Ø 310 mm, étau 400 mm ;
  - CUBO, la même capacité en automatique ;
  - SIRIO, scie circulaire d'atelier, Ø 120 mm ;
  - VELOX, scie circulaire aluminium, Ø 120 mm ;
  - KS pour les grandes dimensions, Ø 500 mm.
- **Tyro** (France, depuis 1945, aussi connue sous le nom Roty & Fils / Tyro, **ce qui explique le logo « ROTY »**) :
  - AL, scie circulaire carbure manuelle aluminium ;
  - Carfer, semi-automatique aluminium ;
  - TP, abrasive semi-automatique acier ;
  - Aqualab, abrasive acier sous arrosage ;
  - tables à rouleaux et butées de mesure en accessoires.
- **Pour quels ateliers** : serrurerie, métallerie, chaudronnerie légère, menuiserie aluminium, maintenance.
- **FAQ** :
  - Scie à ruban ou scie circulaire ?
  - Scie manuelle, semi-automatique ou automatique ?
  - Quelle scie pour l'aluminium ? (Tyro AL, Carfer, IMET VELOX)
  - SAV.

## 5. Article de blog « Machines accessibles »
- **Slug** : `machines-outils-accessibles-equiper-atelier-sans-surinvestir`
- **Title** : `Machines-outils accessibles : équiper un atelier sans surinvestir`
- **H1** : Machines-outils accessibles : comment équiper un atelier sans surinvestir
- **Auteur** : Jean-Baptiste Borron. **Date** : jour de publication réel.
- **Plan** :
  1. Pourquoi une machine accessible peut rapporter plus vite qu'une grosse machine. Réintégrer des opérations sous-traitées, libérer une grosse machine des petites séries, démarrer une activité. Pas de chiffre.
  2. Perçage et usinage CN : Akira Seiki PC et SV (liens vers les fiches).
  3. Tournage : ZMM CU pour le conventionnel robuste, XYZ RLX pour passer à la CN par apprentissage.
  4. Fraisage par apprentissage : XYZ RMX.
  5. Débit : Everising S et ILA, IMET BS, CUBO, SIRIO, VELOX, Tyro AL et Carfer.
  6. Ce qui ne change pas avec une machine accessible : même installation, même SAV Ernault Services, reprise de l'ancienne machine (/occasion), solutions de financement (/services/financement).
  7. FAQ (3) :
     - Quelle machine accessible pour démarrer un atelier de mécanique générale ?
     - Une machine accessible a-t-elle le même SAV ?
     - Peut-on faire reprendre son ancienne machine ?
- **Longueur** : 900 à 1 200 mots, paragraphes courts (règle D14).
- **Liens** : les 6 pages marques, /gamme/usinage#machines-accessibles, /gamme/chaudronnerie, /ernault-services.
- **Visuel** : une photo détourée d'une machine accessible (Akira PC ou XYZ RMX), différente des autres articles.
- **Repères de prix du marché** : uniquement si une source publique est citée dans le texte (cahier §6). Par défaut, on n'en met pas.

## 6. À valider par Lucas avant fusion
- Rendu des 6 pages marques et de l'article en local.
- Le paragraphe « Pour quels ateliers » de chaque marque.
- La mention « Roty & Fils / Tyro » (vient de la description existante de la marque).

## 7. Extension du 11/12 : Hartford, CMZ TA, chaudronnerie
> Décision de Lucas, appliquée sur `seo/decembre-2`. Mêmes règles qu'en §0 : aucun prix, aucun délai chiffré, aucun chiffre hors fiches, jamais « distributeur officiel ».

- **Étiquette « accessible »** (`etiquettes` dans `machines.json` et `categories.json`) ajoutée à : Hartford LG, Hartford 5A, CMZ TA, HACO OptiForm, HACO TS(X), Spaleck Diabolo / 2P / XL. Filtre « Accessibles » : 11 machines en usinage, 11 en chaudronnerie.
- **Accueil** : Hartford LG en tête du bloc « Équiper un petit atelier » (6 cartes : Hartford LG, Akira PC, XYZ RLX, ZMM CU, XYZ RMX, IMET BS). Everising S, deuxième scie du bloc, n'y figure plus mais reste sur sa page marque, sa fiche et dans le filtre.
- **/marque/hartford**, sur le modèle d'Akira :
  - title « Centres d'usinage Hartford : compacts LG, 5A et portiques | ALMA » ;
  - séries avec capacités mot pour mot : LG et 5A présentés comme les compacts, HCMC, HSA, SW et HSA-EA comme les grandes capacités et portiques ;
  - « Pour quels ateliers » ;
  - installation liée du Var (83), client anonyme, LG1000 choisie pour le SAV ;
  - SAV : Ernault Services, SAV exclusif en France des centres Hartford depuis septembre 2010 (source ernault.com, cahier SEO §3.7) ;
  - FAQ de 4 questions.
- **/marque/cmz** : la TA dans l'encadré machines accessibles, avec une ligne tirée de sa fiche (tour numérique à banc incliné de petite et moyenne dimension, Ø maxi usinable 460 mm, banc à partir de 400 mm). Rien d'autre ne change sur la page.
- **Chaudronnerie** :
  - encadré machines accessibles sur /marque/haco (OptiForm, TS(X)) et /marque/spaleck (Diabolo) ;
  - section « Machines accessibles et compactes » ajoutée à /gamme/chaudronnerie ;
  - le lien des encadrés renvoie vers la gamme chaudronnerie quand tous les modèles accessibles de la marque en font partie.
- **Article** « Machines-outils accessibles » : sections « Centres compacts et tour CNC » (Hartford LG, 5A, CMZ TA) et « Chaudronnerie : plier, cisailler, ébavurer » (HACO OptiForm, TS(X), Spaleck Diabolo). Publication gardée au 11/12/2026.
- **À venir** : page marque Thoman, quand JB aura fourni les données (modèles, capacités, catalogue).
