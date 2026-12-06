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
