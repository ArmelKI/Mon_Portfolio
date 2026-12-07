# Armel’s World — Portfolio d’Armel KI

Quatre îlots relient les lieux du parcours d’Armel. Les repères et les bornes du showroom ouvrent les récits, les projets et leurs preuves. Le portfolio est bilingue. L’index, le laboratoire, le parcours depuis 2016 et la bibliothèque d’attestations ont chacun une adresse directe.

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

Le portfolio est hébergé sur Vercel. Les démonstrations isolées vivent sur GitHub Pages et sous `/demos/`. La visite d’AXIANE Care reprend les interactions de la branche stable sur un scénario fictif exécuté dans le navigateur.

- [Portfolio](https://armel-ki-portfolio.vercel.app/)
- [Démonstrations isolées](https://armelki.github.io/Mon_Portfolio/)

## Scènes et ressources

L’accueil et les salles s’ouvrent sur des décors illustrés avec des repères interactifs. L’option 3D charge Three.js et les scènes Blender exportées en GLB. Rapier assure les déplacements et les collisions. Le marché se visite à la première personne, avec un guide et deux objets à découvrir. Les images adaptées au mobile et le mouvement réduit sont gérés séparément.

La balade s’ouvre sous `/world/bobo/?vue=visite`. La provenance des ressources est répertoriée dans `public/assets/world/CREDITS.md`. Blender 4.5 permet de reconstruire les GLB. Le téléchargement des ressources originales est séparé du build du site.

```bash
python3 scripts/world/fetch_bobo.py ./sources-bobo public/assets/world/bobo
blender -b -t 2 -P scripts/world/build_bobo.py -- public/assets/world/bobo ./sources-bobo ./sources-blender
blender -b -t 2 -P scripts/world/build.py -- public/assets/world
```

Le script de téléchargement utilise Python avec Pillow et curl. L’export de Bobo fournit le bâtiment, le terrain, les UV, l’occlusion ambiante par sommet et un fichier Blender éditable. Le navigateur ajoute les végétaux, les matériaux et l’éclairage d’environnement. La scène est une interprétation de Dioulassoba.
