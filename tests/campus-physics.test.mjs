import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWalkPhysics } from '../src/world/walkPhysics.js';

test('walking reaches the wall, stops at that wall, and can continue alongside it', async () => {
  const box = (x, y, z, width, height, depth) => ({ type: 'box', x, y, z, width, height, depth });
  const scene = await makeWalkPhysics([box(0, -.2, 0, 20, .4, 20), box(0, 1, 0, 2, 2, 1)], [0, .86, 2.5]);
  try {
    const shoulder = { x: 0, y: 1.36, z: 2.5 };
    assert.ok(Math.abs(scene.sightDistance(shoulder, { x: 0, y: 0, z: -1 }, 4) - 1.86) < .02);
    assert.equal(scene.sightDistance(shoulder, { x: 0, y: 0, z: 1 }, 4), 4);
    let motion;
    for (let i = 0; i < 80; i++) motion = scene.move({ x: 0, y: -.02, z: -.075 }, .016);
    assert.ok(motion.grounded);
    assert.ok(motion.position.z >= .8 && motion.position.z < 1.13);
    for (let i = 0; i < 35; i++) motion = scene.move({ x: .073, y: -.02, z: 0 }, .016);
    assert.ok(motion.position.x > 2.4);
    for (let i = 0; i < 30; i++) motion = scene.move({ x: 0, y: -.02, z: -.075 }, .016);
    assert.ok(motion.position.z < -1);
  } finally { scene.dispose(); }
});
