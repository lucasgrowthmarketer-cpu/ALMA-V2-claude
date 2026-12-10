# Emailing décembre 2026 · Maintenance et SAV avec Ernault Services

## Objets à tester (A/B sur 10 à 20 % de la base)
- **A** : Une machine à l'arrêt, quelle que soit sa marque (48 caractères)
- **B** : Et si votre SAV ne demandait pas la marque ? (44 caractères)

## Pré-header
Installation, maintenance, dépannage : Ernault Services intervient en PACA, en Languedoc, en Corse, et partout en France sur demande.

## Expéditeur
Jean-Baptiste · ALMA (adresse de réponse lue par JB)

## Segment cible
Base Sellsy complète, **après la purge des 356 adresses invalides** et hors désabonnés. Les industriels qui ont déjà un parc machines sont le cœur de cible : l'emailing répond aux appels de maintenance que JB reçoit, y compris de personnes qui l'ont trouvé via ChatGPT.

## Créneau
Mardi 15 décembre 2026 vers 9 h.

## Images
| Image | Hébergement | État |
|---|---|---|
| `alma-logo-white.png` | https://www.alma-machines-outils.fr/images/alma-logo-white.png | en ligne |
| `jb-borron-rond.png` | fichiers Sellsy (URL message-business) | en ligne |
| `alma-zone-intervention-arcane.jpg` (1064 x 869, 131 Ko) | https://www.alma-machines-outils.fr/images/email/alma-zone-intervention-arcane.jpg | **en ligne seulement après la fusion de `seo/petites-machines` sur `main` et le déploiement Railway**. Sinon, la téléverser dans les fichiers Sellsy et remplacer l'URL dans le HTML. |

## Avant l'envoi
1. Remplacer `#DESINSCRIPTION_SELLSY_A_REMPLACER` par la variable de désinscription Sellsy (éditeur Sellsy).
2. Vérifier que la carte s'affiche (voir ci-dessus).
3. Test vers Gmail mobile, Outlook et Apple Mail.

## Contrôles faits
- Aucun tiret cadratin ni demi-cadratin.
- Chiffres : 1892 (Ernault, `01` §6). Départements de la zone lus sur la carte Arcane.
- Liens absolus, tous vérifiés en 200 le 10/12/2026, sauf l'image de la carte (déploiement en attente) : `https://www.alma-machines-outils.fr`, `/ernault-services`, `tel:`, `mailto:`.
- Poids HTML : 18,7 Ko.
- Aperçus : `apercu-desktop.png` (800 px) et `apercu-mobile.png` (376 px), générés avec Chrome headless (Playwright non installé).
