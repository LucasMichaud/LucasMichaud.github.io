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
Portfolio de six projets, téléchargement du CV historique, menus A et B de Cubic Root, visionneuse WebGL, guide en aperçu et démo temporaire de Primality. Les vues sans WebGL utilisent les images du dossier public/posters. Les sources de modélisation se trouvent dans models.js et build.cjs. DishViewer.tsx est un exemple séparé pour React Three Fiber.

## Gestion des versions
La racine historique du dépôt reste intacte. Utiliser une branche par évolution et ouvrir une demande de fusion en brouillon. Attendre la validation explicite de Lucas avant toute fusion vers main. Ne pas publier le site ni modifier Pages ou le domaine sans demande distincte. Ne pas versionner les données des utilisateurs, les secrets ou les fichiers autonomes générés.
