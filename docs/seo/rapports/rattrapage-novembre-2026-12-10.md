# Rattrapage du programme de novembre · 10/12/2026

Branche : `seo/rattrapage-novembre` (5 commits, non fusionnée). Build `npm run build` passé après chaque point (215 pages).
Règle suivie : aucun nouveau design. Les blocs ajoutés reprennent les classes déjà en ligne (timeline et cartes grises d'Ernault Services, encadré orange de la sidebar ville, menu `details` du footer, bloc zone de /a-propos, carte de /arcane-group).

## 1. Pages modifiées (avant / après)

| Page | Élément | Avant | Après |
|---|---|---|---|
| `/ernault-services` | title | Ernault Services : le SAV machines-outils du réseau Arcane Group \| Alma Machines-Outils | Ernault Services : SAV machines-outils dans le Sud \| ALMA |
| | méta | Héritier de la maison Ernault (depuis 1892), Ernault Services est le SAV exclusif du réseau Arcane Group : installation, réparation… | Ernault Services assure le SAV des machines-outils vendues par ALMA : installation, hotline, réparation, pièces détachées. Intervention en PACA et Occitanie. (157 car.) |
| | H1 | Ernault Services | Ernault Services, le SAV des machines vendues par ALMA |
| `/services/installation-intervention` | title | Installation & intervention sur site \| Services ALMA \| Alma Machines-Outils | Installation et maintenance de machines-outils en PACA \| ALMA |
| | méta | extrait du service | Installation, mise en service et maintenance de machines-outils en PACA et Occitanie : préparation en atelier, intervention sur site, diagnostic et dépannage. (158 car.) |
| `/machines-outils/marseille` | title | Machines-outils Marseille (13) \| Alma Machines-Outils | Machines-outils à Marseille : usinage CNC, tôlerie, SAV \| ALMA |
| | méta | méta globale du site (« 27 marques partenaires en PACA ») | ALMA Machines-Outils, à Marseille : machines-outils neuves en direct constructeur pour les ateliers des Bouches-du-Rhône. Usinage, tôlerie, installation et SAV. (160 car.) |
| | H1 | Machines-outils à Marseille | Machines-outils neuves à Marseille et dans les Bouches-du-Rhône |
| `/blog/machine-mesurer-tridimensionnelle-neuve-comment-choisir` | nouvel article | n'existait pas | Machine à mesurer tridimensionnelle neuve : comment la choisir |

## 2. Ce qui a été ajouté, point par point

### Point 1 · `/ernault-services` (cahier 3.7), commit `8d6f353`
- Section « Machines d'autres marques » rendue prudente (relecture du 10/12) : seuls restent les faits sourcés (savoir-faire Ernault, SAV Hartford), puis « Contactez-nous en précisant la marque, le modèle, l'année, la commande numérique et le défaut constaté : nous étudions votre demande au cas par cas. » Même formulation dans la FAQ.
- H2 : Qui est Ernault Services (Rocheservière, avril 2007, reprise des services clients d'Ernault SA à Cholet, 1892, SAV exclusif Arcane, SAV exclusif Hartford en France depuis septembre 2010 selon ernault.com) · Ce qui est couvert (liste existante + hotline + formations, liens vers les 3 pages services) · Comment se passe une intervention dans le Sud (3 étapes, sans délai chiffré) · Machines d'autres marques : que pouvons-nous faire ? · Notre équipe · Questions fréquentes sur le SAV.
- FAQ de 5 questions (zone PACA et Occitanie, y compris Île-de-France pour la requête « ernault service ile de france », hotline, machines non achetées chez ALMA, pièces détachées, formations) + balisage `FAQPage`.
- **Équipe dé-chiffrée** : « 7 techniciens », « 3 chargés d'affaires », etc. sont devenus des rôles sans nombre, puisque le cahier interdit de publier un effectif avant que JB tranche entre 7 + 3 et 10.
- Données de la FAQ dans `src/data/services.js` (`ernaultFaq`). Composant `src/components/FaqList.jsx` (details/summary, classes existantes, fonction `faqJsonLd`).

### Point 2 · Zone d'intervention, commit `5f4e121`
- Texte : « Basés à Marseille, nous intervenons en Provence-Alpes-Côte d'Azur et en Languedoc (Occitanie) : Bouches-du-Rhône, Var, Vaucluse, Alpes-Maritimes, Alpes-de-Haute-Provence, Hautes-Alpes, Gard, Hérault et Corse. France entière sur demande, avec le réseau Arcane Group et les techniciens d'Ernault Services. » (vérifié dans le HTML de /a-propos, /services et /ernault-services)
- Départements lus sur la carte Arcane existante (ALMA : 2A, 2B, 04, 05, 06, 13, 30, 34, 83, 84). Les Pyrénées-Orientales (66) sont attribuées à Recmis sur cette carte.
- Le bloc de /a-propos est factorisé dans `src/components/ZoneInterventionSection.jsx` (même balisage, mêmes classes). Les pastilles de villes renvoient maintenant vers les pages villes, et Nîmes et Montpellier ont été ajoutées.
- Repris avec la carte `arcane-map-france.webp` (même rendu que sur /arcane-group) sur `/services` et `/ernault-services`.
- Chapô de /a-propos : « … en Provence-Alpes-Côte d'Azur et en Occitanie ».

### Point 3 · Article CMM, commit `262595a`
- Format identique aux 10 articles : entrée en tête de `blogData.json` (id 11, catégorie Qualité, 784 mots, 4 min) + corps markdown dans `blogContent.json`. Champ `author: "Jean-Baptiste Borron"` ajouté (prêt pour le `BlogPosting` du lot 0) et signature visible en tête d'article. Date : 10/12/2026.
- Données Wenzel tirées uniquement de `machines.json` : Xo, LH, KMG, GT, exaCT, WM-MMA (volumes de mesure). Aucun prix, aucun délai.
- Liens : `/marque/wenzel` (2 fois), les 6 fiches Wenzel, `/services/installation-intervention`, `/contact`. Le lien vers l'article sur l'occasion a été retiré (relecture du 10/12) : la section « Neuf ou occasion » est devenue « Une machine neuve, configurée autour de vos pièces », et l'article ne mentionne plus l'occasion.
- Statut Wenzel non confirmé : formulation « ALMA vous accompagne sur les machines Wenzel ». Jamais « distributeur ».
- FAQ de 3 questions (MMT ou CMM, MMT pour petites pièces, contrôle interne par tomographie).
- Visuel : `/images/machines/wenzel/lh.avif` (photo produit 900 px, déjà sur le site).

### Point 4 · `/machines-outils/marseille` (cahier 3.8), commit `fc6e8b4`
- Le gabarit ville accepte des champs optionnels (`seo`, `h1`, `intro`, `encadre`, `offreIntro`, `departement`, `sav`, `faq`). Les autres villes ne changent pas.
- Encadré de qualification sous le H1 (texte exact du cahier), offre ALMA (pas de stock, mise en concurrence, devis sous 48 h, visite sur demande), installations du 13 tirées de `installations.js` (Territoire Métallerie, AMP à Éguilles), SAV et maintenance, FAQ de 5 questions + `FAQPage`.
- 721 mots, environ 87 % de contenu propre à la page (comparaison avec Toulon).
- Section « Machines les plus demandées » non publiée (donnée JB manquante).
- Tirets cadratins retirés des libellés « proximité » de toutes les villes.

### Point 5 · Footer, commit `c24c487`
- Accroche : « Spécialiste en machines-outils industrielles neuves en Provence-Alpes-Côte d'Azur et en Occitanie ».
- Bande Arcane : « Membre du réseau ARCANE GROUP : la force d'un réseau national de machines-outils ».
- **Menu « Installations récentes »** : les 5 libellés et le lien « Toutes les installations » sont bien présents dans le HTML rendu par le serveur (vérifié sur `next start`). Les 6 lignes vides du texte copié viennent du menu déroulant fermé par défaut, parce qu'un navigateur ne copie pas le contenu d'un `<details>` fermé. Les visiteurs voient les libellés en ouvrant le menu, et Google lit le HTML. Je n'ai rien changé. Option si tu veux que les libellés soient toujours visibles (outils IA qui lisent le texte affiché) : remplacer le menu déroulant par une liste simple, comme « Nos Services ».

## 3. Ce qui n'a pas été fait, et pourquoi
- **Délais d'intervention SAV** et **machines les plus demandées à Marseille** : rien publié, en attente de JB.
- **Zones industrielles autour de Marseille** : le paragraphe existant « L'industrie à Marseille » (Vitrolles-Marignane, Château-Gombert, Airbus Helicopters, Fos) est conservé tel quel. Il n'a pas été validé par JB (cahier 3.8).
- **Hors périmètre, à traiter au lot 0** : le `<title>` des articles de blog est encore le slug (« machine mesurer tridimensionnelle neuve comment choisir | Alma Machines-Outils ») ; aucun article de blog n'est dans `sitemap.js` ; la méta globale parle de « 27 marques partenaires en PACA » ; le JSON-LD global limite `areaServed` à 8 départements (sans la Corse) ; la méta de /a-propos annonce « plus de 10 ans d'expertise » (chiffre non sourcé, le kit dit « 15+ ans d'expérience cumulée »).
- **Repéré au passage** : `/machines-outils/perpignan` a un contenu dans le gabarit mais pas de route (404). Vérifié le 10/12 : aucun lien interne ni entrée de sitemap ne pointe vers cette URL, donc rien à retirer. **À l'inverse, le sitemap liste `/machines-outils/cannes` et `/machines-outils/digne-les-bains`, qui répondent 200 avec le titre « Ville non trouvée »** (route déclarée, mais pas de contenu dans le gabarit) : pages vides indexables, à corriger au lot 0 ou 3 (retrait du sitemap + 301, ou contenu). Le CTA de /arcane-group dit encore « votre interlocuteur en région PACA ». L'article robotisation contient un tiret demi-cadratin. L'article sur le contrôle dimensionnel d'occasion présente ALMA comme vendeur d'occasion, ce qui contredit la décision du 10/12 (lot 5). Les gammes vides Tôlerie et Menuiserie sont encore dans le footer.

## 4. À fournir par JB
- **[À CONFIRMER] Corse** dans la zone d'intervention : elle est attribuée à ALMA (2A, 2B) sur la carte Arcane et maintenue dans le texte, mais elle ne figure pas dans la formule validée « PACA et Languedoc ».
- Délais réels d'intervention SAV dans le Sud et organisation des interventions.
- Effectif Ernault à publier : 7 + 3, ou 10.
- Machines d'autres marques : jusqu'où Ernault Services intervient-il ? Pour l'instant, le texte invite à envoyer marque, modèle, année, CN et défaut.
- Zones industrielles servies autour de Marseille et machines les plus demandées.
- Statut écrit d'ALMA pour Wenzel.
- Bio auteur pour le blog. Photo HD d'une MMT Wenzel si possible : le visuel actuel de l'article est une photo produit de 900 px.

## 5. À vérifier par Lucas (`cd frontend-next && npm run dev`)
- http://localhost:3000/ernault-services : sections, FAQ dépliable, bloc zone et carte.
- http://localhost:3000/services : bloc zone et carte avant le CTA.
- http://localhost:3000/a-propos : nouveau texte de zone, pastilles cliquables.
- http://localhost:3000/services/installation-intervention : onglet du navigateur.
- http://localhost:3000/blog : le nouvel article en grande tuile.
- http://localhost:3000/blog/machine-mesurer-tridimensionnelle-neuve-comment-choisir : rendu du visuel, liens.
- http://localhost:3000/machines-outils/marseille : encadré, installations, SAV, FAQ.
- Footer (toutes pages) : accroche, bande Arcane, menu Installations ouvert.

Fusion après relecture :
`git checkout main && git pull && git merge --no-ff seo/rattrapage-novembre && git push`
