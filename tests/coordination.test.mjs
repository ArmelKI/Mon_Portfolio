import assert from 'node:assert/strict';
import test from 'node:test';
import { coordinate, crossingAgents, field, obstructions, positionsAt } from '../src/world/coordination.js';

test('each agent arrives without occupying another agent’s cell or crossing its edge', () => {
  for (const order of [crossingAgents, [...crossingAgents].reverse()]) {
    const plan = coordinate(order, obstructions);
    assert.equal(plan.failed, null);
    assert.ok(plan.duration > 0);
    let previous = [];
    for (let time = 0; time <= plan.duration; time += 1) {
      const positions = positionsAt(plan, time);
      assert.equal(new Set(positions.map(({ cell }) => cell)).size, order.length);
      assert.ok(positions.every(({ cell }) => !obstructions.includes(cell)));
      if (previous.length) {
        for (const [index, agent] of positions.entries()) {
          const old = previous[index].cell;
          const distance = Math.abs(agent.cell % field.columns - old % field.columns) + Math.abs(Math.floor(agent.cell / field.columns) - Math.floor(old / field.columns));
          assert.ok(distance <= 1);
          if (agent.cell !== old) assert.equal(previous.some((other, otherIndex) => other.cell === agent.cell && positions[otherIndex].cell === old), false);
        }
      }
      previous = positions;
    }
    assert.deepEqual(previous.map(({ cell }) => cell), order.map(({ end }) => end));
  }
});

test('a sealed destination is reported without an invalid partial schedule', () => {
  assert.deepEqual(coordinate(crossingAgents, [20, 22, 14, 28]), { paths: [], duration: 0, failed: 'a' });
});
