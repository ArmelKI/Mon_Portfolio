import assert from 'node:assert/strict';
import test from 'node:test';
import { compareOrders, coordinate, coordinationScenarios, crossingAgents, field, movesAt, obstructions, positionsAt } from '../src/world/coordination.js';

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

test('the narrow passage distinguishes the six orders and schedules every arrival for CBA', () => {
  const { agents, blocked } = coordinationScenarios.junction;
  const priorities = compareOrders(agents, blocked);
  assert.deepEqual(priorities.map(({ order, plan }) => [order, plan.failed ?? plan.duration]),
    [['abc', 'b'], ['acb', 'c'], ['bac', 'c'], ['bca', 9], ['cab', 8], ['cba', 8]]);
  const best = priorities.at(-1).plan;
  for (let time = 0; time <= best.duration; time += 1) {
    const positions = positionsAt(best, time);
    assert.equal(new Set(positions.map(({ cell }) => cell)).size, 3);
    assert.ok(positions.every(({ cell }) => !blocked.includes(cell)));
  }
  assert.deepEqual(movesAt(best, best.duration), [
    { id: 'c', cell: 1, state: 'arrived' },
    { id: 'b', cell: 27, state: 'arrived' },
    { id: 'a', cell: 24, state: 'arrived' },
  ]);
});

test('step inspection reports an actual wait and changes the waiting agent with priority', () => {
  const priorities = compareOrders(crossingAgents, obstructions);
  const selected = order => priorities.find(option => option.order === order).plan;
  assert.deepEqual(movesAt(selected('abc'), 3).filter(move => move.state === 'wait').map(move => move.id), ['b']);
  assert.deepEqual(movesAt(selected('cba'), 3).filter(move => move.state === 'wait').map(move => move.id), ['a']);
  assert.ok(movesAt(selected('abc'), 0).every(move => move.state === 'start'));
});
