import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';
import { getText } from '../src/data/projects.js';
import { profile } from '../src/data/profile.js';
import { journeyProfile } from '../src/data/chapters.js';
import { certifications } from '../src/data/certifications.js';
import { getPage, orderedProjects, pageTitle, projectHref } from '../src/data/traversees.js';
import { localizeHref } from '../src/data/language-routes.js';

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

const copy = (fr, en) => ({ fr, en });
const pages = [
  ['/', journeyProfile.short],
  ['/contact/', copy('Contacter Armel Stéphane Novak KI pour parler d’un projet.', 'Contact Armel Stéphane Novak KI to discuss a project.')],
  ['/projets/', copy('Logiciels métier, services de proximité et systèmes d’aide à la décision.', 'Business software, local services and decision support systems.')],
  ...orderedProjects.map(project => [projectHref(project.slug), project.summary ?? project.description]),
  ['/parcours/', copy('De l’internat de Toussiana en 2016 aux olympiades de Chiba, puis à l’ingénierie logicielle et à l’IA.', 'From boarding school in Toussiana in 2016 to the Olympiad in Chiba, then software engineering and AI.')],
  ['/bibliotheque/', copy(`${certifications.length} certifications avec attestations et liens de vérification.`, `${certifications.length} credentials with certificates and verification links.`)],
  ['/laboratoire/', copy('Des expériences pour comprendre comment les systèmes se comportent.', 'Hands-on experiments in how algorithms and systems behave.')],
  ['/world/', copy('De Toussiana à l’ingénierie.', 'From Toussiana to engineering.')],
  ['/world/bobo/', copy('Les années du lycée scientifique et des classes préparatoires.', 'The years at the science lycée and in preparatory classes.')],
  ['/terrain/', copy('Carte des lieux qui m’ont formé.', 'A map of the places that shaped me.')],
  [notFoundPath, copy('Cette adresse ne mène à aucune page du portfolio.', 'This address does not lead to a page in the portfolio.')],
];
const languages = ['fr', 'en'];

function alternatives(path, renderLink) {
  return [...languages.map(language => renderLink(language, site + localizeHref(path, language))),
    renderLink('x-default', site + path)].join('');
}

if (!html.includes(root)) throw new Error('Vite build is missing the root mount point.');
const vite = await createServer({
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, watch: null },
});
try {
  const { renderPage } = await vite.ssrLoadModule('/scripts/render-page.jsx');
  for (const [basePath, description] of pages) {
    for (const language of languages) {
      const path = localizeHref(basePath, language);
      const current = getPage(path, '');
      const title = pageTitle(current, language);
      const lead = getText(description, language);
      const absolute = site + path;
      const isMissing = basePath === notFoundPath;
      const aliases = !isMissing && !current.redirect
        ? alternatives(basePath, (code, href) => `<link rel="alternate" hreflang="${code}" href="${href}" />`)
        : '';
      const cardAlt = language === 'fr' ? 'Portrait d’Armel KI et vue de Bobo-Dioulasso' : 'Portrait of Armel KI and a view of Bobo-Dioulasso';
      const markup = current.redirect
        ? `<div id="root"><main id="contenu" class="terrain-shell"><h1>${escapeHtml(title.split(' — ')[0])}</h1><p>${escapeHtml(lead)}</p><a class="cross-link" href="${escapeHtml(current.redirect)}">${language === 'fr' ? 'Suivre le parcours' : 'Follow the journey'}</a></main></div>`
        : `<div id="root" data-prerendered="${current.kind}">${renderPage(path, current, language)}</div>`;
      const output = new URL('.' + path + (isMissing ? '' : 'index.html'), dist);
      await mkdir(new URL('.', output), { recursive: true });
      const result = html
        .replace('<html lang="fr">', `<html lang="${language}">`)
        .replace('</head>', () => `${aliases}${preloadPage(current.kind)}</head>`)
        .replace(/<title>[^<]*<\/title>/u, () => `<title>${escapeHtml(title)}</title>`)
        .replace(/<meta name="description" content="[^"]*"\s*\/>/u, () => `<meta name="description" content="${escapeHtml(lead)}" />`)
        .replace(/<link rel="canonical" href="[^"]*"\s*\/>/u, () => isMissing || current.redirect
          ? '<meta name="robots" content="noindex" />'
          : `<link rel="canonical" href="${absolute}" />`)
        .replace(/<meta property="og:url" content="[^"]*"\s*\/>/u, () => `<meta property="og:url" content="${absolute}" />`)
        .replace(/<meta property="og:locale" content="[^"]*"\s*\/>/u, () => `<meta property="og:locale" content="${language === 'fr' ? 'fr_FR' : 'en_GB'}" />`)
        .replace(/<meta property="og:image:alt" content="[^"]*"\s*\/>/u, () => `<meta property="og:image:alt" content="${escapeHtml(cardAlt)}" />`)
        .replace(/<meta (property="og:title"|name="twitter:title") content="[^"]*"\s*\/>/gu, (_match, tag) => `<meta ${tag} content="${escapeHtml(title)}" />`)
        .replace(/<meta (property="og:description"|name="twitter:description") content="[^"]*"\s*\/>/gu, (_match, tag) => `<meta ${tag} content="${escapeHtml(lead)}" />`)
        .replace(root, () => markup);
      await writeFile(output, result);
    }
  }
} finally {
  await vite.close();
}

const indexedPages = pages.filter(([path]) => path !== notFoundPath && !getPage(path, '').redirect);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${indexedPages.flatMap(([path]) => languages.map(language => `  <url><loc>${site + localizeHref(path, language)}</loc>${alternatives(path, (code, href) => `<xhtml:link rel="alternate" hreflang="${code}" href="${href}" />`)}</url>`)).join('\n')}\n</urlset>\n`;
await writeFile(new URL('sitemap.xml', dist), sitemap);
