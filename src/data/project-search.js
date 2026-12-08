import { getText } from './projects.js';
import { projectName } from './traversees.js';

const normalize = value => value.toLocaleLowerCase().normalize('NFD')
  .replace(/\p{Diacritic}/gu, '').replace(/[^a-z0-9+#]+/g, ' ').trim();

export function projectQuery(value) {
  return normalize(value).split(' ').filter(Boolean);
}

export function matchesProjectQuery(project, terms) {
  if (!terms.length) return true;
  const words = ['fr', 'en'].flatMap(language => [
    projectName(project, language),
    getText(project.title, language),
    getText(project.summary ?? project.description, language),
    getText(project.status, language),
  ]);
  const index = normalize([...words, project.slug, ...project.stack].filter(Boolean).join(' '));
  return terms.every(term => term.length === 1 ? ` ${index} `.includes(` ${term} `) : index.includes(term));
}
