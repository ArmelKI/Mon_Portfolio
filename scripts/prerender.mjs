import { readFile, writeFile } from 'node:fs/promises';
import { explorations, getText, notableProjects, projects } from '../src/data/projects.js';
import { profile, siteCopy } from '../src/data/profile.js';
import { collectionOrder, labObjects } from '../src/data/atelier.js';

const language = 'fr';
const copy = siteCopy[language];
const target = new URL('../dist/index.html', import.meta.url);
const root = '<div id="root"></div>';
const html = await readFile(target, 'utf8');

const escapeHtml = (value) => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;');
const localized = (value) => escapeHtml(getText(value, language));
const link = (url, label) => url ? `<a href="${escapeHtml(url)}">${escapeHtml(label)}</a>` : '';
const projectList = (items) => items.map((project) => {
  const actions = [
    link(project.demoUrl, getText(project.demoLabel, language) || copy.projects.demo),
    link(project.notebookUrl ?? project.repoUrl ?? project.url, project.notebookUrl ? copy.projects.notebook : copy.projects.code),
    link(project.video?.src, copy.projects.video),
  ].filter(Boolean);

  return `<article id="${escapeHtml(project.slug)}">
    <h3>${localized(project.title)}</h3>
    <p>${localized(project.status)}</p>
    <p>${localized(project.summary ?? project.description)}</p>
    ${actions.length ? `<p>${actions.join(' · ')}</p>` : ''}
  </article>`;
}).join('');

const allProjects = [...projects, ...notableProjects, ...explorations];
const collection = collectionOrder.map((slug) => allProjects.find((project) => project.slug === slug));

const snapshot = `<div id="root"><main id="main-content" style="max-width:1120px;margin:auto;padding:48px 20px;font-family:system-ui;color:#271d32">
  <header id="top">
    <p>Armel KI · Logiciel &amp; IA</p>
    <h1>L’atelier des décisions.</h1>
    <p>Je construis des outils pour décider et agir sur le terrain.</p>
    <p>${link('#atelier', 'Découvrir l’atelier')} · ${link('#projets', 'Voir les projets')} · ${link('#contact', copy.contact.email)}</p>
  </header>
  <section id="atelier">
    <h2>À toi de jouer.</h2>
    <ul>${labObjects.map((item) => `<li id="atelier-${item.slug}">${link('#' + item.slug, item.name + ' · ' + item.title.fr)}</li>`).join('')}</ul>
    <noscript>Active JavaScript pour manipuler les objets de l’atelier. Les fiches, liens et vidéos restent accessibles ci-dessous.</noscript>
  </section>
  <section id="projets">
    <h2>Les projets en détail.</h2>
    ${projectList(collection)}
  </section>
  <section id="parcours"><h2>De Bobo à Nancy.</h2><p>Travail communautaire au Burkina Faso, Olympiade internationale de mathématiques à Chiba, club de génie logiciel à Bobo-Dioulasso, cycle ingénieur à Télécom Nancy et alternance chez Sopra Steria Next.</p></section>
  <section id="expertise"><h2>${escapeHtml(copy.capabilities.title)}</h2><p>${escapeHtml(copy.capabilities.intro)}</p></section>
  <section id="certifications"><h2>${escapeHtml(copy.credentials.title)}</h2><p>${escapeHtml(copy.credentials.intro)}</p></section>
  <section id="a-propos"><h2>${escapeHtml(copy.about.title)}</h2><p>${escapeHtml(copy.about.body)}</p></section>
  <section id="contact"><h2>${escapeHtml(copy.contact.title)}</h2><p>${link(`mailto:${profile.email}`, copy.contact.email)} · ${link(profile.socials.github, 'GitHub')}</p></section>
</main></div>`;

if (!html.includes(root)) throw new Error('Vite build is missing the root mount point.');
await writeFile(target, html.replace(root, () => snapshot));
