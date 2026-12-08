import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { getText } from '../src/data/projects.js';
import { academyComparisonUrl, caseStoryFor, caseStoryText, repairGuideUrl } from '../src/data/case-stories.js';
import { atlasStops, places } from '../src/data/journey-atlas.js';
import { profile } from '../src/data/profile.js';
import { labObjects } from '../src/data/atelier.js';
import { chapterHref, journeyChapters, journeyProfile, journeyTimeline } from '../src/data/chapters.js';
import { certifications } from '../src/data/certifications.js';
import { selectedCredentialIds } from '../src/data/portfolio.js';
import sqlProof from '../src/data/sql67-examples.json' with { type: 'json' };
import matchingProof from '../src/data/fasopport-sample.json' with { type: 'json' };
import { directNav, getPage, journal, orderedProjects, projectHref, projectName } from '../src/data/traversees.js';

const dist = new URL('../dist/', import.meta.url);
const html = await readFile(new URL('index.html', dist), 'utf8');
const manifest = JSON.parse(await readFile(new URL('.vite/manifest.json', dist), 'utf8'));
const root = '<div id="root"></div>';
const escapeHtml = (text) => String(text)
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const href = (url, label) => url ? `<a href="${escapeHtml(url)}">${escapeHtml(label)}</a>` : '';
const fr = (localized) => getText(localized, 'fr');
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

function preloadPage(path) {
  const entry = `src/pages/${getPage(path, '').kind}.jsx`;
  const files = new Set(initialFiles);
  includeImports(entry, files);
  return [...files]
    .filter(file => !initialFiles.has(file))
    .map(file => file.endsWith('.css')
      ? `<link rel="stylesheet" href="/${escapeHtml(file)}">`
      : `<link rel="modulepreload" crossorigin href="/${escapeHtml(file)}">`)
    .join('');
}

const pages = [];
function add(path, title, lead, content) {
  pages.push({ path, title, lead, content });
}

const nav = `<nav aria-label="Navigation principale">${directNav.map(item => href(item.href, item.label.fr)).join(' · ')}</nav>`;
const chapterList = journal.map((chapter) => `<article id="${chapter.id}"><h2>${escapeHtml(chapter.title)} · ${escapeHtml(chapter.chapter.fr)}</h2><p>${escapeHtml(chapter.story.fr)}</p>${href(chapter.proof.href, chapter.proof.label.fr)}</article>`).join('');
const storyIndex = `<nav id="recits" aria-label="Les chapitres"><ul>${journeyChapters.map(chapter => `<li>${href(chapterHref(chapter.id), chapter.title.fr)}</li>`).join('')}</ul></nav>`;
const stories = journeyChapters.map(chapter => `<article id="${chapter.id}"><h2>${escapeHtml(chapter.title.fr)}</h2><p>${escapeHtml(chapter.story.fr)}</p><p>${chapter.links.map(link => href(link.href, link.label.fr)).join(' · ')}</p></article>`).join('');
const milestones = journeyTimeline.map(step => `<li id="${step.id}"><h3>${escapeHtml(step.title.fr)}</h3>
  <p>${escapeHtml([step.period.fr, step.place].filter(Boolean).join(' · '))}</p><p>${escapeHtml(step.summary.fr)}</p>
  <details><summary>Lire cette étape</summary><p>${escapeHtml(step.detail.fr)}</p>${(step.links ?? []).map(link => href(link.href, link.label.fr)).join(' · ')}</details>
  ${href(chapterHref(step.chapter), journeyChapters.find(chapter => chapter.id === step.chapter).title.fr)}</li>`).join('');
const stops = atlasStops.map(stop => `<li id="escale-${stop.id}">${escapeHtml(places[stop.at].name)} · ${href('#' + stop.id, stop.title.fr)}</li>`).join('');
const credentialLinks = certifications.filter(item => selectedCredentialIds.includes(item.id))
  .map(item => `<li>${item.verifyUrl ? href(item.verifyUrl, item.title) : escapeHtml(item.title)} · ${href(item.pdf, 'PDF')}</li>`).join('');

const islandLinks = `<ul>${journal.map(chapter => `<li>${href('/parcours/#' + chapter.id, chapter.title + ' · ' + chapter.chapter.fr)}</li>`).join('')}</ul>`;
add('/', 'Armel KI', journeyProfile.short.fr, `
  <p>${href('/parcours/#voyage', 'Suivre mon parcours')} · ${href('/projets/axinafa-ai/', 'Découvrir AxiNafa')} · ${href('/projets/', 'Voir les projets')}</p>`);
add('/world/', 'Parcours', 'De Toussiana à l’ingénierie.', href('/parcours/#voyage', 'Suivre le parcours'));
add('/world/bobo/', 'Bobo-Dioulasso', journal[0].description.fr, href('/parcours/#lycee-scientifique', 'Lire l’étape de Bobo-Dioulasso'));
add('/contact/', 'Contact', 'Contacter Armel Stéphane Novak KI pour parler d’un projet.', `<p>${href('mailto:' + profile.email,'M’écrire')} · ${href(profile.socials.linkedin,'LinkedIn')} · ${href(profile.socials.github,'GitHub')}</p>`);
add('/terrain/', 'Carte', 'Carte des lieux qui m’ont formé.', islandLinks);

add('/projets/', 'Projets', 'Logiciels métier, services de proximité et systèmes d’aide à la décision.', orderedProjects.map(project => `
  <article id="${project.slug}"><h2>${href(projectHref(project.slug), projectName(project,'fr'))}</h2><p>${escapeHtml(fr(project.status))}</p>
  <p>${escapeHtml(fr(project.summary ?? project.description))}</p></article>`).join(''));

for (const project of orderedProjects) {
  const overview = fr(project.summary ?? project.description);
  const story = caseStoryFor(project.slug);
  const links = [
    href(project.demoUrl, fr(project.demoLabel) || 'Ouvrir la démo'),
    href(project.notebookUrl ?? project.repoUrl ?? project.url, 'Voir le code'),
    href(project.video?.src, 'Voir le parcours en vidéo'),
    href(project.sampleExport?.href, fr(project.sampleExport?.label)),
    project.slug === 'faso-pratique' ? href(repairGuideUrl, 'Ouvrir le guide à enregistrer') : '',
    project.slug === 'axiane-academy' ? href(academyComparisonUrl, 'Comparer deux formations publiques') : '',
    project.privateDemo ? href(`mailto:${profile.email}?subject=${encodeURIComponent('Démonstration — ' + projectName(project, 'fr'))}`, 'Demander une visite') : '',
  ].filter(Boolean);
  const body = [
    ['Le problème', project.problem],
    ['Ce que j’ai construit', project.built],
    ['Difficulté technique', project.challenge],
    ['Résultat démontrable', project.result],
    ['État du projet', project.limitations],
  ].filter(([, copy]) => copy).map(([title, copy]) => `<section><h2>${title}</h2><p>${escapeHtml(fr(copy))}</p></section>`).join('');
  add(projectHref(project.slug), projectName(project, 'fr'), overview, `
    <p>${escapeHtml(fr(project.status))}</p>
    ${links.length ? `<p>${links.join(' · ')}</p>` : ''}
    ${project.slug === 'fasopport' ? `<section id="rapprochement"><h2>Rapprochement sur un avis fictif</h2><p>Le moteur PHP donne ${matchingProof.maintenance.network.score} points au profil maintenance et ${matchingProof.training.network.score} au profil formation pour le même avis de maintenance.</p></section>` : ''}
    ${story ? `<section><h2 id="narrative-title">${escapeHtml(fr(story.title))}</h2>${caseStoryText(story, 'fr').map(line => `<p>${escapeHtml(line)}</p>`).join('')}</section>` : ''}
    <div id="captures">${[project.media, ...(project.gallery ?? [])].filter(Boolean).map(image => `<figure><img src="${escapeHtml(image.src)}" alt="${escapeHtml(fr(image.alt))}" width="${image.width}" height="${image.height}" loading="lazy" style="max-width:100%;height:auto;max-height:85vh;object-fit:contain"><figcaption>${escapeHtml(fr(image.caption ?? image.alt))}</figcaption></figure>`).join('')}</div>
    ${project.slug === 'sql67' ? `<section id="execution"><h2>Trois exécutions du compilateur</h2>${Object.values(sqlProof.examples).map(run => `<pre>${escapeHtml(run.query)}</pre><pre>${escapeHtml(run.output)}</pre>`).join('')}</section>` : ''}
    ${project.video ? `<section id="video"><h2>Parcours filmé</h2><p>${escapeHtml(fr(project.video.summary))}</p>${href(project.video.src, 'Ouvrir la vidéo')}</section>` : ''}
    ${body}<p id="architecture">${escapeHtml(project.stack.join(' · '))}</p>`);
}

add('/parcours/', 'Parcours', 'De l’internat de Toussiana en 2016 aux olympiades de Chiba, puis à l’ingénierie logicielle et à l’IA.',
  storyIndex + stories + `<section id="voyage"><h2>Les étapes sur la carte</h2><ol>${stops}</ol></section><section id="chronologie"><h2>La chronologie</h2><ol>${milestones}</ol></section>
  <article id="portrait"><h2>${escapeHtml(journeyProfile.motto.fr)}</h2><p>${escapeHtml(journeyProfile.long.fr)}</p></article>
  <section id="chapitres"><h2>Les lieux du parcours</h2>${chapterList}</section><section id="certifications"><h2>Certifications</h2><ul>${credentialLinks}</ul>${href('/bibliotheque/', 'Entrer dans la bibliothèque')}</section><section id="contact"><h2>Contact</h2>${href('mailto:' + profile.email, 'M’écrire')}</section>`);

add('/bibliotheque/', 'Ma bibliothèque', `${certifications.length} certifications avec attestations et liens de vérification.`,
  `<section id="certifications"><h2>Catalogue des certifications</h2><ul>${certifications.map(item => `<li id="attestation-${item.id}"><strong>${escapeHtml(item.title)}</strong> · ${escapeHtml(item.provider)} · ${href(item.pdf, 'Attestation PDF')} ${href(item.verifyUrl, 'Vérifier')}</li>`).join('')}</ul></section>`);

add('/laboratoire/', 'Armel’s Lab', 'Des expériences pour comprendre comment les systèmes se comportent.', `
  <h2>Coordination d’agents</h2><p>Une expérimentation de planification de trajets sans collision.</p>
  <h2 id="connexions">Relier les stations</h2><p>Une visualisation de l’algorithme de Kruskal appliqué à dix points fictifs.</p>
  <ul>${labObjects.map(item => `<li id="atelier-${item.slug}">${href(projectHref(item.slug), item.name + ' · ' + item.title.fr)}</li>`).join('')}</ul>
  <noscript>Active JavaScript pour manipuler les expériences interactives.</noscript>`);
add(notFoundPath, 'Un détour', 'Cette adresse ne mène à aucune page du portfolio.',
  `<p>${href('/', 'Revenir à l’accueil')} · ${href('/projets/', 'Voir les projets')}</p>`);

if (!html.includes(root)) throw new Error('Vite build is missing the root mount point.');
for (const { path, title, lead, content } of pages) {
  const absolute = site + path;
  const isMissing = path === notFoundPath;
  const output = new URL(isMissing ? './404.html' : `.${path}index.html`, dist);
  await mkdir(new URL('.', output), { recursive: true });
  const result = html
    .replace('</head>', () => `${preloadPage(path)}${path === '/' ? '<link rel="preload" as="image" fetchpriority="high" href="/assets/images/armel-portrait.webp">' : ''}</head>`)
    .replace(/<title>[^<]*<\/title>/u, () => `<title>${escapeHtml(title)} — Armel KI</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/u, () => `<meta name="description" content="${escapeHtml(lead)}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/u, () => isMissing
      ? '<meta name="robots" content="noindex" />'
      : `<link rel="canonical" href="${absolute}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/>/u, () => `<meta property="og:url" content="${absolute}" />`)
    .replace(/<meta (property="og:title"|name="twitter:title") content="[^"]*"\s*\/>/gu, (_match, tag) => `<meta ${tag} content="${escapeHtml(title)} — Armel KI" />`)
    .replace(/<meta (property="og:description"|name="twitter:description") content="[^"]*"\s*\/>/gu, (_match, tag) => `<meta ${tag} content="${escapeHtml(lead)}" />`)
    .replace(root, () => `<div id="root"><main id="contenu" style="max-width:1120px;margin:auto;padding:28px 20px;font-family:system-ui">${nav}<h1>${escapeHtml(title)}</h1><p>${escapeHtml(lead)}</p>${content}</main></div>`);
  await writeFile(output, result);
}
const indexedPages = pages.filter(({ path }) => path !== notFoundPath);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexedPages.map(({ path }) => `  <url><loc>${site + path}</loc></url>`).join('\n')}\n</urlset>\n`;
await writeFile(new URL('sitemap.xml', dist), sitemap);
