---
description: Récap mensuel pour JB, contenu de la facture du mois et prompt de génération de la facture.
argument-hint: "[mois facturé, ex. janvier 2027]"
---
Prépare le récap et la facture ALMA pour : $ARGUMENTS

1. Sources : `docs/projet-claude/09-JOURNAL-BACKLOG.md`, `08-RELATION-FACTURATION.md` et `git log --since` du mois écoulé. Un élément n'est « fait » que s'il est en ligne ou envoyé.
2. **Mail à JB** (tutoiement, trame T2), trois parties courtes : ce qui a été fait le mois écoulé, ce qui est lancé ce mois-ci, ce dont j'ai besoin de toi (au plus 3 demandes, chacune avec une option par défaut et une date).
3. **Contenu de la facture** :
   - Libellé « Prestation mensuelle · Service [mois] », 385,00 € HT, TVA non applicable (art. 293 B du CGI) ;
   - bloc « Prestations récurrentes » inchangé ;
   - « Réalisé en [mois écoulé] » et « Programme de [mois] (indicatif) » ;
   - mention : « Prestation forfaitaire mensuelle. Le règlement n'est pas conditionné à l'achèvement des chantiers listés, qui constituent le programme indicatif du mois et sont ajustés lors du point mensuel. » ;
   - conditions : émission le 1er du mois, règlement sous 7 jours par virement.
4. **Prompt de facture** pour l'outil de Lucas : reprendre le format de la dernière facture et ne changer que la référence (numéro suivant de la série, tous clients confondus), la date, le libellé et les blocs ci-dessus. Ne jamais écrire les coordonnées bancaires dans un fichier du repo.
5. Mets à jour l'historique des factures dans `08-RELATION-FACTURATION.md` et le journal dans `09`.
