import assert from 'node:assert/strict';
import test from 'node:test';
import { initialMilestones, readMilestones } from '../src/data/tns-scenario.js';

test('the browser board keeps a fictional milestone in the selected client file across a reload', () => {
  const milestone = {
    id: 'new-id',
    dossier: 'delta',
    status: 'active',
    date: '2027-01-15',
    title: { fr: 'Préparer un test', en: 'Prepare a test' },
  };
  const board = [...initialMilestones, milestone];
  assert.deepEqual(readMilestones(JSON.stringify(board)), board);
  assert.equal(readMilestones(null).find(item => item.id === milestone.id), undefined);
});

test('the browser board loads the fictional seed if a cached entry is invalid', () => {
  assert.deepEqual(readMilestones('not json'), initialMilestones);
  assert.deepEqual(readMilestones(JSON.stringify([{ ...initialMilestones[0], date: '2033-99-42' }])), initialMilestones);
  assert.deepEqual(readMilestones(JSON.stringify([{ ...initialMilestones[0], dossier: 'prototype' }])), initialMilestones);
});
