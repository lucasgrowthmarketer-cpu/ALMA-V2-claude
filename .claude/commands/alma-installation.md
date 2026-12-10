---
description: Ajoute une installation client dans la rubrique Installations récentes (page, photos, post LinkedIn).
argument-hint: "[infos de JB : client, ville, machine, besoin, photos]"
---
Ajoute une installation ALMA à partir de ces informations : $ARGUMENTS

1. Lis la trame T11 de `docs/projet-claude/03-TRAMES-LIVRABLES.md` et `frontend-next/src/data/installations.js`.
2. Vérifie l'accord client : seuls Technidrill, ERI, Territoire Métallerie et AMP sont citables, plus tout client que Lucas confirme explicitement. Sinon `client: null` et un `lieuLabel` générique. Ne mets jamais de nom de personne.
3. Photos : convertis en WebP (1600 px max, qualité 80) dans `frontend-next/public/images/installations/`, noms sans nom de client non citable.
4. Ajoute l'entrée dans `installations.js` (slug, menuLabel, client, secteur, ville, departement, marques, machines avec slug de fiche si elle existe, titre, accroche d'environ 150 caractères, besoin, solution, enseignement, photos). Uniquement les faits fournis par JB ; un champ inconnu reste null.
5. Si la marque n'a pas de page sur le site, ne mets pas de lien marque et signale-le.
6. `npm run build`, puis vérifie la page en local (desktop et mobile).
7. Rédige le post LinkedIn associé (trame T4) et ajoute-le à `docs/linkedin/a-publier.md`.
8. Journal dans `09-JOURNAL-BACKLOG.md`.
