---
description: Refond une page marque pour le référencement et la conversion (ex. CMZ, Geminis).
argument-hint: "[slug de la marque, ex. cmz]"
---
Refonds la page marque `$ARGUMENTS` du site ALMA.

1. Lis `docs/projet-claude/01-ALMA-IDENTITE-OFFRE.md`, `02-REGLES-REDACTION.md` et `05-SITE-TECHNIQUE.md`. Repère le rendu des pages marque (`frontend-next/src/app/marque/[brandSlug]/` et le composant client associé, à retrouver avec une recherche) et les données (`brands_simple.json`, `machines.json`).
2. Si des exports Search Console sont dans `docs/reporting/`, relève les requêtes de cette marque (impressions, position, CTR) pour cibler titre, méta et H1.
3. Contenu à ajouter, sans rien inventer :
   - les séries et modèles présents dans `machines.json`, avec un tableau de capacités tiré des fiches ;
   - les installations liées à la marque (`installations.js`) ;
   - le rôle d'Arcane Group et d'Ernault Services (vente, import, SAV) quand il s'applique à la marque ;
   - une FAQ : neuf ou occasion, délais, financement, intervention en PACA et Occitanie, SAV ;
   - un appel à l'action vers le formulaire de devis.
4. Données structurées : `FAQPage` et `BreadcrumbList` en JSON-LD. Title de 40 à 65 caractères, méta de 140 à 160 caractères.
5. Liens internes : vers les fiches machines de la marque, les installations, la page ville Marseille et la page maintenance.
6. `npm run build`, vérification visuelle en local, commit.
7. Journal dans `09-JOURNAL-BACKLOG.md`.
