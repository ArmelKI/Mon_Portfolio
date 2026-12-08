import test from 'node:test';
import assert from 'node:assert/strict';
import { orderedProjects } from '../src/data/traversees.js';
import { matchesProjectQuery, projectQuery } from '../src/data/project-search.js';
import { collectionProof } from '../src/data/project-proofs.js';

const project = slug => orderedProjects.find(entry => entry.slug === slug);

test('project search matches terms across translations and technical details', () => {
  for (const query of ['FLUTTER, réservation', 'réservation Flutter', 'RESERVATION flutter']) {
    assert.deepEqual(orderedProjects.filter(entry => matchesProjectQuery(entry, projectQuery(query)))
      .map(entry => entry.slug), ['ankata']);
  }
  assert.equal(matchesProjectQuery(project('ankata'), projectQuery('flutter inexistante')), false);
  assert.equal(matchesProjectQuery(project('ankata'), projectQuery('coach flutter')), true);
});

test('project collection links straight to verified hands-on or recorded proof', () => {
  assert.equal(collectionProof(project('tns-prospector')).href, '/projets/tns-prospector/#jalon');
  assert.equal(collectionProof(project('civilisation')).href, project('civilisation').demoUrl);
  assert.equal(collectionProof(project('quick-menu-africa')).href, '/projets/quick-menu-africa/#video');
});
