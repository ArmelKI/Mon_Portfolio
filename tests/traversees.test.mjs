import test from 'node:test';
import assert from 'node:assert/strict';
import { collected, editorial, getPage, journal, projectHref } from '../src/data/traversees.js';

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
