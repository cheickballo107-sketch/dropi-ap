# DROPI — état du projet et transfert de conversation
Date de mise à jour : 2 janvier 2027

## Dépôt et version
- Dépôt GitHub : https://github.com/cheickballo107-sketch/dropi-ap
- Branche active : `main`
- Site public prévu : https://cheickballo107-sketch.github.io/dropi-ap/
- Dernier commit de `index.html` au moment de cette note : `fc2b6608b90f2d016e06f9273edf443cb4669cc5f7cc0ebcb8af616735ef0d9c`
- Le code a été relu après écriture : structure HTML ouvrante/fermante valide, section `view-world` présente. La publication GitHub Pages et le rendu final sur téléphone restent à confirmer dans le navigateur.

## Direction produit et design à préserver
- Conserver la version visuelle phare approuvée par le propriétaire du projet. Ne pas restaurer une ancienne maquette rejetée et ne pas remplacer la disposition choisie.
- Priorité de développement et de présentation : **Univers Afrique**, avec une expérience internationale complémentaire.
- Style visuel : moderne, chic, crédible, international, aéré et adapté aux téléphones Android, iPhone/iPad et ordinateurs.
- Les photographies doivent être pertinentes pour leur catégorie, réalistes et variées. Éviter les répétitions de photos entre les rubriques.
- Les photos de produits vendus doivent provenir des annonces réelles des vendeurs. Ne pas présenter des photos décoratives comme des photos de produits effectivement disponibles.
- Le site doit éviter les produits, prix, stocks, origines ou disponibilités inventés.

## Modifications réalisées dans cette séquence

### A. Refonte de la rubrique Mode mondial
1. Remplacement de l'ancienne vitrine mondiale par une présentation éditoriale plus premium.
2. Nouvelle bannière internationale et message de positionnement « Le monde, à portée de main ».
3. Huit univers visuels : mode, sneakers, sacs/accessoires, beauté, technologie, maison/décoration, montres/bijoux et sport/outdoor.
4. Ajout d'une section « Les marchés du monde » avec six régions : Europe, Asie, Amérique du Nord, Amérique du Sud, Moyen-Orient et Océanie.
5. Les filtres régionaux recherchent uniquement des informations d'origine/pays présentes dans les données produit. En l'absence de produits dont l'origine est renseignée, une explication s'affiche au lieu de créer de fausses offres.
6. Ajout d'informations de transparence sur le pays d'origine, le pays d'expédition, la devise, les frais, les délais et les éventuelles restrictions.
7. Ajout d'un appel à l'action vers l'espace vendeur.
8. Adaptation responsive pour petits écrans, tablettes et écrans plus larges.
9. Correction du libellé de navigation en « Mode mondial ».

### B. Clarification de la rubrique MODE
La rubrique MODE est organisée comme un grand univers qui regroupe :
- Vêtements femme, homme et enfant : hauts, robes, pantalons, costumes, chemises, tenues de cérémonie, etc.
- Chaussures : baskets/sneakers, sandales, talons, bottes et chaussures classiques.
- Sacs et accessoires : sacs, ceintures, lunettes, bijoux et accessoires de tenue.
- Mode enfant : vêtements et chaussures pour enfants.

La beauté, les soins et les cosmétiques restent un univers distinct. La technologie et la maison ne sont pas des sous-catégories de la mode.

### C. Amélioration des images
1. Recherche de nouvelles références photographiques, notamment sur Unsplash, pour les univers mode, chaussures, accessoires, beauté, technologie, maison, montres, sport, cuisine et culture africaine.
2. Remplacement des photos répétées dans les bannières, cartes de catégories, aperçus et rubriques culinaires.
3. Variation des visuels de mode et de sneakers afin d'éviter de retrouver la même photographie sur plusieurs rubriques.
4. Renouvellement de plusieurs images de recettes africaines et internationales.
5. Remplacement des répétitions d'images de l'Univers Afrique et des restaurants.
6. Audit automatisé final du HTML : **106 URL d'images analysées, 106 URL uniques ; 91 identifiants photo Unsplash, aucun identifiant répété** au moment du contrôle.
7. Les URL sont uniques dans le code contrôlé. Le chargement effectif de chaque image distante doit encore être vérifié visuellement sur le site publié et sur plusieurs appareils.
8. Les images éditoriales servent à illustrer les univers. Elles ne remplacent pas les photos authentiques des annonces vendeurs.

### D. Corrections techniques
1. Le filtre de marché par région a été corrigé pour lire le tableau de produits réellement chargé par l'application, plutôt que de dépendre uniquement de `window.products`.
2. Le libellé de navigation a été corrigé.
3. Les modifications ont été enregistrées directement sur la branche `main`.

## Historique des commits principaux de cette séquence
- `d04cbf8` — première refonte de la vitrine mondiale.
- `4d561ac` — correction de l'accès au catalogue réel pour les filtres pays.
- `222e49a` — correction du libellé « Mode mondial ».
- `084112f` — première actualisation des images et ajout de la hiérarchie Mode.
- `b613b98`, `02c628e`, `a8c2ccb` — réduction des répétitions d'images.
- `f4cc89c`, `59ec9f7`, `fc2b660` — remplacement des dernières URL répétées et vérification finale de l'unicité des images.

## Éléments importants du projet déjà établis
- DROPI est une marketplace et plateforme de livraison, avec un pilote initial à Abidjan, Côte d'Ivoire, et une ambition internationale.
- Rôles prévus : acheteur, vendeur, livreur et administrateur. Un même compte doit pouvoir cumuler plusieurs rôles lorsque le système le permet.
- Le parcours doit conserver une sélection claire des rôles et une expérience d'accueil soignée.
- L'Univers Afrique doit être particulièrement riche : pagnes, tenues traditionnelles, artisanat, accessoires, produits alimentaires, cuisine et commerces africains.
- Le projet comporte des espaces vendeurs/livreurs, des boutiques, grossistes, restaurants, supermarché, Adjamé Street, Photo Studio, livraison, catalogue, panier et paiements.
- Les principes de sécurité validés comprennent la vérification d'identité, les contrôles de livraison, QR codes à usage unique et la journalisation des actions sensibles.
- Les paiements envisagés incluent les solutions Mobile Money et le portefeuille DROPI. Ne pas prétendre que les intégrations internationales sont actives sans vérification technique.

## État antérieur Supabase à reprendre avec prudence
- La dernière note de suivi indiquait que l'audit SQL s'était arrêté au bloc 237.
- Le bloc 236 avait été validé ; le résultat du bloc 237 restait à confirmer.
- La progression annoncée par le propriétaire était de 64 %, avec un objectif de 80 %. Ne pas augmenter artificiellement le pourcentage : le faire uniquement après travail et vérification réellement accomplis.
- Garder les scripts de diagnostic en lecture seule séparés des scripts de modification.
- L'utilisateur préfère les scripts regroupés en grands blocs adaptés à une utilisation sur téléphone.
- Sens de « OK » : autorisation de passer à l'étape suivante (« allons-y »), pas preuve qu'un script SQL a réussi.

## Prochaines étapes prioritaires
1. Ouvrir le site public sur téléphone et vérifier que la nouvelle version est bien publiée.
2. Vérifier visuellement toutes les images : chargement, cadrage, cohérence avec la catégorie, absence de répétition à l'écran et bonne qualité mobile.
3. Vérifier que les images Unsplash récemment ajoutées chargent effectivement ; remplacer immédiatement celles qui échouent.
4. Vérifier les sous-catégories Mode et leur correspondance avec les catégories réelles enregistrées dans Supabase.
5. Vérifier les filtres par région avec des produits dont le pays d'origine est réellement renseigné.
6. Enrichir le formulaire vendeur avec pays d'origine, pays d'expédition, devise, poids/dimensions, zones livrées, délais, taxes et frais éventuels.
7. Construire et tester les règles de livraison internationale, de douane et de restrictions par destination avant d'annoncer une disponibilité mondiale.
8. Vérifier les paiements, remboursements, litiges et protections acheteur/vendeur avant toute activation transfrontalière.
9. Continuer les améliorations de l'Univers Afrique sans modifier la maquette phare approuvée.

## Consigne de reprise
Commencer par lire ce document et vérifier le dernier état de la branche `main`. Ne pas refaire les modifications déjà enregistrées. Préserver la version phare approuvée, poursuivre les améliorations sur cette version et confirmer le déploiement public avant d'annoncer que les changements sont visibles.


## Mise à jour complémentaire — 2 janvier 2027 (extension de la Mode)
Commit complémentaire de l'interface : `8d1ffc4ff2b0b2a3a9d308409cc85d8924d4de9c4d5018153419386351c27045`.

### Modifications ajoutées
1. La définition de MODE précise désormais qu'il s'agit de l'ensemble des habits et vêtements pour femme, homme et enfant.
2. Termes intégrés à la recherche et à la présentation : robes, jupes, pantalons, jeans, shorts, chemises, t-shirts, polos, blouses, pulls, vestes, manteaux, costumes, ensembles, tenues de cérémonie, uniformes, lingerie et vêtements de nuit.
3. Chaussures intégrées : baskets, sneakers, sandales, talons, bottes et mocassins.
4. Accessoires intégrés : sacs, maroquinerie, ceintures, portefeuilles, chapeaux, casquettes, foulards, écharpes, lunettes et bijoux de mode.
5. Deux sous-univers visuels supplémentaires ont été ajoutés : « Cérémonie & travail » et « Lingerie & nuit », chacun avec une référence photo dédiée.
6. Les six cartes existantes gardent leurs photos distinctes : vêtements, chaussures, sacs/accessoires, mode enfant, sportswear et mode traditionnelle.
7. La beauté et les cosmétiques restent une rubrique indépendante ; la maison et la technologie ne deviennent pas des sous-catégories de MODE.

### Consignes images pour la suite
- Continuer à remplacer les images répétées par des photos éditoriales réelles, distinctes et adaptées à chaque catégorie.
- Vérifier les images dans le navigateur après publication : une URL différente ne garantit pas à elle seule que le fichier distant charge correctement.
- Ne jamais utiliser les visuels éditoriaux comme photos de produits en vente : les annonces doivent montrer les photos réelles fournies par les vendeurs.
- Préserver la version phare approuvée, son identité, sa disposition, ses couleurs et sa typographie.

### Contrôle de publication
- Le commit précédent `440150767d57314e49a545866519a14bf542238c13e9bad5d5283926ac2e80a9` a bien terminé son workflow GitHub Pages avec succès.
- Le commit d'extension Mode ci-dessus vient d'être écrit sur `main`. Son workflow de déploiement doit être contrôlé avant d'affirmer que cette dernière extension est visible publiquement.


### Audit global supplémentaire des visuels — 2 janvier 2027
- Après extension des cartes Mode, un contrôle de l'ensemble des références photographiques de `index.html` a révélé plusieurs réutilisations entre rubriques.
- Les visuels répétés ont été remplacés par de nouvelles photographies Unsplash distinctes : défilé de mode avec accessoires, duo éditorial en studio, mode africaine contemporaine et présentation de produits de soin.
- Les nouvelles photographies ont été choisies sur des pages Unsplash indiquant une utilisation gratuite sous licence Unsplash.
- Dernier commit de remplacement des photos : `40ea8a200780e68f2042f72e1783a209e8f989e95475b25d484e70e55e74ec8f`.
- Contrôle automatisé du code source après correction : **82 références photo Unsplash, 82 identifiants distincts, aucun identifiant répété** dans `index.html`.
- Ce contrôle confirme l'absence de doublons d'identifiants dans le HTML source ; il ne remplace pas le contrôle visuel du chargement réel des images sur Android, iPhone et ordinateur.


## Mise à jour — accueil et supermarché (2 janvier 2027)

### Accueil — photos restaurées
- À la demande du propriétaire, restauration des deux références photo précédemment utilisées sur l'accueil : la grande bannière d'accueil (photo Unsplash `photo-1490481651871-ab68de25d43d`) et la tuile Mode (photo Unsplash `photo-1525507119028-ed4c629a60a3`).
- La disposition et les textes de l'accueil n'ont pas été modifiés.
- Commit : `f7d43af35531933da0ec2117712472fb194f393d4162477f73c9626821343e43`.

### Supermarché — catalogue de base préparé
- Ajout d'une grille de **21 fiches de base** illustrées par des photographies distinctes : pommes de terre, patates douces, bananes douces, bananes plantain, tomates, oignons, carottes, choux, laitue/salade, concombres, piments, aubergines, gombos, manioc, igname, oranges, mangues, ananas, avocats, pastèques et huile de cuisine.
- L'huile est nommée de façon générique ; son type et sa marque pourront être précisés plus tard.
- Unités indicatives affichées : kg, pièce, litre, filet, régime ou tas selon le produit.
- Les prix ne sont pas inventés : chaque fiche indique « Prix à renseigner ».
- Les fiches de base ne sont pas des annonces vendeurs et ne peuvent pas être achetées comme si le stock était déjà confirmé. Le vendeur/approvisionnement, le lot, la quantité disponible et le prix devront être validés avant activation.
- Le filtre de recherche du supermarché tient compte des fiches de base tout en continuant à afficher séparément les annonces réelles publiées par les vendeurs.
- Le catalogue est responsive et les images de produits ont des références différentes ; contrôle du code source : 98 références Unsplash uniques, sans identifiant répété dans l'HTML actuel.
- Commits supermarché : `22d1bd2198dad40e60d0e4a1c0dc6f8388c6e78096725ee8032e95a98b1461d8`, `feb4f2265c4bf337611c409f0faf8f7d264ccd4d010a93853238bbb5baf0f972`, `36eed1ddfa0b3431b111517f099cab7195e78bbdaa64b2adb3538edad9813328`.

### À vérifier au prochain contrôle
1. Chargement effectif de chaque photo sur le site publié et sur mobile.
2. Recherche et filtres des fiches de base.
3. Renseignement des prix, vendeurs/fournisseurs, unités finales et quantités disponibles.
4. Activation commerciale uniquement après confirmation des lots et des prix.


### Filtres de rayons du supermarché
- Les filtres ont été séparés pour faciliter les courses : **Fruits**, **Légumes**, **Tubercules**, **Huiles**, en plus des rayons déjà présents.
- Commit : `30604271260b2d22f352868d7f9668b77b71003c6c8284138feaac66f5b71ef8`.
- Les cartes de base restent non achetables tant que le prix, le fournisseur et le stock n'ont pas été confirmés.


## Extension Supermarché — catalogue de base (2 janvier 2027)
- Catalogue de préparation étendu à 51 fiches de produits courants.
- Produits ajoutés : conserves (sardines, thon, tomate concentrée, maïs), riz, pâtes, sucre, farine, sel, lait en poudre, café, thé, boissons, légumineuses, arachides, bouillon, huiles, œufs et poulet.
- Les fiches sont des modèles d'administration : prix et stock restent à renseigner, aucun chiffre n'est inventé et les fiches ne sont pas présentées comme des annonces de vendeurs déjà publiées.
- Les unités indicatives sont proposées ; qualité/calibre/variété doivent être précisés par l'administrateur selon le lot (ex. mangues mûres/demi-mûres/vertes, calibre des pommes de terre).
- Le catalogue inclut les produits alimentaires de base et reste séparé des annonces réelles publiées par les boutiques.
- Commit catalogue : `227a5dbb649a379913e820728b96774cc0c53677bf6da34b3337a59aa0b0fc06`.
- Commit qualité et images : `e3d6020f394c8dd317aff5b15bce6635215e8fe7c79af7e403483b32b5e893ed`.
