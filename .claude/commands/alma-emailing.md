---
description: Produit l'emailing Sellsy du mois (HTML conforme, objet, pré-header, aperçus).
argument-hint: "[thème du mois]"
---
Produis l'emailing ALMA du mois sur le thème : $ARGUMENTS

1. Lis `docs/projet-claude/06-EMAILING-CRM.md` (règles HTML Sellsy §4), `04-CHARTE-DA.md` et la trame T3 de `03-TRAMES-LIVRABLES.md`. Référence de structure validée : `docs/emailings/reference/ALMA-emailing-catalogue-SELLSY-corrige.html`.
2. Livre dans `docs/emailings/AAAA-MM-theme/` :
   - `emailing.html` : tables, CSS inline, 620 px, mode clair forcé, boutons VML, `box-sizing: border-box`, images PNG/JPG en URL absolue, lien de désinscription `DESINSCRIPTION_SELLSY_A_REMPLACER` ;
   - `objet.md` : 2 objets à tester (35 à 60 caractères, éditoriaux), le pré-header, le segment cible et le créneau (mardi vers 9 h) ;
   - les aperçus desktop et mobile en PNG (Playwright).
3. Images : PNG/JPG dans `frontend-next/public/images/email/`, à pousser sur le site avant l'envoi.
4. Vérifie : aucun tiret cadratin, chaque chiffre sourcé dans `01`, tous les liens absolus et valides, poids HTML inférieur à 100 Ko.
5. Journal dans `09-JOURNAL-BACKLOG.md`.
