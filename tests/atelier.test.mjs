import test from 'node:test';
import assert from 'node:assert/strict';
import { boardShape, collectionOrder, initialBarriers, labObjects, projectFamilies, rateTender, scenarioTenders, shortestPath } from '../src/data/atelier.js';
import { explorations, notableProjects, projects } from '../src/data/projects.js';

test('each project appears once in the collection and in one filter', () => {
  const keys = [...projects, ...notableProjects, ...explorations].map(({ slug }) => slug).sort();
  assert.deepEqual([...collectionOrder].sort(), keys);
  assert.deepEqual(Object.values(projectFamilies).flat().sort(), keys);
  assert.ok(labObjects.every(({ slug }) => keys.includes(slug)));
});

test('the board finds a shortest route, avoids barriers and handles a sealed entrance', () => {
  const { start, finish, columns } = boardShape;
  const path = shortestPath(initialBarriers);
  assert.equal(path[0], start);
  assert.equal(path.at(-1), finish);
  assert.equal(path.length, 9);
  assert.ok(path.every((tile) => !initialBarriers.includes(tile)));
  assert.ok(path.slice(1).every((tile, index) => {
    const previous = path[index];
    return Math.abs(Math.floor(tile / columns) - Math.floor(previous / columns)) + Math.abs(tile % columns - previous % columns) === 1;
  }));
  assert.deepEqual(shortestPath([0, 7, 12]), []);
});

test('tender matches expose the activity and city independently', () => {
  const criteria = { sector: 'it', city: 'Bobo-Dioulasso' };
  assert.deepEqual(scenarioTenders.map((item) => rateTender(item, criteria)), [
    { sector: true, city: true },
    { sector: true, city: false },
    { sector: false, city: true },
  ]);
});
