---
description: Enrichit un lot de fiches machines (texte, caractéristiques, FAQ, liens).
argument-hint: "[slugs des fiches ou marque]"
---
Enrichis ces fiches machines ALMA : $ARGUMENTS

1. Les descriptions existent en double : `frontend-next/src/data/machines.json` **et** `categories.json`. Toute modification se fait dans les deux.
2. N'utilise que des caractéristiques présentes dans les données existantes ou dans un catalogue constructeur fourni par Lucas (`frontend-next/public/catalogues/`). Aucune valeur inventée.
3. Supprime tout vocabulaire d'occasion (« sans investir dans du neuf », « reconditionné ») : ALMA vend du neuf.
4. Pour chaque fiche : une accroche orientée usage, les points forts factuels, pour quels ateliers, et des liens vers la page marque et une installation liée s'il y en a une.
5. `npm run build`, vérifie 2 fiches en local, commit, journal.
