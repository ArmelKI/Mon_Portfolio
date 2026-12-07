export const stations = [[45, 80], [95, 55], [86, 150], [142, 106], [229, 171], [314, 105], [358, 58], [420, 132], [368, 216], [260, 231]];

export function spanningSteps(points) {
  const edges = points.flatMap(([x, y], from) => points.slice(from + 1).map(([otherX, otherY], offset) => ({
    from, to: from + offset + 1, distance: Math.hypot(x - otherX, y - otherY),
  }))).sort((a, b) => a.distance - b.distance);
  const parent = points.map((_, index) => index);
  function root(index) {
    while (parent[index] !== index) {
      parent[index] = parent[parent[index]];
      index = parent[index];
    }
    return index;
  }
  const joins = [];
  for (const edge of edges) {
    const first = root(edge.from);
    const second = root(edge.to);
    if (first === second) continue;
    parent[second] = first;
    joins.push(edge);
    if (joins.length === points.length - 1) break;
  }
  return joins;
}
