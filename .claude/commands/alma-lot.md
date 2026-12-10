---
description: Exécute un lot du cahier des charges SEO (docs/seo/CAHIER-DES-CHARGES-SEO-2026-12.md), sur une branche dédiée, avec build et rapport.
argument-hint: "[numéro du lot : 0 à 5] [option : nom d'une page pour ne faire qu'elle]"
---
Tu exécutes le lot `$ARGUMENTS` du cahier des charges SEO d'ALMA. Tu travailles en autonomie. Quand un point demande l'avis de JB ou de Lucas, tu prends l'option la plus prudente, tu continues, et tu le notes dans le rapport.

## 1. Avant de toucher au code
1. Lis, dans cet ordre :
   - `CLAUDE.md` ;
   - `docs/seo/CAHIER-DES-CHARGES-SEO-2026-12.md` (en entier, puis relis la section du lot) ;
   - `docs/projet-claude/02-REGLES-REDACTION.md` ;
   - `docs/projet-claude/05-SITE-TECHNIQUE.md` ;
   - `docs/projet-claude/09-JOURNAL-BACKLOG.md`.
2. `git checkout main && git pull`, puis crée la branche du lot :

   | Lot | Branche |
   |---|---|
   | 0 | `seo/lot-0-technique` |
   | 1 | `seo/lot-1-cmz-sav-marseille` |
   | 2 | `seo/lot-2-gammes` |
   | 3 | `seo/lot-3-villes` |
   | 4 | `seo/lot-4-marques` |
   | 5 | `seo/lot-5-brochures-blog` |

   Si la branche existe déjà, reprends-la.
3. Fais l'état des lieux réel des fichiers concernés avant de modifier quoi que ce soit : le cahier a été écrit à partir du site en ligne et d'une ancienne copie du repo.
4. Pour un lot de contenu, relève dans `docs/reporting/` les requêtes de chaque page (Search Console et Bing) et garde-les sous les yeux pendant la rédaction.
5. Si les skills marketing externes sont installés (`copywriting`, `copy-editing`, `schema`, `ai-seo`, `seo-audit`, `site-architecture`, `programmatic-seo`), applique leur méthode. Le cahier et les règles du kit priment toujours.

## 2. Pendant le lot
- Respecte toutes les règles de la section 1 du cahier :
  - aucune invention ;
  - aucun statut de distributeur non confirmé ;
  - client du Var anonyme ;
  - pas d'occasion ;
  - aucun tiret cadratin ni demi-cadratin ;
  - vouvoiement ;
  - aucune nouvelle librairie ;
  - aucune nouvelle URL ni URL modifiée sans redirection 301.
- Qualité avant volume. Chaque paragraphe doit répondre à une requête réelle ou apporter un fait vérifiable. Relis chaque page comme un acheteur industriel pressé : si une phrase ne lui sert à rien, supprime-la.
- Après chaque page ou sous-partie : `cd frontend-next && npm run build`. Si le build ou le contrôle SEO échoue, corrige avant de continuer. Puis commit avec un message clair, terminé par les lignes d'attribution prévues.
- Les données dupliquées (`machines.json` et `categories.json`) sont modifiées ensemble.

## 3. Fin du lot
1. Écris `docs/seo/rapports/lot-N-AAAA-MM-JJ.md`, avec :
   - les pages modifiées (avant / après : title, méta, H1) ;
   - ce qui a été ajouté ;
   - ce qui n'a pas pu être fait et pourquoi ;
   - **À fournir par JB** ;
   - **À vérifier par Lucas** : les URL à ouvrir en local avec `npm run dev`.
2. Ajoute une ligne datée au journal de `09-JOURNAL-BACKLOG.md`.
3. `git push -u origin <branche>`. **Ne fusionne pas dans `main`** : c'est Lucas qui le fait après relecture, ce qui déclenche le déploiement Railway.
4. Termine par 5 lignes maximum : ce qui est prêt, les URL à vérifier, et la commande de fusion :
   `git checkout main && git pull && git merge --no-ff <branche> && git push`
