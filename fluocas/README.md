# Fluocas · Lucas Michaud

## Lancement
Depuis le dossier fluocas du dépôt, avec Node 24, lancer les commandes suivantes.

```sh
node offline.mjs
node --test qa/test.mjs
```

Ouvrir ensuite Fluocas.html dans un navigateur. Aucun paquet supplémentaire requis. Le générateur reconstruit les dix modèles GLB et la visionneuse CubicRoot.html. Pour les tests de navigation sur Windows avec Edge, lancer qa/check.ps1 après génération.

Pour un aperçu HTTP local, exécuter node prepare-models.cjs puis node preview.mjs et consulter http://127.0.0.1:3141. Les scripts npm run dev et npm run build demandent une installation préalable avec npm install. La compilation Next.js reste à vérifier.

## Contenu
Portfolio de six projets, téléchargement du CV historique, menus A et B de Cubic Root, visionneuse WebGL, guide en aperçu et suivi sportif Primality. Les vues sans WebGL utilisent les images du dossier public/posters. Les sources de modélisation se trouvent dans models.js et build.cjs. DishViewer.tsx est un exemple séparé pour React Three Fiber.

## Gestion des versions
La racine historique du dépôt reste intacte. Utiliser une branche par évolution et ouvrir une demande de fusion en brouillon. Attendre la validation explicite de Lucas avant toute fusion vers main. Ne pas publier le site ni modifier Pages ou le domaine sans demande distincte. Ne pas versionner les données des utilisateurs, les secrets ou les fichiers autonomes générés.

## Primality
Chaque tentative a son propre journal IndexedDB. Les quatre suites sont calculées au rang demandé. Les quantités sont saisies au millième, les répétitions à l’unité. Au-delà de la précision entière sûre, la progression est suspendue. La date de départ et le fuseau définissent les périodes. Une semaine dure sept jours calendaires. Un mois revient au jour de départ, ou au dernier jour disponible. Pas de report de surplus. Le délai de repos, exprimé en heures écoulées, suit chaque essai en mode par séance.

Les résultats et archives sont recalculés à partir des séances horodatées, au retour sur la page et pendant son utilisation. La comparaison porte sur les niveaux validés à paramètres identiques, hors date et nom. Une relance crée un journal indépendant. Pour changer de navigateur ou de fichier, exporter les données JSON puis les importer dans le nouveau contexte. La restauration remplace les données locales après vérification et confirmation. Pas de synchronisation distante.

Les tests de navigation utilisent des journaux de test distincts de la base réelle. Ils couvrent le démarrage rapide et la création d’un défi de tractions avec échec, archivage et ouverture du formulaire de relance.
