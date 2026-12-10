---
description: Crée une page thématique (petites machines, machines à mesurer CMM, maintenance, sous-traitance...).
argument-hint: "[thème + éléments fournis par JB]"
---
Crée une page thématique ALMA sur : $ARGUMENTS

1. Lis `01-ALMA-IDENTITE-OFFRE.md`, `02-REGLES-REDACTION.md`, `04-CHARTE-DA.md` et `05-SITE-TECHNIQUE.md` dans `docs/projet-claude/`.
2. Choisis l'emplacement le plus cohérent (page de services, page de gamme, nouvelle route) en réutilisant les composants existants. Toute nouvelle route va dans le sitemap.
3. Structure : titre clair centré sur le besoin, sommaire, sections avec titres sous forme de questions, tableau comparatif si pertinent, FAQ, appel à l'action vers un formulaire.
4. Cas particuliers :
   - **Petites machines** : uniquement les marques et modèles validés par JB, avec ses prix « à partir de ». Sans liste validée, prépare la structure et liste ce qu'il faut demander à JB.
   - **Maintenance** : ALMA oriente vers Ernault Services ; dire clairement ce qu'ALMA fait et ne fait pas.
   - **Sous-traitance** : ALMA ne fait pas de sous-traitance ; formulaire court pour orienter la demande.
5. JSON-LD adapté (`FAQPage`, `Service` ou `ItemList`), liens internes vers les fiches et les installations.
6. `npm run build`, vérification visuelle, commit, journal.
