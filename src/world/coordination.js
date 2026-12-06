export const field = { columns: 7, rows: 7 };
export const crossingAgents = [
  { id: 'a', start: 21, end: 27 },
  { id: 'b', start: 3, end: 45 },
  { id: 'c', start: 35, end: 6 },
];

export const obstructions = [8, 12, 16, 18, 30, 32, 36, 40];

function adjacent(cell, { columns, rows }) {
  const x = cell % columns;
  const y = Math.floor(cell / columns);
  return [
    x > 0 && cell - 1,
    x + 1 < columns && cell + 1,
    y > 0 && cell - columns,
    y + 1 < rows && cell + columns,
    cell,
  ].filter(item => item !== false);
}

function at(path, time) {
  return path[Math.min(time, path.length - 1)];
}

function search(agent, accepted, walls, shape, horizon) {
  const queue = [{ cell: agent.start, time: 0, parent: null }];
  const marked = new Set([agent.start]);
  if (walls.has(agent.start) || walls.has(agent.end)) return null;
  for (let cursor = 0; cursor < queue.length; cursor += 1) {
    const node = queue[cursor];
    const canStay = node.cell === agent.end && accepted.every(path => {
      if (path.at(-1) === agent.end) return false;
      return !path.slice(node.time).includes(agent.end);
    });
    if (canStay) {
      const result = [];
      for (let parent = node; parent; parent = parent.parent) result.push(parent.cell);
      return result.reverse();
    }
    const nextTime = node.time + 1;
    if (nextTime > horizon) continue;
    for (const cell of adjacent(node.cell, shape)) {
      const mark = nextTime * shape.columns * shape.rows + cell;
      if (walls.has(cell) || marked.has(mark)) continue;
      const occupied = accepted.some(path => at(path, nextTime) === cell
        || (at(path, node.time) === cell && at(path, nextTime) === node.cell));
      if (occupied) continue;
      marked.add(mark);
      queue.push({ cell, time: nextTime, parent: node });
    }
  }
  return null;
}

export function coordinate(agents, blocked, shape = field) {
  const paths = [];
  const horizon = shape.columns * shape.rows + 15;
  for (const agent of agents) {
    const plan = search(agent, paths.map(item => item.cells), new Set(blocked), shape, horizon);
    if (!plan) return { paths: [], duration: 0, failed: agent.id };
    paths.push({ ...agent, cells: plan });
  }
  return { paths, duration: Math.max(0, ...paths.map(route => route.cells.length - 1)), failed: null };
}

export function positionsAt(plan, time) {
  return plan.paths.map(path => ({ id: path.id, cell: at(path.cells, time) }));
}
