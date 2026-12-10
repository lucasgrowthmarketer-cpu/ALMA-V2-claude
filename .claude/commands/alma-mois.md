---
description: Journée mensuelle ALMA. Enchaîne le programme du mois, du site jusqu'au récap et à la facture.
argument-hint: "[mois, ex. janvier 2027]"
---
Tu lances la journée mensuelle ALMA pour : $ARGUMENTS

Objectif : tout le programme du mois en une journée de travail de Lucas, avec un livrable vérifié à chaque étape.

1. **État des lieux.** Lis `docs/projet-claude/09-JOURNAL-BACKLOG.md` et `docs/projet-claude/08-RELATION-FACTURATION.md`. Dresse la liste des chantiers du mois (programme annoncé sur la dernière facture + reports). Demande à Lucas les éléments reçus de JB (photos, contacts, validations) et les exports Search Console déposés dans `docs/reporting/`.
2. **Plan de la journée.** Présente la liste ordonnée (site d'abord, puis contenus, puis emailing et LinkedIn, puis récap et facture) avec ce qui est bloqué faute d'élément de JB. Attends un « go » de Lucas.
3. **Site.** Pour chaque chantier site, utilise la commande dédiée (`/alma-page-marque`, `/alma-page-thematique`, `/alma-fiches-machines`, `/alma-installation`). Un commit par chantier, après `npm run build` réussi.
4. **Emailing du mois** avec `/alma-emailing`.
5. **Posts LinkedIn du mois** avec `/alma-linkedin`.
6. **Récap et facture** avec `/alma-recap-facture`. N'y mets comme « fait » que ce qui est en ligne ou envoyé.
7. **Journal.** Mets à jour `09-JOURNAL-BACKLOG.md` : réalisé du mois, reports, programme du mois suivant.

Règle de facturation : la facture part le 1er du mois pour le mois qui commence (abonnement), payable à 7 jours, avec la mention « règlement non conditionné à l'achèvement des chantiers ».
