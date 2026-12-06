# Traversées — Armel KI

Un paysage interactif met en relation quatre étapes du parcours d’Armel. L’index des projets, les fiches partageables et le laboratoire sont accessibles par des liens directs. Les scènes 3D sont chargées à la demande dans un module séparé de l’application et le paysage possède une version illustrée statique.

## Développement

```bash
npm ci
npm run dev
npm run lint
npm test
npm run check:links
npm run build
npm run preview
```

- `src/world/` contient les scènes Three.js, leurs contrôles et la planification de trajets sans collision.
- `src/data/traversees.js` organise les chapitres, dossiers et routes du portfolio.
- `src/data/projects.js` définit les preuves, les liens publics et l’état déclaré des projets.
- `scripts/prerender.mjs` produit le HTML et les métadonnées propres à chaque route publique.
- La route `/maquettes/` est exploratoire et se teste avec Vite en développement.

Le portfolio est hébergé sur Vercel. Les démonstrations indépendantes et jeux de données fictifs sont publiés à part dans GitHub Pages.

- [Portfolio](https://armel-ki-portfolio.vercel.app/)
- [Démonstrations isolées](https://armelki.github.io/Mon_Portfolio/)

## Branche d’expérimentation Armel’s World

L’accueil et les salles utilisent Three.js avec des géométries exportées en GLB depuis Blender. Le déplacement à pied lance Rapier à la demande. Les commandes de caméra, les interactions et la lecture directe sont disponibles indépendamment de la branche de production du portfolio.

```bash
npm ci
npm run dev
npm test
npm run lint
npm run build
```

La scène de travail consacrée à Bobo-Dioulasso se trouve sous `/world/bobo/`. Les ressources redistribuables et leur provenance sont répertoriées dans `public/assets/world/CREDITS.md`. Pour reconstruire les GLB, utiliser Blender 4.5 en mode terminal. Le téléchargement des ressources originales est séparé du build du site.

```bash
python3 scripts/world/fetch_bobo.py ./sources-bobo public/assets/world/bobo
blender -b -t 2 -P scripts/world/build_bobo.py -- public/assets/world/bobo ./sources-bobo ./sources-blender
blender -b -t 2 -P scripts/world/build.py -- public/assets/world
```

Le script de téléchargement utilise Python avec Pillow et curl. L’export de Bobo fournit le bâtiment, le terrain, les UV, l’occlusion ambiante par sommet et un fichier Blender éditable. Le navigateur ajoute les végétaux, les matériaux et l’éclairage d’environnement. La scène est une interprétation de Dioulassoba.
