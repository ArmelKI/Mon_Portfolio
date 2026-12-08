import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';
import { getText } from '../src/data/projects.js';
import { profile } from '../src/data/profile.js';
import { journeyProfile } from '../src/data/chapters.js';
import { certifications } from '../src/data/certifications.js';
import { getPage, orderedProjects, projectHref, projectName } from '../src/data/traversees.js';

const dist = new URL('../dist/', import.meta.url);
const html = await readFile(new URL('index.html', dist), 'utf8');
const manifest = JSON.parse(await readFile(new URL('.vite/manifest.json', dist), 'utf8'));
const root = '<div id="root"></div>';
const escapeHtml = (text) => String(text)
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const site = profile.siteUrl.replace(/\/$/, '');
const notFoundPath = '/404.html';

function includeImports(entry, files) {
  const { file, css = [], imports = [] } = manifest[entry];
  if (files.has(file)) return;
  files.add(file);
  css.forEach(stylesheet => files.add(stylesheet));
  imports.forEach(dependency => includeImports(dependency, files));
}

const initialFiles = new Set();
includeImports('index.html', initialFiles);

function preloadPage(kind) {
  const files = new Set(initialFiles);
  includeImports(`src/pages/${kind}.jsx`, files);
  return [...files]
    .filter(file => !initialFiles.has(file))
    .map(file => file.endsWith('.css')
      ? `<link rel="stylesheet" href="/${escapeHtml(file)}">`
      : `<link rel="modulepreload" crossorigin href="/${escapeHtml(file)}">`)
    .join('');
}

const pages = [
  ['/', 'Armel KI', journeyProfile.short.fr],
  ['/contact/', 'Contact', 'Contacter Armel Stéphane Novak KI pour parler d’un projet.'],
  ['/projets/', 'Projets', 'Logiciels métier, services de proximité et systèmes d’aide à la décision.'],
  ...orderedProjects.map(project => [projectHref(project.slug), projectName(project, 'fr'), getText(project.summary ?? project.description, 'fr')]),
  ['/parcours/', 'Parcours', 'De l’internat de Toussiana en 2016 aux olympiades de Chiba, puis à l’ingénierie logicielle et à l’IA.'],
  ['/bibliotheque/', 'Ma bibliothèque', `${certifications.length} certifications avec attestations et liens de vérification.`],
  ['/laboratoire/', 'Armel’s Lab', 'Des expériences pour comprendre comment les systèmes se comportent.'],
  ['/world/', 'Parcours', 'De Toussiana à l’ingénierie.'],
  ['/world/bobo/', 'Bobo-Dioulasso', 'Les années du lycée scientifique et des classes préparatoires.'],
  ['/terrain/', 'Carte', 'Carte des lieux qui m’ont formé.'],
  [notFoundPath, 'Un détour', 'Cette adresse ne mène à aucune page du portfolio.'],
];

if (!html.includes(root)) throw new Error('Vite build is missing the root mount point.');
const vite = await createServer({
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, watch: null },
});
try {
  const { renderPage } = await vite.ssrLoadModule('/scripts/render-page.jsx');
  for (const [path, title, lead] of pages) {
    const current = getPage(path, '');
    const markup = current.redirect
      ? `<div id="root"><main id="contenu" class="terrain-shell"><h1>${escapeHtml(title)}</h1><p>${escapeHtml(lead)}</p><a class="cross-link" href="${escapeHtml(current.redirect)}">Suivre le parcours</a></main></div>`
      : `<div id="root" data-prerendered="${current.kind}">${renderPage(path, current)}</div>`;
    const absolute = site + path;
    const isMissing = path === notFoundPath;
    const output = new URL(isMissing ? './404.html' : `.${path}index.html`, dist);
    await mkdir(new URL('.', output), { recursive: true });
    const result = html
      .replace('</head>', () => `${preloadPage(current.kind)}</head>`)
      .replace(/<title>[^<]*<\/title>/u, () => `<title>${escapeHtml(title)} — Armel KI</title>`)
      .replace(/<meta name="description" content="[^"]*"\s*\/>/u, () => `<meta name="description" content="${escapeHtml(lead)}" />`)
      .replace(/<link rel="canonical" href="[^"]*"\s*\/>/u, () => isMissing
        ? '<meta name="robots" content="noindex" />'
        : `<link rel="canonical" href="${absolute}" />`)
      .replace(/<meta property="og:url" content="[^"]*"\s*\/>/u, () => `<meta property="og:url" content="${absolute}" />`)
      .replace(/<meta (property="og:title"|name="twitter:title") content="[^"]*"\s*\/>/gu, (_match, tag) => `<meta ${tag} content="${escapeHtml(title)} — Armel KI" />`)
      .replace(/<meta (property="og:description"|name="twitter:description") content="[^"]*"\s*\/>/gu, (_match, tag) => `<meta ${tag} content="${escapeHtml(lead)}" />`)
      .replace(root, () => markup);
    await writeFile(output, result);
  }
} finally {
  await vite.close();
}

const indexedPages = pages.filter(([path]) => path !== notFoundPath);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexedPages.map(([path]) => `  <url><loc>${site + path}</loc></url>`).join('\n')}\n</urlset>\n`;
await writeFile(new URL('sitemap.xml', dist), sitemap);
