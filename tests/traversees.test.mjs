import test from 'node:test';
import assert from 'node:assert/strict';
import { collected, editorial, getPage, journal, projectHref } from '../src/data/traversees.js';
import { frenchPath, languageForPath, localizeHref } from '../src/data/language-routes.js';

test('each public project belongs to a primary group and gets a direct route', () => {
  assert.deepEqual(Object.values(editorial).flatMap(group => group.slugs).sort(), collected.map(project => project.slug).sort());
  for (const project of collected) {
    assert.equal(getPage(projectHref(project.slug), '').project, project);
    assert.equal(getPage('/', '#' + project.slug).redirect, projectHref(project.slug));
  }
});

test('historic navigation and journal sources preserve their destinations', () => {
  assert.deepEqual(getPage('/', '#contact'), { kind: 'journey', redirect: '/parcours/#contact' });
  assert.equal(getPage('/', '#atelier-civilisation').redirect, '/laboratoire/#atelier-civilisation');
  assert.equal(getPage('/projets/absent/', '').kind, 'missing');
  assert.ok(journal.every(chapter => chapter.proof.href.startsWith('/') || chapter.proof.href.startsWith('https://')));
});

test('English sections and all case studies use the same content with dedicated URLs', () => {
  const sections = ['/', '/projets/', '/parcours/', '/bibliotheque/', '/laboratoire/', '/contact/'];
  for (const french of [...sections, ...collected.map(project => projectHref(project.slug))]) {
    const english = localizeHref(french, 'en');
    assert.equal(languageForPath(english), 'en');
    assert.equal(frenchPath(english), french);
    assert.deepEqual(getPage(english, ''), getPage(french, ''));
  }
  assert.equal(getPage('/en/projects/a-missing-project/', '').kind, 'missing');
  assert.equal(getPage('/en/projets/ankata/', '').kind, 'missing');
  assert.equal(getPage('/en/world/', '#chiba').redirect, '/en/journey/#escale-imo-2023');
  assert.equal(getPage('/en/', '#ankata').redirect, '/en/projects/ankata/');
});

test('language links retain fragments and filters and keep original evidence URLs', () => {
  assert.equal(localizeHref('/bibliotheque/?attestation=2#attestation-2', 'en'), '/en/library/?attestation=2#attestation-2');
  assert.equal(localizeHref('/projets/?demo=1#dossiers', 'en'), '/en/projects/?demo=1#dossiers');
  for (const href of ['#video', '/assets/preuves/example.xlsx', '/demos/axiane-care-soins/', 'https://example.com/projets/', '//example.com', '/en/projects/ankata/']) {
    assert.equal(localizeHref(href, 'en'), href);
  }
});
