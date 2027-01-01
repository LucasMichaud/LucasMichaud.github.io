# Cubic Root
Ouvrir CubicRoot.html directement dans un navigateur avec WebGL.
Les GLB sont des modèles statiques. La visionneuse autonome anime les six objets Part1 à Part6 de la quiche et permet la rotation de chaque plat.
A1 Quiche, A2 riz et légumes au sésame, A3 salade et soja, A4 soupe verte, A5 croquettes et pommes de terre.
B1 Raviolis, B2 tempeh riz et légumes, B3 salade et tofu, B4 soupe rouge, B5 gnocchis et légumes.

## Next.js
Copier glb dans public/glb et DishViewer.tsx dans les composants.
Installer three, @types/three, @react-three/fiber et @react-three/drei compatibles avec la version de React. Importer DishViewer dans un composant client et utiliser <DishViewer id="B2" />.
Exemple d’intégration fourni sans compilation locale.

## Régénération
Avec Node.js 22 ou 24 depuis ce dossier, lancer node build.cjs après modification de models.js ou viewer.html. Aucun paquet requis. Les GLB et le HTML autonome sont régénérés.
