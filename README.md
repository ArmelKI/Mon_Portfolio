# Portfolio d’Armel KI

Portfolio bilingue avec un parcours animé depuis 2016, un catalogue de projets, des démos, un laboratoire interactif et une bibliothèque d’attestations.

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

## Expériences et archives

Le parcours suit huit étapes sur une carte animée. La bibliothèque combine quatre rayons animés avec un catalogue filtrable. Le laboratoire propose la descente de gradient, le réseau de stations, la coordination d’agents et la lecture du score Fas’Opport. Les animations respectent les préférences de mouvement réduit.

Les anciennes adresses du World ouvrent les étapes correspondantes du parcours. Les scripts Three.js et Blender et leurs ressources documentent l’expérimentation précédente. La provenance des ressources 3D figure dans `public/assets/world/CREDITS.md`.
