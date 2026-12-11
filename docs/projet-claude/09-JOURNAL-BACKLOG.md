# 09 · Journal et backlog

> Le seul fichier qui change toutes les semaines. C'est l'état courant du compte ALMA.
> Dernière mise à jour : **11 décembre 2026**.
> Règle : à la fin de chaque production, Claude propose les lignes à ajouter ici ; l'utilisateur les colle et remplace le fichier dans le projet.

## 1. Backlog priorisé

### Périmètre de novembre 2026 (inscrit sur la facture d'octobre) · priorité référencement
Base : requêtes Search Console à forte impression sur 28 jours (au 24/10) : CMZ, tour CMZ, CMZ machine, tour Geminis, Ernault Services, CMM, usinage CNC machine Marseille.
1. Pôle CMZ : page marque + fiches tours CMZ (titres, métas, contenu, FAQ, maillage vers l'installation Technidrill).
2. Tours Geminis : page marque + fiches.
3. Ernault Services et maintenance : page SAV dédiée (demandes de maintenance, y compris via ChatGPT). **Fait le 10/12 sur `seo/rattrapage-novembre`, à fusionner** (`/ernault-services` enrichie, pas de nouvelle URL).
4. Contenu d'appui : article machines à mesurer tridimensionnelles (CMM), lien vers Wenzel. **Fait le 10/12 sur `seo/rattrapage-novembre`, à fusionner.**
5. Usinage CNC à Marseille : page ville enrichie + maillage avec les installations du 13 (Territoire Métallerie, AMP). **Fait le 10/12 sur `seo/rattrapage-novembre`, à fusionner.**
6. Backlinks constructeurs : envoi des 4 emailings + suivi.
7. Google Business : optimisation + campagne d'avis.
8. Reporting fin novembre : comparaison Search Console avant / après sur ces requêtes.
9. Emailing du mois (Sellsy) : maintenance et SAV avec Ernault Services. Puis un emailing thématique chaque mois. **HTML prêt le 10/12** (`docs/emailings/2026-12-maintenance-sav/`), à envoyer après fusion.
Côté JB : publier les posts LinkedIn fournis (avec lien vers le site), relayer en statut WhatsApp, envoyer la demande d'avis à ses clients, répondre sous 5 jours ouvrés.

Objectif d'octobre : solder les chantiers vendus sur la facture de septembre (voir `08` §3), puis émettre la facture d'octobre.

### Cahier SEO 2026-12 · avancement des lots
| Lot | Statut |
|---|---|
| 0 · Technique | **Fait et fusionné le 11/12** (`e22fdf5`, rapport `docs/seo/rapports/lot-0-2026-12-11.md`) |
| 1 | accueil fait le 11/12 sur `seo/decembre-1` ; CMZ, fiches CMZ, Ernault, installation-intervention, Marseille déjà faits (écarts listés dans le rapport decembre-1) |
| 2 à 5 | à faire |

### Décembre 2026 · retours de Lucas après vérification locale (10/12)
| # | Action | Qui | Statut |
|---|---|---|---|
| D1 | **Pages installations** : le ton « Le besoin / La solution ALMA » fait trop IA, à réécrire plus naturellement. Ajouter de nouvelles installations dès que JB en envoie | Claude Code, données JB | à faire |
| D2 | **Recherche du site** : taper « Akira » mène à une fiche machine au lieu de la page marque. La page marque doit sortir en premier | Claude Code | à faire |
| D3 | **Page Akira** : revoir la présentation de l'encadré machines accessibles et le pictogramme de la documentation | Claude Code | à faire |
| D4 | **Logos et photos** : détourage sur fond neutre (Akira, XYZ, logo Everising illisible), page Partenaires, menu Marques au survol avec logos comme sur le site vente-machine-outil | Lucas | à faire |
| D5 | **Catalogues** : mettre en ligne les versions mises à jour (fichiers fournis par Lucas) | Claude Code, fichiers Lucas | en attente des fichiers |
| D6 | **Ernault Services et Arcane** : liens dans les deux sens avec leurs sites | Lucas / Claude Code | à faire |
| D7 | **Page Services** : remplacer les photos génériques | Lucas / Claude Code | à faire |
| D8 | **Article CMM** : visuel trop proche des autres articles | Claude Code, visuel Lucas | à faire |
| D9 | **Nouvel article de blog** sur les machines accessibles (Akira SV, ZMM, XYZ, Tyro...), programme de décembre | Claude Code | **fait et fusionné le 11/12** (`8226730`) |
| D10 | **Photos de machines sur fond noir ou gris, à refaire sur fond neutre** (blanc pur ou détourage transparent). Signalées par Lucas : Akira PC (fond noir), XYZ RMX et RLX (fond gris), Hartford LG, HSA-EA et les autres Hartford (fond noir). Liste complète ci-dessous | Lucas, détourage Claude Code | **31 photos sûres traitées le 10/12** (branche `seo/d10-photos`, fusionnée dans `main` le 10/12, `68c8f4e`) : 26 validées par Lucas et remplacées, 5 refusées (Axile V, Hartford HCMC, Phenix Alpha-Jet, MD-Jet, Projet 5X), logos Everising, LASIT et RoboJob remplacés. Reste : les 30 photos « à vérifier », non traitées |
| D11 | **Pages Akira, XYZ, Tyro, ZMM, Everising et IMET** à enrichir comme CMZ (séries et usages, pour quels ateliers, FAQ) pour mettre vraiment en avant les machines accessibles. Données des fiches uniquement, aucun chiffre inventé. Même mécanisme que CMZ : une entrée par marque dans `src/data/seoMarques.js` | Claude Code | **fait et fusionné le 11/12** (`8226730`) |
| D12 | **Accueil, bloc machines accessibles** : le bouton « Demander une sélection adaptée à votre budget » et le lien « Toutes les machines accessibles » ne sont pas alignés (le lien est trop haut) | Claude Code | **fait et fusionné le 11/12** (`8226730`) |
| D13 | **/marques** : logo Axile absent, logo Logitower peu lisible | Claude Code, logos Lucas | à faire |
| D14 | **Article CMM** : texte trop serré, à aérer (paragraphes plus courts, intertitres, espacements) | Claude Code | **fait et fusionné le 11/12** (`8226730`) |
| D15 | **Lien vers `/gamme/usinage#machines-accessibles`** : arrive en bas de page, à rendre plus direct. Vérifier le compteur du filtre (7 en usinage, 8 en chaudronnerie) | Claude Code | à faire |
| D16 | **Liens sortants vers les partenaires** dans le site (Ernault Services, Arcane Group, constructeurs) | Claude Code | à faire |
| D17 | **Pages Services** (installation et intervention, etc.) accessibles seulement depuis le footer : étudier un accès depuis le header | Claude Code | à faire |
| D18 | **Page marque Thoman** à créer (gabarit D11) quand les données seront disponibles : modèles, capacités, catalogue, accord de citation du client Régis (83) | Claude Code, données JB | en attente des données |

**D10 · Détail des photos** (analyse automatique du cadre extérieur de chaque photo de `public/images/machines/`, 147 fichiers, le 10/12/2026) :
- **Fond noir (23)** :
  - `frontend-next/public/images/machines/akira/5ax.webp` (akira-5-ax)
  - `frontend-next/public/images/machines/akira/pc.webp` (akira-pc)
  - `frontend-next/public/images/machines/axile/dc.webp` (axile-dc)
  - `frontend-next/public/images/machines/axile/g.webp` (axile-g)
  - `frontend-next/public/images/machines/axile/v.webp` (axile-v)
  - `frontend-next/public/images/machines/cmz/td-long-2.webp` (-) (image non utilisée par une fiche)
  - `frontend-next/public/images/machines/cmz/td-long.webp` (cmz-td-long)
  - `frontend-next/public/images/machines/cmz/ttl.webp` (cmz-ttl)
  - `frontend-next/public/images/machines/cmz/tts.webp` (cmz-tts)
  - `frontend-next/public/images/machines/hartford/hcmc.webp` (hartford-hcmc)
  - `frontend-next/public/images/machines/hartford/hsa-ea.webp` (hartford-hsa-ea)
  - `frontend-next/public/images/machines/hartford/lg.webp` (hartford-lg)
  - `frontend-next/public/images/machines/hartford/sw.webp` (hartford-sw)
  - `frontend-next/public/images/machines/kaltenbach/kbp.webp` (kaltenbach-kbb-kbs-kbp)
  - `frontend-next/public/images/machines/kaltenbach/kdp.webp` (kaltenbach-kdb-kdm-kdl-kdp)
  - `frontend-next/public/images/machines/kaltenbach/kf.webp` (kaltenbach-kf)
  - `frontend-next/public/images/machines/kaltenbach/kks.webp` (kaltenbach-kks)
  - `frontend-next/public/images/machines/phenix/alpha-jet.webp` (phenix-alphajet)
  - `frontend-next/public/images/machines/phenix/alphax-cut.webp` (phenix-alphacut)
  - `frontend-next/public/images/machines/phenix/dual-cut.webp` (phenix-dualcut)
  - `frontend-next/public/images/machines/phenix/md-cut.webp` (phenix-mdcut)
  - `frontend-next/public/images/machines/phenix/md-jet.webp` (phenix-mdjet)
  - `frontend-next/public/images/machines/phenix/projet-5x.webp` (phenix-projet-5x)
- **Fond gris uniforme (8)**, visible comme un rectangle gris sur les cartes blanches :
  - `frontend-next/public/images/machines/danobat/estarta.webp` (danobat-estarta)
  - `frontend-next/public/images/machines/danobat/id.webp` (danobat-i-d)
  - `frontend-next/public/images/machines/danobat/mikroturn-h.webp` (danobat-mikroturn-horizontal)
  - `frontend-next/public/images/machines/danobat/vg.webp` (danobat-vg)
  - `frontend-next/public/images/machines/danobat/xg.webp` (danobat-xg)
  - `frontend-next/public/images/machines/lasit/rototag.webp` (lasit-towerlabel-rototag)
  - `frontend-next/public/images/machines/xyz/machine.webp` (xyz-rlx)
  - `frontend-next/public/images/machines/xyz/rmx.webp` (xyz-rmx)
- **À vérifier à l'œil (30)** : bord non uniforme (fond dégradé, décor, ou machine coupée au bord de l'image). Tous ne sont pas à refaire :
  - `frontend-next/public/images/machines/cincinnati/perceuse-auto.webp` (cincinnati-perceuse-automatique-usinage)
  - `frontend-next/public/images/machines/cincinnati/perceuse-colonne.webp` (cincinnati-perceuse-a-colonne-usinage)
  - `frontend-next/public/images/machines/danobat/dbot.webp` (danobat-dbot)
  - `frontend-next/public/images/machines/everising/v.webp` (everising-v)
  - `frontend-next/public/images/machines/geminis/gt5i.webp` (geminis-gt)
  - `frontend-next/public/images/machines/haco/flex-bend.webp` (haco-flexbend)
  - `frontend-next/public/images/machines/haco/gsx.webp` (haco-gsx)
  - `frontend-next/public/images/machines/kingsland/compact.webp` (kingsland-compact)
  - `frontend-next/public/images/machines/kingsland/multi.webp` (kingsland-multi)
  - `frontend-next/public/images/machines/lasit/bemark.webp` (lasit-micromark-bemark)
  - `frontend-next/public/images/machines/lasit/rotomark.webp` (lasit-polaris-rotomark)
  - `frontend-next/public/images/machines/lasit/universal.webp` (lasit-fibre-mopa-co2-uv-pico)
  - `frontend-next/public/images/machines/logitower/inloader.webp` (logitower-inloader)
  - `frontend-next/public/images/machines/logitower/logicomb.webp` (logitower-logicomb)
  - `frontend-next/public/images/machines/robojob/pallet-load.webp` (robojob-pallet-load)
  - `frontend-next/public/images/machines/spaleck/diabolo.webp` (spaleck-diabolo-2p-xl)
  - `frontend-next/public/images/machines/spaleck/labox.webp` (spaleck-labox)
  - `frontend-next/public/images/machines/spaleck/xa.webp` (spaleck-px300)
  - `frontend-next/public/images/machines/spaleck/y.webp` (spaleck-y)
  - `frontend-next/public/images/machines/tyro/alumatic.webp` (tyro-alumatic)
  - `frontend-next/public/images/machines/tyro/aqualab.webp` (tyro-aqualab)
  - `frontend-next/public/images/machines/tyro/carfer.webp` (tyro-carfer)
  - `frontend-next/public/images/machines/tyro/tp.webp` (tyro-tp)
  - `frontend-next/public/images/machines/tyro/trs.webp` (tyro-guidal)
  - `frontend-next/public/images/machines/tyro/tyrobut.webp` (tyro-tyrobut)
  - `frontend-next/public/images/machines/tyro/visumatic.webp` (tyro-visumatic)
  - `frontend-next/public/images/machines/unitech/cnc.webp` (unitech-cnc)
  - `frontend-next/public/images/machines/unitech/dr.webp` (unitech-dr)
  - `frontend-next/public/images/machines/unitech/tgi.webp` (unitech-tgi)
  - `frontend-next/public/images/machines/wenzel/lh.avif` (wenzel-lh)

### P0 · Cette semaine
| # | Action | Qui | Statut |
|---|---|---|---|
| 1 | Déployer les **catalogues usinage et chaudronnerie** (livraison `alma-catalogues-2026-gammes.zip`, build validé) puis les envoyer à JB | Lucas | livraison prête, à pousser |
| 2 | Purger les **356 adresses invalides** dans Sellsy (liste repoussoir) | Lucas | à faire |
| 3 | **Backlinks constructeurs** CMZ, HACO, Spaleck, Kaltenbach : un mail HTML par marque, prêt à envoyer par JB (`03` T10) + tableau de suivi | Lucas prépare, JB envoie | à faire |
| 4 | Récupérer les **projets clients** envoyés par JB (nom, région, machine) pour la rubrique Installations récentes | Lucas | sur l'ancien PC, à retrouver |

### P1 · Octobre
| # | Action | Qui | Statut |
|---|---|---|---|
| 5 | **Rubrique « Installations récentes »** : module `/installations` + 4 à 5 pages (une par machine installée) + un post LinkedIn par installation (`03` T11) | Lucas / Ayoub | en attente des données JB |
| 6 | **Campagne 02 CMZ** via Sellsy (prompt A2), puis **03 HACO** et **04 Arcane**, une par semaine, le mardi vers 7h30 | Lucas | prompts prêts, HTML à produire |
| 7 | **Relancer les 212 cliqueurs** : export Sellsy, emails 1 à 1 signés JB par vagues (`03` T9) | Lucas prépare, JB envoie | à faire |
| 8 | **Fiche Google Business** : optimisation + campagne de collecte d'avis (mail et SMS type pour les clients de JB) | Lucas | à faire |
| 9 | **Prospection sortante ciblée** : fichier d'industriels PACA et Languedoc par code NAF et par gamme, séquence de cold emails | Lucas | à faire |
| 10 | Vérifier dans Brevo que la **séquence post-téléchargement J+3 / J+10** est active et part bien | Lucas | fait selon Lucas, à vérifier |
| 11 | Renvoi de la campagne 01 aux **1 245 non-ouvreurs** avec un autre objet | Lucas | à faire |

### Récurrent chaque mois (contrat)
1 page prioritaire + 1 contenu d'appui · 1 backlink · 1 post Google Business + routine avis · 4 posts LinkedIn (2 JB, 2 page) · reporting + call de 30 min. Process LinkedIn : envoyer à JB chaque post prêt à copier, avec un seul visuel et le créneau.

### P2 · Site et contenus
| # | Action | Qui | Statut |
|---|---|---|---|
| 12 | ~~Supprimer la gamme vide tôlerie~~ **Annulé le 10/12/2026** : les requêtes tôlerie font 229 impressions en 3 mois, à forte intention d'achat. On remplit `/gamme/tolerie` avec les machines existantes (voir `docs/reporting/2026-12/analyse-gsc-3-mois.md`) | Claude Code | `/alma-optim-gsc` |
| 13 | Ajouter au site les marques du catalogue absentes (**Kent, Kasto, Garboli, Zopf, Thoman**) | Ayoub, données JB | en attente des données |
| 14 | Remplacer aussi le catalogue général du site (version WeasyPrint de 22 pages) par la version finale de 10 pages ? | décision Lucas / JB | à trancher |
| 15 | Obtenir une **photo HD de JB** | JB | à demander |
| 16 | Clarifier la mention d'origine de **Spaleck** | JB | à demander |

## 2. Questions ouvertes pour JB (au call mensuel, questions fermées)
- Les 2 demandes de devis d'octobre : devis envoyé oui / non ? signé oui / non ?
- Les 4 à 5 installations à mettre en avant : accord des clients pour être cités, photos disponibles ?
- Expéditeur humain pour les campagnes (« Jean-Baptiste · ALMA ») : d'accord ?
- Contacts chez CMZ, HACO, Spaleck et Kaltenbach pour les backlinks ?
- Liste de clients à solliciter pour les avis Google ?
- Données des marques Kent, Kasto, Garboli, Zopf, Thoman ? Photo HD récente ? Origine à afficher pour Spaleck ?

## 3. Journal (du plus récent au plus ancien)
- **11/12/2026 (images emailings constructeurs)** · Sur `main` (`16c0e39`) : 8 images des emailings CMZ, HACO, Kaltenbach et Spaleck dans `public/images/email/`, aux noms des HTML. `alma-logo-white.png` et `alma-zone-intervention-arcane.jpg` déjà en place. Les 10 URL répondent 200 en ligne. IndexNow non relancé : aucune page modifiée (images hors sitemap), les 212 pages du 11/12 déjà envoyées (200).
- **11/12/2026 (fusion décembre 2)** · `seo/decembre-2` fusionnée dans `main` (`47ff2f0`) après validation de Lucas. Déploiement vérifié en ligne (~70 s). IndexNow : 212 URL modifiées depuis le 11/12, HTTP 200.
- **11/12/2026 (session décembre 2)** · Branche `seo/decembre-2`, build vert, **non fusionnée** : étiquette accessible sur Hartford LG et 5A, CMZ TA, HACO OptiForm et TS(X), Spaleck Diabolo (11 accessibles par gamme) ; Hartford LG sur l'accueil ; /marque/hartford refaite (modèle D11) ; TA dans l'encadré CMZ ; encadrés HACO et Spaleck, section accessibles sur /gamme/chaudronnerie ; article complété (Hartford, CMZ TA, chaudronnerie) ; D11 §7. Backlog D18 : page Thoman. Rapport : `docs/seo/rapports/decembre-2-2026-12-11.md`.
- **11/12/2026 (fusion décembre 1)** · `seo/decembre-1` fusionnée dans `main` (`8226730`) après validation de Lucas (chiffres du site gardés sur les cartes de /brochures). Déploiement vérifié en ligne (~70 s). IndexNow : 212 URL modifiées depuis le 11/12, HTTP 200.
- **11/12/2026 (décembre 1, compteurs)** · Sur `seo/decembre-1` : Airbus Helicopters gardé ; nombres de machines et de marques calculés partout (`src/data/compteurs.js`) : FAQ Marseille et plaquette générale (148 au lieu de « plus de 160 »), plaquettes usinage (21 / 96) et chaudronnerie (10 / 65 au lieu de 12 / 65, écart avec le PDF signalé). Toujours non fusionnée.
- **11/12/2026 (décembre 1, décisions de Lucas)** · Sur `seo/decembre-1` : coquille « En, » corrigée sur 17 fiches, « devis sous 48 h » confirmé (07 §5 ter), nombre de machines calculé sur l'accueil (148), `/services/installation-intervention` refaite selon le cahier 3.7 (H1, étapes, Ernault, zone, FAQ). Industriels de la page Marseille listés pour décision (Airbus Helicopters seul non client). « Plus de 160 machines » (FAQ Marseille, plaquette) signalé. Toujours non fusionnée.
- **11/12/2026 (session décembre 1)** · IndexNow lancé sur `main` : 210 URL du sitemap et 14 anciennes adresses, HTTP 200. Document D11 ajouté (`docs/seo/D11-PAGES-MACHINES-ACCESSIBLES.md`). Branche `seo/decembre-1`, 6 commits, build vert, **non fusionnée** : accueil selon le cahier 3.1 (H1, Nos gammes, Équiper un petit atelier, 5 installations, SAV, reprise, FAQ ; rien supprimé), pages Akira, ZMM, XYZ, Everising, IMET et Tyro selon D11, article « Machines-outils accessibles » (D9), D12 (alignement mesuré : 9,5 px corrigés), D14 (styles du corps des articles absents faute de plugin typography, CMM aéré). Écarts du lot 1 et 17 fiches avec la coquille « En, » listés dans `docs/seo/rapports/decembre-1-2026-12-11.md`.
- **11/12/2026 (fusion lot 0)** · `seo/lot-0-technique` fusionnée dans `main` (`e22fdf5`) après validation de Lucas. En ligne vérifié : clé IndexNow 200, 301 des fiches suffixées et de Cannes / Digne, sitemap 220 URL, nouveaux titles, dates du blog. Reste à faire par Lucas : `npm run indexnow -- --depuis 2026-12-11` + les 14 anciennes adresses, renvoi du sitemap dans Search Console et Bing.
- **11/12/2026 (lot 0, corrections avant fusion)** · Sur `seo/lot-0-technique`, après relecture de Lucas : dates de publication non vérifiables retirées de 10 articles (dates du 15/01 au 25/02 présentes dès le premier commit, Spaleck contredit par git), remplacées par la date réelle de dernière modification ; seul l'article CMM garde « Publié le 10/12/2026 ». 12 fiches en double (9 Thiel `-chaudronnerie`, 3 Cincinnati `-usinage`) fusionnées dans la fiche sans suffixe, visibles dans les deux gammes, 301 dans `next.config.js` ; compteurs Thiel, Cincinnati et Spaleck corrigés. 301 Cannes → Nice, Digne → Aix-en-Provence. `sameAs` Arcane ajouté. Sitemap : 220 URL. Toujours non fusionnée.
- **11/12/2026 (lot 0 SEO technique)** · Branche `seo/lot-0-technique`, 4 commits, build vert, **non fusionnée**. Blog rendu côté serveur (11 articles dans le sitemap, auteur et dates visibles, BlogPosting, 404 propre), registre SEO `src/content/seo/` (236 titles et descriptions uniques, générées depuis les données pour marques et fiches), contrôle `scripts/check-seo.mjs` avant chaque build, JSON-LD Organization + LocalBusiness global, fiches sans `offers` InStock, fil d'Ariane + BreadcrumbList partout, nombre de marques calculé, désambiguïsation accueil et /a-propos, coquilles (Spaleck Y, « CMZneuves ») et 57 lignes de tirets cadratins, IndexNow (clé + `npm run indexnow`). Cannes et Digne (« Ville non trouvée ») passées en noindex. Points à trancher : 301 Cannes / Digne, canonical des 12 fiches en double, coquilles des types machines, vocabulaire d'occasion des descriptions de marques, ancienneté affichée (10, 15 ou 20 ans). Rapport : `docs/seo/rapports/lot-0-2026-12-11.md` (+ annexe des métas).
- **10/12/2026 (fusion D10)** · `seo/d10-photos` fusionnée dans `main` (`68c8f4e`) après vérification locale de Lucas. Backlog D12 à D17 ajouté (retours de Lucas : alignement du bloc accessibles de l'accueil, logos Axile et Logitower, aération de l'article CMM, lien et compteur du filtre accessibles, liens sortants partenaires, accès aux pages Services depuis le header).
- **10/12/2026 (D10 validation)** · Bilan de Lucas appliqué sur `seo/d10-photos` : 26 photos détourées copiées à la place des originales dans `public/images/machines/` (même nom, mêmes dimensions, aucun code modifié). 5 refusées laissées en place (Axile V, Hartford HCMC, Phenix Alpha-Jet, MD-Jet, Projet 5X). Logos officiels sous les noms existants : `everising.webp` (PNG officiel converti), `lasit.webp` (PNG officiel réduit à 800 px), `robojob-new.svg` (SVG officiel). Les 30 photos « à vérifier » restent à traiter. `cmz/td-long-2.webp` n'est affichée sur aucune page. Non fusionné.
- **10/12/2026 (D10 photos)** · Branche `seo/d10-photos` : 31 photos sûres détourées (23 fond noir, 8 fond gris) avec rembg dans `.venv-photos` (Python 3.12 Homebrew déjà présent, le `python3` du Mac est en 3.9.6, trop ancien pour rembg qui demande 3.11 ou plus). Masque complété par l'écart à la couleur du fond sur les fonds unis, pour garder les parties sombres. Originaux dans `docs/photos-originales/avant/`, résultats dans `apres/`, rien remplacé sur le site. Déconseillées : Phenix MD-Jet et Projet 5X (table noire effacée). 3 logos officiels proposés (Everising, LASIT, RoboJob). Planche : `docs/photos-originales/planche.html`.
- **10/12/2026 (fusion)** · Pages marques réordonnées une dernière fois (grille des machines, encadré accessibles, modèles et caractéristiques, pour quels ateliers, installation liée, SAV et occasion, catalogue, À propos, FAQ). Backlog D10 (photos sur fond noir ou gris, liste des fichiers) et D11 (enrichir les 6 marques accessibles). `seo/petites-machines` fusionnée dans `main` (inclut le rattrapage de novembre), validé par Lucas.
- **10/12/2026 (retours Lucas, pages marques)** · Sur `seo/petites-machines` : gabarit des pages marques réordonné (H1 + intro, grille des machines avec bouton « Voir la fiche », encadré machines accessibles, installation liée, À propos, contenus, catalogue, SAV, FAQ). Rien supprimé. Bloc « Installation récente » affiché aussi sur HACO, Hartford, GER et LASIT (champ `marques` d'`installations.js`). La mention « Machines accessibles, livrées rapidement » n'est pas dans le header (voir réponse du 10/12). Backlog décembre D1 à D9 ajouté.
- **10/12/2026 (CMZ, Geminis, emailing SAV)** · Sur `seo/petites-machines` : `/marque/cmz`, fiches CMZ TTS/TTL/TD/TA et `/marque/geminis` refondues (cahier 3.2, 3.3, 3.9 ; FAQ, Technidrill, JSON-LD). Emailing « maintenance et SAV toutes marques » prêt : `docs/emailings/2026-12-maintenance-sav/` (objets A « Une machine à l'arrêt, quelle que soit sa marque », B « Et si votre SAV ne demandait pas la marque ? »), envoi proposé mardi 15/12 vers 9 h, après purge des 356 invalides et déploiement de l'image de la carte. Règle ajoutée dans `CLAUDE.md` : ne jamais supprimer ni modifier un contenu existant sans validation. Rapport : `docs/seo/rapports/cmz-geminis-emailing-2026-12-10.md`.
- **10/12/2026 (petites machines)** · Branche `seo/petites-machines` (depuis le rattrapage), build OK, non fusionnée : étiquette `compacte` sur 15 machines (Akira PC et SV, XYZ, 4 Tyro, ZMM CU, Everising S et ILA, 4 IMET), bloc « Équiper un petit atelier » sur l'accueil, section H2 + filtre sur /gamme/usinage, encadré « Modèles compacts » sur 6 pages marques. Corrections Lucas du même jour : étiquette renommée `accessible`, Akira SV et ZMM CU validées, argument « délais courts » ; les avis de l'accueil sont des avis Google réels (mention « Avis Google » ajoutée, noté dans `07` §5 bis). Rapport : `docs/seo/rapports/petites-machines-2026-12-10.md`.
- **10/12/2026 (décisions Lucas)** · Ernault Services intervient sur **toutes les marques** (installation, maintenance, dépannage), pas seulement sur les machines vendues par ALMA : formulation publiée sur `/ernault-services`. **Corse confirmée** dans la zone ALMA (2A, 2B, comme sur la carte Arcane). Zone affichée : PACA et Languedoc / Occitanie, France entière sur demande.
- **10/12/2026 (rattrapage novembre)** · Branche `seo/rattrapage-novembre`, 5 commits, build OK, non fusionnée : `/ernault-services` enrichie (cahier 3.7, FAQ, effectifs dé-chiffrés), zone « PACA et Languedoc / Occitanie, France entière sur demande » sur /a-propos, /services et /ernault-services avec la carte Arcane, article « Machine à mesurer tridimensionnelle neuve : comment la choisir », `/machines-outils/marseille` enrichie (cahier 3.8), footer (zone, tiret cadratin). Menu Installations du footer : libellés présents, lignes vides du copier-coller dues au menu fermé. Rapport : `docs/seo/rapports/rattrapage-novembre-2026-12-10.md`.
- **10/12/2026** · Décision : l'occasion n'est pas développée (JB ne met pas son stock en ligne, et ça dessert le « neuf »). `/occasion` devient l'angle reprise de l'ancienne machine lors d'un achat neuf. Arcane : fiche ALMA déjà faite. Posts LinkedIn avec lien CMZ : déjà publiés.
- **10/12/2026** · Analyse Search Console sur 3 mois (`docs/reporting/2026-12/`) : 4 744 impressions et 35 clics sur les requêtes listées, 1 039 impressions et 31 clics dans les réponses IA de Google. Premiers leviers : méta descriptions propres à chaque page (absentes), pôle CMZ (688 impressions), tournage et décolletage, Ernault Services, tôlerie. Commande `/alma-optim-gsc` créée pour un travail de nuit sur une branche.
- **24/10/2026** · Pas de retour de JB depuis le 15/10, call prévu lundi 19/10 non tenu. Émission de la facture d'octobre (en retard : due le 5/10) et passage à un fonctionnement par défaut : point mensuel fixe (1er mardi du mois), et sans retour sous 5 jours ouvrés sur une demande, Lucas avance avec l'option par défaut proposée.
- **15/10/2026 (retour JB)** · Clients citables : Technidrill, ERI (Vallauris), Territoire Métallerie (Marseille, laser HACO + racks de stockage de tôle, marque des racks volontairement non citée), AMP (Éguilles, LASIT). **Petras ne doit pas être cité** : page anonymisée, nouvelle URL `/installations/var-centre-usinage-hartford-lg1000` avec redirection 301. Les 2 demandes de devis du site étaient hors secteur : transmises par JB à Antoine Gautier (Recmis) et Aymeric Junot (AgileMO). Demandes étrangères sans réponse. JB reçoit beaucoup d'appels (maintenance, recherche de sous-traitant) de personnes qui l'ont trouvé **via ChatGPT**. JB vérifie l'accès Google Business.
- **15/10/2026 (v2 installations)** · Pages installations transformées en landing pages : bouton « Être rappelé » dès le haut de page, formulaire « projet similaire » après la section 02 (passe par `/api/contact`, catégorie « Projet similaire · [installation] », email JB + BCC Lucas + liste Brevo #6, événement GA4 `generate_lead`), barre de rappel fixe en bas d'écran après la section 02, section 03 renommée « Ce que ça change pour vous », fonds sombres alignés sur le gris du footer, menu déroulant « Installations récentes » dans le footer. Railway ne déployait plus depuis mi-septembre (application GitHub de Railway sans accès au repo) : corrigé.
- **15/10/2026 (suite)** · Installations 2 à 5 intégrées : Petras (Pourrières, 83, Hartford LG1000, angle SAV Arcane / Ernault), Études et Réalisation Industrielle (Vallauris, 06, rectifieuse GER SRA-40/20 neuve plutôt qu'un rétrofit), découpe laser HACO (Marseille, nouveau bâtiment, client non nommé), LASIT CompactMark G9 (réception usine en Italie, client non nommé). Thoman (client Régis, 83) en attente d'infos.
- **15/10/2026** · Module « Installations récentes » construit (`/installations` + `/installations/[slug]`, données dans `src/data/installations.js`, lien footer, sitemap). Installation 1/5 : **Technidrill, Carros (06)**, 3 tours CNC CMZ choisis ensemble + reprise d'une machine robotisée (2 photos). Livraison groupée prévue à la fin (catalogues + installations + mails constructeurs).
- **14/10/2026** · Facture de septembre (F2600022) réglée ; octobre volontairement non émise tant que les chantiers de septembre ne sont pas avancés. Catalogues usinage (8 p.) et chaudronnerie (6 p.) reproduits et intégrés au site (livraison prête, build validé). Brochures et lead-gate passés sur `submitForm`. 3 fiches machines réécrites (vocabulaire d'occasion retiré). Photo du hero confirmée dans le repo. Création du projet Claude ALMA.
- **06/10/2026** · 2 demandes de devis reçues via le site. JB a publié les posts LinkedIn, mais en regroupant les visuels orange dans un seul post avec un texte réduit.
- **16/09/2026** · Campagne 01 « Catalogue 2026 » envoyée via Sellsy : 1 579 délivrés, 21,2 % d'ouverture, 13,4 % de clic, 212 cliqueurs, 356 adresses invalides, 0 plainte. Rapport PDF + mail d'accompagnement livrés.
- **Septembre 2026** · Configuration Sellsy : domaine d'envoi authentifié, SPF unique fusionné, DKIM, DMARC, sous-domaine de tracking (DNS OVH). HTML de l'emailing corrigé pour Sellsy (mode clair forcé, débordements mobiles, images en URL absolue, désinscription Sellsy).
- **Fin août / septembre 2026** · Hero d'accueil : vidéo remplacée par une photo (déploiement à vérifier).
- **Août 2026** · Emailing catalogue 2026 (design via prompt pour IA externe), 5 mockups du site en 2 séries, 5 posts LinkedIn + PDF, prompts des emailings CMZ, HACO et Arcane. Pack de validation envoyé à JB avec la facture d'août (payée).
- **23/07/2026** · Footer (4 icônes sociales, mention Industrial Decision), curseur custom crosshair orange, 9 logos HD (CMZ, RoboJob, Kaltenbach en SVG), logo Geminis mis à jour.
- **Mi-juillet 2026** · Correction critique des formulaires (proxy `/api`, double `/api` Occasion, toast d'erreur au lieu du `mailto`). Listes Brevo séparées #5 à #9, attributs SOCIETE / TELEPHONE / SOURCE, BCC Lucas. Domaine authentifié dans Brevo, restriction d'IP désactivée.
- **Juillet 2026** · Lead-gate sur les téléchargements de catalogues, endpoint `/api/catalogue-lead`.
- **Juin / juillet 2026** · Module Services (hub + 4 pages), page Ernault Services, header et footer.
- **Juin 2026** · Catalogues téléchargeables (24 marques + 3 plaquettes), catalogue et article Spaleck, filtres de gamme rétractables, carte Arcane Group.
- **Mars / avril 2026** · Migration CRA vers Next.js 15 SSR. SEO de 8 à environ 72/100.
