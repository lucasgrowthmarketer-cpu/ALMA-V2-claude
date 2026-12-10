# Cahier des charges SEO, contenu et visibilité IA · ALMA Machines-Outils
> Période : décembre 2026 à février 2027. Rédigé le 10/12/2026 à partir de Google Search Console (8 sept. au 7 déc. 2026), de Bing Webmaster Tools (22 nov. au 8 déc. 2026) et d'une recherche web (concurrents, aides, sources constructeurs).
> Données brutes : `docs/reporting/2026-12/`. Commande d'exécution : `/alma-lot [numéro]`.
> Ce document fait référence. En cas de conflit, les règles de `docs/projet-claude/02-REGLES-REDACTION.md` et de `CLAUDE.md` priment.

## 0. Le diagnostic en 5 lignes
1. La demande existe, le site ne la convertit pas : 4 744 impressions Google pour 35 clics (CTR 0,7 %), 1 039 impressions dans les réponses IA de Google pour 31 clics.
2. Toutes les pages partagent la même méta description et beaucoup de titres sont génériques : c'est le premier chantier.
3. Les IA citent déjà les pages marques (CMZ 123 impressions, ONA 73, Geminis 72, Wenzel 55, CMZ TTS 52) : on les densifie en faits vérifiables.
4. Bing montre une demande « catalogue » et « modèle précis » (catalogue alma pdf, cmz catalogue, tonneau d'ébavurage XA 300 AS, wenzel mmt xo, zmm bu1000).
5. On développe les pages existantes. Aucune nouvelle arborescence. Les petites machines deviennent une section, pas un nouveau rayon.

## 1. Règles d'exécution pour Claude Code
- **Une branche par lot** : `seo/lot-0-technique`, `seo/lot-1-cmz-sav`, etc. Jamais de travail direct sur `main` (Railway déploie `main` automatiquement). Lucas relit puis fusionne.
- `npm run build` doit passer avant chaque commit. Un commit par sous-partie du lot.
- **On n'invente rien.** Données autorisées : `machines.json`, `brandDescriptions.json`, `categories.json`, `installations.js`, les catalogues PDF, le kit `docs/projet-claude/`, et les faits sourcés de ce cahier. Une information manquante = la phrase n'est pas écrite, et le manque est listé dans le rapport du lot sous « À fournir par JB ». Ne pas laisser de marqueur TODO dans le texte publié.
- **Statuts de distribution non confirmés** (CMZ, HACO, Phenix, ONA, Wenzel, Kaltenbach) : ne jamais écrire « distributeur officiel » ni « exclusif ». Écrire « ALMA vous accompagne sur les machines [marque] » tant que JB n'a pas confirmé par écrit. Arcane Group : ALMA est membre du réseau (page Membres d'Arcane), formulation autorisée.
- **Client du Var** : jamais nommé, et dans les nouveaux textes on écrit « un fabricant du Var » sans associer ce cas à une marque dans les titres et H1.
- **Occasion** : pas développée. `/occasion` = reprise de l'ancienne machine lors d'un achat neuf.
- **Style** : vouvoiement, français professionnel, aucun tiret cadratin ni demi-cadratin, pas de superlatifs creux, pas de remplissage. Une page plus longue n'est acceptable que si chaque paragraphe répond à une requête réelle.
- **Poids** : aucune nouvelle librairie. FAQ et tableaux en HTML statique. Images via `next/image` avec dimensions.
- **Prix** : aucun prix ALMA tant que JB n'a pas fourni un « à partir de » HT daté. Les fourchettes de marché (section 6) ne s'affichent que dans un article de blog, avec la source.
- Les données dupliquées (`machines.json` et `categories.json`) sont modifiées ensemble.

## 2. Lot 0 · Technique (à faire en premier, aucun contenu rédactionnel)

> **Priorité 1 du lot 0.** Le contenu des articles de blog doit être rendu côté serveur (HTML complet sans JavaScript), et tous les articles doivent figurer dans le sitemap.

1. **Métadonnées par page** : chaque route renvoie `title`, `description`, `alternates.canonical` et `openGraph` propres via `generateMetadata`. Les textes SEO vivent dans des fichiers de données dédiés (ex. `src/content/seo/marques.js`, `gammes.js`, `villes.js`), pas dans les composants.
2. **Script de contrôle au build** (`scripts/check-seo.mjs`, appelé avant `next build`). Il échoue si :
   - un title sort de 40 à 65 caractères ;
   - une méta description sort de 140 à 160 caractères ;
   - deux pages partagent une description ou un title ;
   - un texte contient U+2014 ou U+2013.
3. **Nombre de marques** calculé depuis les données, jamais écrit en dur (corrige 27 sur l'accueil contre 28 sur /a-propos).
4. **/a-propos** : zone « PACA et Languedoc / Occitanie, France entière sur demande ».
5. **JSON-LD des fiches machines** : supprimer `offers` (ou au minimum `availability: InStock`) tant qu'il n'y a ni prix ni disponibilité réelle. Garder `Product` avec name, brand, category, image, description, manufacturer.
6. **JSON-LD global** : un bloc `Organization` + `LocalBusiness` avec `@id` stable, référencé partout. Il contient :
   - nom, adresse 6 rue d'Oran 13005 Marseille, téléphone ;
   - `areaServed` PACA et Occitanie ;
   - `founder` Jean-Baptiste Borron ;
   - `memberOf` Arcane Group ;
   - `sameAs` : LinkedIn, Google Business, page membre Arcane (URL à fournir).
7. **Fil d'Ariane** visible et balisé `BreadcrumbList` sur toutes les pages hors accueil.
8. **Composant FAQ** réutilisable (`details`/`summary`) + balisage `FAQPage`. Il ne sert plus aux résultats enrichis Google, mais il structure les réponses pour les moteurs IA.
9. **Blog** : `BlogPosting` avec `datePublished` (si connue, sinon champ omis), `dateModified`, `author` Jean-Baptiste Borron. Date visible en haut de l'article. Title de l'article = son vrai titre, pas le slug.
10. **Sitemap** avec `lastmod` réel. **IndexNow** :
    - fichier clé dans `public/` ;
    - script `scripts/indexnow.mjs` qui envoie en POST à `https://api.indexnow.org/indexnow` les seules URL modifiées (lancé à la main par Lucas après déploiement, pas au build) ;
    - une réponse 200 veut dire « reçu », pas « indexé ».
11. **Coquilles** : fiche `/machine/spaleck-y` (« En, les SPALECK Y… »), métas des marques (« CMZneuves », « GEMINISneuves », accord « Tours … neufs »).
12. **Désambiguïsation** (accueil et /a-propos) : « ALMA Machines-Outils, distributeur de machines-outils neuves à Marseille, sans lien avec d'autres sociétés portant le nom Alma. »

## 3. Contenus page par page

### 3.1 Accueil
- Requête principale : machines-outils neuves Marseille. Secondaires : distributeur machines-outils PACA, machine outil Occitanie, alma machines outils.
- Title : `Machines-outils neuves à Marseille, PACA et Occitanie | ALMA`
- Méta : `Distributeur de machines-outils neuves basé à Marseille : tours CNC, centres d'usinage, tôlerie, ébavurage. Installation et SAV Ernault Services, PACA et Occitanie.` (ajuster à 140-160)
- H1 : Machines-outils industrielles neuves à Marseille, en PACA et en Occitanie
- H2 :
  - Nos gammes ;
  - Équiper un petit atelier (bloc petites machines, section 6) ;
  - Installations récentes chez nos clients (5 cartes) ;
  - Un SAV national, un interlocuteur local (Ernault Services, Arcane Group) ;
  - Reprise de votre ancienne machine ;
  - Questions fréquentes.
- 350 à 500 mots utiles + phrase de désambiguïsation.
- FAQ : Quelles marques distribuez-vous ? Intervenez-vous en Occitanie ? Qui assure le SAV ? Reprenez-vous une machine lors d'un achat neuf ? Réalisez-vous de l'usinage en sous-traitance ?
- Liens : 4 gammes, /marque/cmz, /ernault-services, /installations, /brochures, /machines-outils/marseille. JSON-LD : WebSite, Organization + LocalBusiness, FAQPage.

### 3.2 /marque/cmz (page la plus citée par les IA)
- Requête : tour CMZ. Secondaires : cmz machine, cmz cnc, cmz france, cmz catalogue, tour cmz occasion. Ne pas viser « cmz » seul (site constructeur et filiale CMZ France).
- Title : `Tour CMZ : tours CNC neufs en PACA et Occitanie | ALMA`
- Méta : `Tours CNC CMZ neufs (séries TTS, TTL, TD, TA) avec installation et SAV dans le Sud. Catalogue CMZ en PDF, cas client à Carros, étude de vos pièces.`
- H1 : Tours CMZ : tours CNC pour l'industrie du Sud de la France
- H2 :
  - Les séries CMZ et leurs usages, avec une H3 par série (60 à 100 mots, données des fiches) ;
  - Applications et secteurs : réponse à la question réelle « quelles sont les principales applications des machines CMZ en France », uniquement avec les fiches et les installations, secteurs complémentaires « à fournir par JB » ;
  - Trois tours CMZ chez Technidrill à Carros ;
  - Télécharger le catalogue CMZ (PDF) ;
  - Vous cherchez un tour CMZ d'occasion ? (renvoi reprise) ;
  - FAQ.
- 700 à 1 000 mots.
- FAQ : applications et secteurs ; différence TTS / TTL / TD / TA ; où télécharger le catalogue ; qui installe et dépanne dans le Sud ; occasion.
- JSON-LD : CollectionPage + ItemList (Product sans offre), BreadcrumbList, FAQPage. Appel à l'action : « Étudier votre pièce avec nous » (envoi de plan).

### 3.3 Fiches CMZ (TTS, TTL, TD, TA)
- Requêtes : cmz tts, cmz ttl, cmz td, cmz ta, « cmz tour revolver avec passage de broche de 40 mm ».
- Title type : `CMZ TTS : tour CNC, caractéristiques et catalogue | ALMA`
- Méta générée par série avec 2 caractéristiques réelles et « installation et SAV dans le Sud ».
- H1 : Tour CNC CMZ [série]
- H2 :
  - Pour quelles pièces ;
  - Caractéristiques principales (tableau HTML des données existantes avec unités) ;
  - Options et automatisation (RoboJob si pertinent) ;
  - Documentation ;
  - FAQ (3 questions).
- 300 à 500 mots.

### 3.4 /gamme/usinage
- Requêtes : tour CNC, tour multi-axes, tours de décolletage, tournage numérique, centre d'usinage vertical, petit centre d'usinage, fraiseuse CNC.
- Title : `Usinage : tours CNC, centres d'usinage et décolletage | ALMA`
- H1 : Machines d'usinage neuves : tournage, décolletage et fraisage
- H2 :
  - Tournage CNC et tours multi-axes : CMZ ; Geminis pour le lourd ; ZMM pour le conventionnel ;
  - Décolletage, quand choisir un tour de décolletage : 150 à 250 mots pédagogiques, marques concernées à fournir par JB ; Tornos seulement si confirmé ;
  - Centres d'usinage verticaux et horizontaux : Hartford, Akira Seiki, Toyoda, Soraluce, Axile ;
  - Petits centres d'usinage et machines compactes : section 6, avec filtre ;
  - Rectification, électroérosion, mesure : GER, Danobat, ONA, Wenzel ;
  - Robotisation : RoboJob ;
  - FAQ.
- 900 à 1 200 mots, des liens plutôt que de longues descriptions.
- FAQ : multi-axes ou décolletage ; quel petit centre pour un atelier de maintenance ; délais d'une machine compacte (à fournir par JB) ; fraiseuses pour l'apprentissage ; « faites-vous de l'usinage pour des tiers ? ».

### 3.5 /gamme/tolerie (vide, priorité haute : 229 impressions, 0 clic)
- Requêtes : fournisseur machine-outil de tôlerie, distributeur machine outil tôlerie, presse plieuse, cisaille guillotine, poinçonneuse, laser fibre tôlerie, découpe jet d'eau.
- Title : `Machines de tôlerie : plieuses, cisailles, laser, poinçonnage`
- H1 : Machines-outils de tôlerie neuves pour les ateliers du Sud de la France
- H2 :
  - Presses plieuses (HACO sous réserve du statut) ;
  - Cisailles guillotines ;
  - Découpe laser, plasma et jet d'eau (HACO, Phenix + lien vers l'article comparatif) ;
  - Poinçonneuses (Kingsland Multi et Compact, 75 XS si confirmé) ;
  - Ébavurage des pièces découpées (Spaleck) ;
  - Stockage de tôles (racks, Logitower si confirmé) ;
  - Cas client : laser HACO et racks chez Territoire Métallerie, Marseille ;
  - FAQ.
- 800 à 1 100 mots.
- Les machines tôlerie existantes sont rattachées à la gamme par les données, sans dupliquer les fiches ni changer leurs URL.
- Concurrent à garder en tête : FHAMO (Toulouse) revendique l'exclusivité des presses plieuses HACO dans le Sud. On gagne par les preuves locales en PACA, jamais par une revendication d'exclusivité.

### 3.6 /gamme/chaudronnerie (recentrée sur les acheteurs de machines)
- Title : `Machines de chaudronnerie neuves : sciage, perçage, roulage`
- H1 : Équiper un atelier de chaudronnerie et de charpente métallique
- Encadré en haut, sobre : « Vous cherchez un chaudronnier pour une pièce unitaire ou de grande dimension ? ALMA vend des machines et ne réalise pas de pièces. Vous êtes chaudronnier et vous voulez augmenter votre capacité ? Vous êtes au bon endroit. »
- H2 :
  - Sciage ;
  - Perçage et lignes (Kaltenbach) ;
  - Ébavurage ;
  - Grandes pièces (Geminis, Soraluce) ;
  - Installations ;
  - FAQ.
- 600 à 900 mots.

### 3.7 /ernault-services et /services/installation-intervention
- Requêtes : ernault services (201), ernault service, ernault service ile de france, maintenance machine-outil PACA, installation machine outil industrielle (44), SAV machine-outil Marseille.
- Title : `Ernault Services : SAV machines-outils dans le Sud | ALMA`
- H1 : Ernault Services, le SAV des machines vendues par ALMA
- H2 :
  - Qui est Ernault Services : faits sourcés. Société de Rocheservière (Vendée), créée en avril 2007 lors de la reprise des activités services clients d'Ernault SA (Cholet), héritière de la maison Ernault (1892), SAV exclusif du réseau Arcane Group, SAV exclusif en France des centres Hartford depuis septembre 2010 selon ernault.com ;
  - Ce qui est couvert (installation, hotline, réparation, options, pièces) ;
  - Comment se passe une intervention dans le Sud (délais à fournir par JB) ;
  - Machines d'autres marques : que pouvons-nous faire ? (réponse de JB, utile pour les appels venus de ChatGPT) ;
  - FAQ.
- **Incohérence à faire trancher** : le site indique 7 techniciens et 3 chargés d'affaires, la page SAV d'Arcane parle d'une équipe de 10 personnes. Ne rien publier de chiffré avant validation.
- FAQ : intervention en PACA et Occitanie ; hotline ; machines non achetées chez ALMA ; pièces détachées ; formations.
- `/services/installation-intervention` : title « Installation et maintenance de machines-outils en PACA », étapes en HTML simple.

### 3.8 Pages villes
Gabarit : encadré de qualification sous le H1, 60 % minimum de contenu propre à la ville, 500 à 800 mots, `LocalBusiness` global avec `areaServed`, BreadcrumbList, FAQPage.

- **Marseille** (à faire en premier, c'est un engagement de la facture d'octobre).
  - Title : `Machines-outils à Marseille : usinage CNC, tôlerie, SAV | ALMA`
  - H1 : Machines-outils neuves à Marseille et dans les Bouches-du-Rhône
  - Encadré : « Vous cherchez un atelier d'usinage CNC à Marseille pour fabriquer vos pièces ? ALMA ne fait pas de sous-traitance. Vous êtes un atelier et vous voulez investir ? Voici ce que nous proposons. »
  - H2 :
    - Le tissu industriel servi (zones à fournir par JB) ;
    - Installations dans les Bouches-du-Rhône (Territoire Métallerie, AMP à Éguilles) ;
    - Machines les plus demandées (à fournir par JB, sinon section omise) ;
    - SAV et délais ;
    - FAQ.

| Ville | Preuve locale | Angle |
|---|---|---|
| Montpellier | aucune | fraisage et usinage (102 impressions), encadré sous-traitance, Pass Occitanie |
| Toulon | client du Var anonyme | naval, défense, maintenance |
| Nice | Technidrill (Carros), ERI (Vallauris) | mécanique de précision, rectification GER |
| Nîmes | aucune | Pass Occitanie, chaudronnerie |
| Aix-en-Provence | AMP (Éguilles) | marquage laser LASIT |

**Pass Occitanie** (pages Montpellier, Nîmes, Perpignan), selon la fiche dispositif publiée :
- subvention de 50 % des dépenses éligibles sur du matériel neuf de production, hors renouvellement ;
- plafond de 10 000 € ;
- assiette d'au moins 5 000 € HT ;
- entreprises de moins de 50 salariés ;
- crédit-bail exclu.

Calendrier 2027 à vérifier auprès de la Région avant publication. **FEDER Région Sud** : seulement pour les gros projets (au moins 200 000 € d'aide), à citer uniquement sur les pages Geminis, Soraluce et les lignes Kaltenbach.

### 3.9 Pages marques (gabarit commun)
- H1 : « [Type de machine] [Marque] : modèles, usages et SAV dans le Sud ».
- H2 :
  - La marque en bref ;
  - Modèles proposés ;
  - Pour quels ateliers ;
  - Catalogue PDF ;
  - Installation et SAV ;
  - FAQ (4 questions).
- 500 à 900 mots. JSON-LD : CollectionPage, ItemList, BreadcrumbList, FAQPage. Méta : marque + 2 types de machines réels + « installation et SAV » + « PACA et Occitanie ».

| Page | Requête principale | Title | Spécificités |
|---|---|---|---|
| geminis | tour geminis | `Tours Geminis : tours lourds et multifonctions \| ALMA` | meilleur CTR du site : enrichir sans casser ; GT et GM en H3 ; « caractéristiques techniques » ; Arcane |
| haco | presse plieuse HACO | `Presses plieuses et cisailles HACO dans le Sud \| ALMA` | vraies photos Territoire Métallerie (Bing : « photo plieuse haco », « haco flexbend ») ; statut à confirmer avant rédaction |
| spaleck | tonneau d'ébavurage | `Tonneau d'ébavurage Spaleck : XA 300 AS, Diabolo \| ALMA` | nommer exactement XA 300 AS, préciser double porte si le modèle existe ; Spaleck Industries est un fabricant du Doubs |
| ona | électroérosion ONA | `Électroérosion ONA : machines à fil et enfonçage \| ALMA` | FAQ « usinage ionique : de quoi parle-t-on ? » vers l'électroérosion |
| zmm | tour conventionnel ZMM | `Tours conventionnels ZMM : gamme CU et capacités \| ALMA` | tableau des capacités, BU1000 si la gamme existe |
| cincinnati | perceuse Cincinnati | `Perceuses Cincinnati VR : perçage d'atelier robuste \| ALMA` | modèles compacts dans le bloc petites machines |
| toyoda | centre d'usinage Toyoda | `Toyoda : centres d'usinage horizontaux 4 et 5 axes \| ALMA` | catalogue (1 clic Bing), Arcane |
| wenzel | machine à mesurer Wenzel | `Wenzel : machines à mesurer tridimensionnelles \| ALMA` | nommer XO si le modèle existe, lien article contrôle dimensionnel |
| kaltenbach | scie Kaltenbach | `Kaltenbach : scies et lignes de perçage acier \| ALMA` | séries KBB/KBS/KBP et KDB/KDM déjà en fiche |
| akira | Akira Seiki | `Akira Seiki : centres d'usinage verticaux compacts \| ALMA` | documentation CN si PDF autorisé ; différenciation face à PMO Services (Miramas) : SAV Ernault / Arcane |
| phenix | découpe jet d'eau Phenix | `Phenix : découpe jet d'eau, plasma et laser \| ALMA` | FAQ « Phenix ou Phoenix ? » ; rôle d'ALMA à confirmer (le fabricant vend en direct) |

Les grappes Kaltenbach, automatisation et laser/marquage suivent ce gabarit et l'article « Faut-il robotiser son atelier ».

### 3.10 /brochures
- Requêtes : catalogue alma pdf, cmz catalogue, toyoda machines catalogue, tour cmz catalogue.
- Title : `Catalogues machines-outils en PDF : CMZ, HACO, Toyoda | ALMA`
- H1 : Catalogues et brochures machines-outils à télécharger
- Contenu : un H2 par marque, une phrase de contexte et un lien vers la page marque.
- Fichiers renommés de façon lisible (ex. `catalogue-cmz-tours-cnc.pdf`), avec une redirection 301 depuis l'ancien nom.
- Propriétés Titre et Auteur des PDF renseignées.
- **Point à trancher avec Lucas** : le formulaire avant téléchargement collecte des contacts mais empêche Bing d'indexer les PDF. Proposition par défaut : garder le formulaire sur les catalogues ALMA (général, usinage, chaudronnerie), libérer les catalogues constructeurs.

### 3.11 /installations et pages installation
- Title liste : `Installations clients de machines-outils en PACA | ALMA`
- H1 : « [Machine] chez [client], [ville] ».
- H2 :
  - Le besoin ;
  - La machine choisie et pourquoi ;
  - Installation et mise en service ;
  - Ce qui a changé (uniquement ce que le client a déclaré).
- Puis citation signée, photos, lien vers le post LinkedIn et vers la page marque.
- 350 à 600 mots. JSON-LD Article (pas de balisage Review sur des témoignages hébergés par ALMA). Client du Var : anonyme, marque retirée du title et du H1.

### 3.12 /occasion (angle reprise)
- Title : `Reprise de votre machine-outil lors d'un achat neuf | ALMA`
- H1 : Faire reprendre votre ancienne machine lors d'un achat neuf
- H2 :
  - Comment fonctionne la reprise (à valider par JB) ;
  - Documents à préparer (lien article) ;
  - Vous cherchez une machine d'occasion ? Une phrase honnête : pas de stock en ligne ;
  - FAQ.

### 3.13 Blog (10 articles)
- Pour chaque article :
  - date de publication et de mise à jour visibles ;
  - auteur Jean-Baptiste Borron, avec une ligne de bio à valider ;
  - 3 à 5 liens internes ;
  - FAQ de 3 questions ;
  - sources citées ;
  - remplissage retiré.
- Rattachements :

| Article | Pages liées |
|---|---|
| Spaleck | /marque/spaleck |
| Occasion et revente | /occasion |
| « 5 gammes » | comparatif des petites machines |
| « Machines fiables en PACA » | accueil et villes |
| Presse plieuse, découpe, stockage | /gamme/tolerie |
| Robotisation | RoboJob et Technidrill |
| Contrôle dimensionnel | /marque/wenzel |

## 4. Concurrence régionale (résumé)
| Acteur | Où | Ce qu'il fait | Comment ALMA passe devant |
|---|---|---|---|
| FHAMO | Toulouse | tôlerie, revendique l'exclusivité HACO plieuses dans le Sud, aussi Kingsland et Cincinnati VR, FAQ et pages HACO par ville | page tôlerie remplie avec preuves PACA, pas de revendication d'exclusivité |
| PMO Services | Miramas (13) | neuf et occasion, Akira Seiki, Ermaksan, Prima Power | pages marques plus riches, cas clients nommés, SAV Ernault / Arcane, positionnement neuf |
| LMO | Nord (59), vise PACA | page « machine-outil PACA Marseille » sans agence locale | adresse réelle à Marseille, Google Business, installations locales |
| Vamo | pages villes gabaritées | neuf et occasion | pages villes non gabaritées, preuves locales |
| CMZ France | Vaulx-Milieu (38) | filiale, domine « cmz » | viser « tour CMZ » + Sud, applications, installations, SAV local |

## 5. Liens et mentions (par ordre de rentabilité)
1. **Arcane Group** : lien vers le site depuis la page Membres, la page « membres dans votre région » et les pages marques. JB demande, Lucas fournit les URL.
2. **Ernault Services** : mention « relais Sud-Est : ALMA Machines-Outils » + publication LinkedIn commune.
3. **Clients installés** : lien « machine installée par ALMA » sur les sites de Technidrill, ERI, Territoire Métallerie et AMP. Lucas rédige le texte prêt à coller.
4. **Google Business Profile** : catégorie, photos d'installations, post mensuel, avis.
5. **Annuaires sérieux** avec nom, adresse et téléphone identiques au site : Europages, Kompass, Usine Nouvelle Expo, DirectIndustry, Machines-outils.com, CCI Aix-Marseille-Provence.
6. **Constructeurs** (statut confirmé uniquement) : les 4 emailings sont prêts.
7. **Presse** : cas client proposé à Machines Production et Metal-Interface.
8. **Écosystème régional** : lycées pros, CFA, clusters (Bing remonte « fraiseuses d'atelier pour apprentissage »).
9. **Salons 2027** : Global Industrie (15 au 18 mars 2027, Lyon), SIANE (19 au 21 octobre 2027, Toulouse).
10. **LinkedIn** : installations (section 7).

À éviter : échanges de liens, annuaires généralistes, articles sponsorisés hors thème.

## 6. Petites machines à rotation rapide
- **Présentation** :
  - bloc « Équiper un petit atelier » sur l'accueil (4 à 6 cartes, bouton « Demander une sélection adaptée à votre budget ») ;
  - section H2 sur /gamme/usinage ;
  - étiquette `compacte` dans les données machines, avec un filtre côté client sans nouvelle URL indexée ;
  - encadré « Modèles compacts » sur les pages marques concernées ;
  - comparatif dans l'article « 5 gammes ».
- **Candidats à valider un par un par JB** :
  - Akira Seiki ; Hartford (petits modèles) ; XYZ ; Tyro ;
  - ZMM (gamme CU) ;
  - Everising et IMET (scies) ;
  - Cincinnati VR ;
  - HACO OptiForm ;
  - Kingsland Compact ;
  - Spaleck Diabolo.

  **Tant que JB n'a pas validé, l'étiquette `compacte` n'est posée sur aucune machine** : le bloc s'affiche seulement s'il contient au moins 4 machines validées.
- **Acheteurs visés** :
  - TPE et sous-traitants de rang 2 ;
  - services maintenance d'usines (Étang de Berre, Fos, Toulon) ;
  - métalliers et serruriers ;
  - lycées pros et CFA ;
  - prototypage.
- **Arguments sans chiffre inventé** :
  - réintégrer des opérations sous-traitées ;
  - libérer une grosse machine des petites séries ;
  - délai court (à fournir par JB) ;
  - même SAV Ernault ;
  - reprise de l'ancienne machine ;
  - financement via le partenaire d'ALMA (nom à fournir).
- **Repères de marché**, pour l'article de blog uniquement, source citée :
  - centre d'usinage 3 axes neuf entre 30 000 et 120 000 € (Hellopro) ;
  - tour conventionnel d'entrée de gamme entre 8 000 et 15 000 € HT (Pop Industrie).

## 7. Installations et LinkedIn
- **Rythme** : au moins une installation par mois, publiée dans cet ordre :
  1. la page sur le site, qui est la source ;
  2. le post LinkedIn, qui renvoie vers la page ;
  3. le post Google Business, avec la même photo.

  À cela s'ajoute un post LinkedIn intermédiaire par mois.
- **Au client, avec un accord écrit simple** :
  - 4 à 8 photos ;
  - une citation de 2 ou 3 phrases signée ;
  - l'autorisation de nommer l'entreprise et la ville ;
  - un lien depuis leur site.
- **À JB** :
  - date ;
  - modèle exact ;
  - raison du choix ;
  - intervenants ;
  - durée de mise en service ;
  - URL du post LinkedIn.
- **Ce que reprennent les IA** : des faits datés et attribués, identiques sur plusieurs sources indépendantes.

## 8. Mesure mensuelle (mêmes grappes, mêmes filtres, périodes de 28 jours)
| Indicateur | Source | Point de départ |
|---|---|---|
| Impressions / clics par grappe | GSC | CMZ 688/2, tournage 380/0, Ernault 348/3, chaudronnerie 324/0, villes 302/0, tôlerie 229/0, Geminis 60/4 (3 mois) |
| Impressions IA par page | GSC, rapport IA générative | total 1 039, CMZ 123, accueil 94 |
| Requêtes Bing (catalogue, modèles) | Bing Webmaster | 531 impressions, 8 clics (22 nov. au 8 déc.) |
| Citations Copilot | Bing Webmaster, AI Performance | à relever dès décembre |
| Visites depuis chatgpt.com, perplexity.ai, copilot.microsoft.com | GA4 | à créer |
| Appels et formulaires par origine | JB + champ « Comment nous avez-vous connus ? » | à créer |

## 9. Plan d'exécution
| Lot | Contenu | Quand |
|---|---|---|
| 0 | Technique (section 2) | décembre, semaine 2 |
| 1 | Accueil, /marque/cmz, 4 fiches CMZ, /ernault-services, installation-intervention, **/machines-outils/marseille** (engagement de la facture d'octobre, avancé) | décembre, semaines 3 et 4 |
| 2 | /gamme/usinage (tournage, décolletage, petites machines), /gamme/tolerie, /gamme/chaudronnerie | janvier, semaines 1 et 2 |
| 3 | Villes : Montpellier, Toulon, Nice, Nîmes, Aix | janvier, semaines 3 et 4 |
| 4 | 11 pages marques (section 3.9) | février, semaines 1 et 2 |
| 5 | /brochures, /installations, /occasion, 10 articles de blog | février, semaines 3 et 4 |

Si le temps manque : blog avant marques secondaires, marques secondaires avant villes, et jamais le lot 0 ni le lot 1.

## 10. À fournir par JB (liste consolidée)
- **Confirmation écrite du statut d'ALMA** pour chaque marque : CMZ (et la relation avec CMZ France), HACO, Phenix, ONA, Wenzel, Kaltenbach.
- **Petites machines** : la liste validée, avec délais et, s'il le souhaite, des prix « à partir de » HT datés.
- **Secteurs clients CMZ**, délais SAV réels et organisation des interventions.
- **Effectif Ernault à publier** : 7 + 3 ou 10.
- **Zones industrielles servies** autour de Marseille et machines les plus demandées.
- **Clients nommés** : photos, citations et accords ; lien depuis leur site.
- **Nom du partenaire financier**.
- **Noms exacts des modèles** : XA 300 AS (double porte ?), Kingsland 75 XS, ZMM BU1000, Wenzel XO, Tornos ? Logitower ? Et les PDF dont la diffusion est autorisée.
- **Bio auteur** pour le blog.
- **Accès Google Business** et 3 à 5 clients à solliciter pour un avis.
- **Codes NAF** pour la prospection, avant le 31/12/2026 à cause du changement de nomenclature du 1er janvier.

## 11. Limites connues
- Pas de volumes de recherche publics fiables : valider dans Google Keyword Planner et dans l'outil mots-clés de Bing.
- Les constats sur le site en ligne (InStock, coquilles, /a-propos) sont à revérifier dans le code avant correction.
- Les repères de prix et d'aides sont publics et datés : à revérifier avant toute publication.
