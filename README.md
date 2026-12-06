# Armel KI — L’atelier des décisions

Le portfolio réunit trois expériences interactives, les études de cas, les réalisations complémentaires et le parcours d’Armel KI. Le catalogue s’ouvre sur six projets. Les autres sont accessibles par la recherche, les filtres et le bouton de la collection complète.

Les exercices de l’atelier emploient des données fictives. Les fiches renvoient, selon le projet, vers un site public, une démo isolée, une vidéo, un dépôt public ou une visite guidée sur demande.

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

Le site utilise React, Vite et des textes français et anglais. Le build produit aussi un HTML initial en français avec les liens des projets et les médias.

- `src/data/atelier.js` organise le catalogue et les scénarios interactifs.
- `src/data/projects.js` contient les fiches et les liens publics.
- `src/data/portfolio.js` et `src/data/certifications.js` documentent le parcours, les compétences et les certifications.

## Publication

Le portfolio s’exécute sur Vercel à partir de la branche `main`. Les pages indépendantes d’AXIANE Care et de Faso Pratique sont hébergées sur la branche `gh-pages`.

- [Portfolio](https://armel-ki-portfolio.vercel.app/)
- [Démonstrations](https://armelki.github.io/Mon_Portfolio/)
