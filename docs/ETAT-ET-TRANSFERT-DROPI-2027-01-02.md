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
