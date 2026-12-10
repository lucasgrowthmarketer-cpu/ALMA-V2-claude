# Analyse Search Console · 8 septembre au 7 décembre 2026

> Sources : `gsc-requetes-3-mois.csv` (447 requêtes listées par Google) et `gsc-ia-pages-3-mois.csv` (105 pages vues dans les fonctionnalités d'IA générative de Google).
> Limite : ces exports n'ont ni position ni CTR par page. Avant de lancer `/alma-optim-gsc`, exporter aussi depuis Search Console (bouton Exporter, CSV) les onglets Requêtes et Pages **avec la position moyenne**, et les déposer dans ce dossier.

## 1. Ce que disent les chiffres

| | Impressions | Clics | CTR |
|---|---|---|---|
| Recherche Google, requêtes listées | 4 744 | 35 | 0,7 % |
| Fonctionnalités d'IA générative de Google | 1 039 | 31 | 3,0 % |

- **Le site est vu, mais on clique peu dessus.** 4 744 apparitions pour 35 clics. Le problème n'est pas la visibilité, c'est ce que Google affiche (titre, description) et la position.
- **Les réponses IA de Google font mieux que la recherche classique** : un CTR environ 4 fois plus élevé. Les pages marques y sont déjà citées (CMZ 123 impressions, ONA 73, Geminis 72, Wenzel 55, CMZ TTS 52).
- Ce rapport ne mesure que Google. Les appels venus de ChatGPT, dont JB parle, n'y figurent pas : ChatGPT s'appuie sur Bing.

## 2. Les gisements, par volume d'impressions

| Groupe de requêtes | Impressions | Clics | Intention | Page qui doit capter |
|---|---|---|---|---|
| CMZ (tour cmz 300, cmz machine 124, cmz 103, cmz tour 54, cmz tts, ttl, td, ta) | 688 | 2 | Achat, marque | `/marque/cmz` + fiches CMZ |
| Tournage, décolletage, tours CNC multi-axes | 380 | 0 | Achat, générique | `/gamme/usinage` (section tournage) |
| Ernault Services (ernault services 201, ernault service, île-de-France, batignolles) | 348 | 3 | Navigation, SAV | `/ernault-services` + services |
| Chaudronnerie grande dimension, pièce unitaire, équipements process | 324 | 0 | **Sous-traitance** (cherche un chaudronnier) | `/gamme/chaudronnerie`, recentrée acheteurs |
| Usinage / fraisage + ville (Montpellier 72, Marseille 71, Hérault, Var, Nîmes) | 302 | 0 | **Sous-traitance** (cherche un atelier) | pages villes |
| Tôlerie (fournisseur, distributeur machine-outil de tôlerie, outillage) | 229 | 0 | **Achat, forte valeur** | `/gamme/tolerie` (aujourd'hui vide) |
| Occasion, rachat, revente | 199 | 0 | Achat occasion | `/occasion` + articles occasion |
| Spaleck, tonneau d'ébavurage | 143 | 1 | Achat | `/marque/spaleck` |
| ZMM | 125 | 0 | Marque | `/marque/zmm` |
| ONA, électroérosion | 125 | 0 | Marque | `/marque/ona` |
| Cincinnati, perceuses à colonne | 113 | 0 | Marque | `/marque/cincinnati` |
| Toyoda | 90 | 0 | Marque | `/marque/toyoda` |
| Wenzel, mesure | 81 | 0 | Marque | `/marque/wenzel` |
| Kaltenbach, scies | 79 | 0 | Marque | `/marque/kaltenbach` |
| Automatisation des machines d'usinage | 74 | 0 | Information | article « robotiser son atelier » |
| Geminis | 60 | 4 | Marque | `/marque/geminis` (meilleur CTR du site) |
| Arcane Group | 57 | 0 | Navigation | `/arcane-group` |
| Installation de machines-outils | 47 | 0 | Service | `/services/installation-intervention` + `/installations` |

À ne pas chasser : « usinage alma », « foreuse alma », « almacam », « alma torni », « alma quincaillerie ». Ces requêtes visent d'autres sociétés qui s'appellent Alma (389 impressions, presque aucune pour ALMA Machines-Outils). La requête utile est « alma machines outils » (15 clics sur 29), déjà bien captée.

Signal IA à exploiter : la requête « quelles sont les principales applications des machines cmz en france et dans quels secteurs elles sont utilisées le plus souvent ? » est une question posée en langage naturel. La page CMZ doit y répondre mot pour mot dans une FAQ.

## 3. Constats techniques (sur le repo d'octobre, à revérifier sur le repo actuel)

1. **Aucune page n'a sa propre méta description.** Les pages marques, fiches machines (161), gammes, villes et articles renvoient seulement un titre. Toutes héritent donc de la description générale du site (« Machines-outils industrielles neuves. 27 marques partenaires en PACA. »). Google affiche alors un extrait au hasard. C'est la première cause probable des CTR à 0 %.
2. Les `metaDescription` des marques existent dans `public/brandDescriptions.json`, mais ne sont pas branchées, et contiennent des fautes (« CMZneuves », « GEMINISneuves », « Tours … neuves »).
3. Titres faibles : `Gamme usinage`, `Machines-outils Marseille (PACA)`, et pour le blog le slug avec des espaces (« faut il robotiser atelier… »).
4. Les titres des marques ne reprennent pas la requête principale (CMZ : « Tours CNC CMZ | Haute précision | ALMA » alors que la requête est « tour cmz »).
5. Aucune FAQ sur les pages marques.
6. Les 10 articles du blog n'ont pas de date : pas de signal de fraîcheur, ni pour Google ni pour les IA.
7. `/gamme/tolerie` est vide alors que les requêtes tôlerie sont les plus commerciales du rapport. **Le backlog prévoyait de la supprimer : ne pas le faire.** La remplir avec les machines déjà au catalogue (pliage, cisaillage, poinçonnage, découpe laser).
8. Incohérence 27 / 28 marques entre la description générale et les données structurées.

## 4. Principe : développer l'existant, pas créer des pages

Toutes les actions portent sur des pages qui existent et qui ont déjà des impressions. Une page déjà vue 300 fois par mois et améliorée rapporte plus qu'une page neuve que Google ne connaît pas.

Pour chaque page, dans cet ordre :
1. Titre qui commence par la requête principale (40 à 65 caractères).
2. Méta description propre à la page, avec la zone (PACA, Occitanie), l'offre (neuf, installation, SAV) et un appel à l'action (140 à 160 caractères).
3. H1 et H2 qui reprennent les requêtes du groupe.
4. Un premier paragraphe qui répond directement à la question : qui, quoi, pour qui, où, avec quel service.
5. Les données réelles : tableau des modèles depuis `machines.json`, installations liées depuis `installations.js`.
6. Une FAQ de 4 à 6 questions tirées des vraies requêtes. Utile pour les réponses IA, même si Google n'affiche plus les FAQ en résultat enrichi.
7. Les liens internes : marque, fiches, gamme, installation, ville, services.

## 5. Plan par lot

| Lot | Contenu | Qui | Quand |
|---|---|---|---|
| 1 · Technique, tout le site | Méta descriptions par page, titres gammes / villes / blog, fautes des métas marques, dates des articles, 27 / 28 harmonisé | Claude Code | nuit 1 |
| 2 · Marques | CMZ et ses fiches, Ernault Services, Spaleck, ZMM, ONA, Cincinnati, Toyoda, Wenzel, Kaltenbach, Geminis, Arcane | Claude Code | nuit 1 et 2 |
| 3 · Gammes | Usinage (section tournage et décolletage), tôlerie remplie, chaudronnerie recentrée sur les acheteurs | Claude Code | nuit 2 |
| 4 · Villes | Montpellier, Marseille, Toulon, Nîmes, Nice : titres « machines-outils à [ville] », installations proches, un encadré « Nous vendons et installons des machines, nous ne faisons pas de sous-traitance » pour filtrer les appels | Claude Code | nuit 2 |
| 5 · Blog | Mise à jour des 10 articles : date, auteur (JB), liens vers marques et gammes, FAQ. Robotiser → automatisation. Presse plieuse → tôlerie. Stockage → racks Territoire Métallerie. Contrôle dimensionnel → Wenzel | Claude Code | nuit 2 |
| 6 · Hors site, pour les IA | Bing Webmaster Tools + sitemap, Google Business Profile, envoi des 4 emailings constructeurs, fiche Arcane, Europages, posts LinkedIn de JB avec lien vers la page marque, même phrase de présentation partout | Lucas | journée |
| 7 · Mesure | GA4 : canal « Assistants IA » et référents chatgpt.com / perplexity.ai. Relevé de départ de ce rapport. Nouveau relevé au 7 janvier sur les mêmes groupes | Lucas | journée |

À valider avec JB, sans bloquer le reste :
- l'angle « occasion » (`/occasion` et 2 articles), qui touche au positionnement « neuf » ;
- le recentrage de la page chaudronnerie ;
- l'encadré « pas de sous-traitance » sur les pages villes.
