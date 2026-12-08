import test from 'node:test';
import assert from 'node:assert/strict';
import { descent, targetLoss } from '../src/world/gradient.js';
import { componentScore, connectionTrace, loopStations, spanningSteps, stations } from '../src/world/connections.js';
import { queenConflicts, queenTrace } from '../src/world/queens.js';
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

test('the trace counts a redundant pair and finds the last merger', () => {
  const trace = connectionTrace(loopStations);
  assert.deepEqual(trace[3].edge, { from: 0, to: 1, distance: 53 });
  assert.equal(trace[3].joined, false);
  assert.deepEqual(trace[3].groups, trace[2].groups);
  assert.equal(trace[3].links, 2);
  assert.equal(componentScore(trace[3].groups), 3);
  assert.equal(componentScore(trace[6].groups), 9);
  const last = trace.at(-1);
  assert.equal(last.groups.length, 1);
  assert.equal(loopStations[last.edge.from][0] * loopStations[last.edge.to][0], 41400);
});

test('the queens solver preserves chosen queens and distinguishes dead ends from conflicts', () => {
  const pinned = [1, null, null, null];
  const solution = queenTrace(pinned).at(-1);
  assert.deepEqual(solution.board, [1, 3, 0, 2]);
  assert.equal(solution.kind, 'solved');
  assert.deepEqual(pinned, [1, null, null, null]);
  const deadEnd = [0, null, null, null];
  const trace = queenTrace(deadEnd);
  assert.equal(trace.at(-1).kind, 'impossible');
  assert.deepEqual(trace.at(-1).board, deadEnd);
  assert.ok(trace.some(item => item.kind === 'retreat'));
  assert.ok(trace.every(item => item.board[0] === 0));
  assert.equal(queenTrace([0, 0, null, null]).at(-1).kind, 'conflict');
});

test('the six-queen search only places legal queens and returns a full board', () => {
  const frames = queenTrace(Array(6).fill(null));
  assert.ok(frames.every(({ board }) => queenConflicts(board).length === 0));
  assert.ok(frames.some(item => item.kind === 'reject'));
  assert.ok(frames.some(item => item.kind === 'retreat'));
  assert.equal(frames.at(-1).kind, 'solved');
  assert.equal(frames.at(-1).board.filter(column => column !== null).length, 6);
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
