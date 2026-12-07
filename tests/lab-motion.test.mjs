import test from 'node:test';
import assert from 'node:assert/strict';
import { descent, targetLoss } from '../src/world/gradient.js';
import { spanningSteps, stations } from '../src/world/connections.js';
import { certifications } from '../src/data/certifications.js';
import { credentialShelves, matchesCredentialShelf } from '../src/data/credential-shelves.js';
import { getPage } from '../src/data/traversees.js';

test('the learning-rate challenge distinguishes convergence from divergence', () => {
  assert.deepEqual(descent(.5, 1), [3, 0]);
  assert.ok(descent(.08).at(-1) ** 2 > targetLoss);
  const diverging = descent(1.15);
  assert.ok(diverging.at(-1) ** 2 > diverging[0] ** 2);
});

test('the connection animation picks shortest joins without closing cycles', () => {
  assert.deepEqual(spanningSteps([[0, 0], [1, 0], [3, 0]]).map(({ from, to }) => [from, to]), [[0, 1], [1, 2]]);
  const linkSteps = spanningSteps(stations);
  assert.equal(linkSteps.length, stations.length - 1);
  assert.deepEqual(new Set(linkSteps.flatMap(({ from, to }) => [from, to])), new Set(stations.keys()));
});

test('all credentials are represented on exactly one shelf', () => {
  for (const credential of certifications)
    assert.equal(credentialShelves.filter(shelf => matchesCredentialShelf(credential, shelf.id)).length, 1, credential.title);
});

test('legacy world links open the equivalent chapter of the animated atlas', () => {
  assert.equal(getPage('/world/', '#chiba').redirect, '/parcours/#escale-imo-2023');
  assert.equal(getPage('/world/bobo/', '').redirect, '/parcours/#escale-lycee-scientifique');
  assert.equal(getPage('/terrain/', '').redirect, '/parcours/#voyage');
});
