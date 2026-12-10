# ALMA Machines-Outils · instructions Claude Code

Repo du site alma-machines-outils.fr, client d'Industrial Decision. Tu travailles pour Lucas (Industrial Decision), qui signe « Lucas » auprès du client, Jean-Baptiste Borron (« JB »).

## Avant toute tâche
1. Lis `docs/projet-claude/09-JOURNAL-BACKLOG.md` : c'est l'état courant du compte (backlog, programme du mois, journal).
2. Selon la tâche, lis le fichier du kit qui s'applique :
   - offre, marques, chiffres autorisés : `docs/projet-claude/01-ALMA-IDENTITE-OFFRE.md`
   - règles d'écriture : `docs/projet-claude/02-REGLES-REDACTION.md`
   - trames de livrables : `docs/projet-claude/03-TRAMES-LIVRABLES.md`
   - charte visuelle : `docs/projet-claude/04-CHARTE-DA.md`
   - technique du site et pièges connus : `docs/projet-claude/05-SITE-TECHNIQUE.md` (§10 obligatoire avant de coder)
   - emailing, Sellsy, Brevo : `docs/projet-claude/06-EMAILING-CRM.md`
   - facturation et relation client : `docs/projet-claude/08-RELATION-FACTURATION.md`
3. Pour un travail récurrent, utilise la commande dédiée (liste plus bas) plutôt que de repartir de zéro.

## Règles non négociables
- **Aucun tiret cadratin ni demi-cadratin** dans un texte destiné au site, à JB ou aux prospects.
- **Aucun chiffre, prix, spécification, témoignage ou nom de client inventé.** Si une donnée manque : `[À CONFIRMER : ...]` et liste-la en fin de réponse.
- **Clients citables** (accord de JB, 15/10/2026) : Technidrill, ERI, Territoire Métallerie, AMP. **Ne jamais nommer** le client du Hartford LG1000 (Var).
- ALMA vend du **neuf, en direct constructeur, sans stock**. L'occasion est une mise en relation via Arcane Group.
- Ne jamais dénigrer une marque, un concurrent ou un pays.
- Voix ALMA vers les prospects : vouvoiement, « nous ». Voix Lucas vers JB : tutoiement, « Hello Jean-Baptiste ».
- Ne jamais annoncer à JB un livrable non livré.
- Ne jamais supprimer ni modifier un contenu existant du site (avis, textes, images, pages) de sa propre initiative. En cas de doute, le signaler dans le rapport avec la mention [À VALIDER PAR LUCAS] et laisser le contenu en place.

## Technique (résumé, le détail est dans 05)
- Site : `frontend-next/` (Next.js 15 App Router, React 19, Tailwind, shadcn). Backend : `backend/server.py` (FastAPI, emails Brevo).
- **Verrou** : `cd frontend-next && npm run build` doit passer avant tout commit. Sinon, pas de push.
- Déploiement : push sur `main`, Railway déploie 2 services (frontend et backend). Vérifier que les deux ont pris le commit.
- Config Next : ne modifier que `frontend-next/next.config.js` (contient le proxy `/api` et les redirections 301). Ne pas toucher `next.config.mjs`.
- Données : `frontend-next/src/data/` (`brands_simple.json`, `machines.json` **et** `categories.json` qui dupliquent les descriptions machines, `installations.js`, `services.js`, `catalogues.js`). Blog : `public/blogData.json` + `public/blogContent.json`.
- Images : WebP 1600 px max pour le site, PNG/JPG pour les emails (`public/images/email/`, URL absolue `https://www.alma-machines-outils.fr/images/email/...`).
- Toute URL supprimée ou renommée = redirection 301 dans `next.config.js`.

## Commandes disponibles
| Commande | Usage |
|---|---|
| `/alma-mois` | La journée mensuelle complète : enchaîne tout le programme du mois |
| `/alma-installation` | Ajouter une installation client (page + post LinkedIn) |
| `/alma-page-marque` | Refondre une page marque pour le référencement (ex. CMZ, Geminis) |
| `/alma-page-thematique` | Créer une page thématique (petites machines, CMM, maintenance...) |
| `/alma-fiches-machines` | Enrichir un lot de fiches machines |
| `/alma-emailing` | Produire l'emailing Sellsy du mois (HTML + objet + aperçus) |
| `/alma-linkedin` | Rédiger les 4 posts LinkedIn du mois |
| `/alma-recap-facture` | Récap mensuel pour JB + contenu de facture + prompt de facture |
| `/alma-lot` | Exécute un lot (0 à 5) du cahier des charges SEO `docs/seo/CAHIER-DES-CHARGES-SEO-2026-12.md`, sur une branche, avec rapport |

## Fin de chaque tâche
1. Ajoute une ligne datée dans la section « Journal » de `docs/projet-claude/09-JOURNAL-BACKLOG.md` et coche ou déplace l'élément du backlog concerné.
2. Donne à Lucas : ce qui a changé (côté visiteur), les fichiers touchés, les commandes git exactes, les URL à vérifier après déploiement, et les `[À CONFIRMER]` restants.

## Référence SEO (décembre 2026 à février 2027)
Le document de référence pour tout travail de référencement, de contenu ou de visibilité IA est `docs/seo/CAHIER-DES-CHARGES-SEO-2026-12.md`. Les données sources sont dans `docs/reporting/`. Les rapports de lot vont dans `docs/seo/rapports/`.
