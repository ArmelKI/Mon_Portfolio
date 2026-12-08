export const stations = [[45, 80], [95, 55], [86, 150], [142, 106], [229, 171], [314, 105], [358, 58], [420, 132], [368, 216], [260, 231]];
export const loopStations = [[85, 95], [138, 95], [112, 130], [300, 138], [360, 158], [395, 103]];

export function connectionTrace(points) {
  const edges = points.flatMap(([x, y], from) => points.slice(from + 1).map(([otherX, otherY], offset) => ({
    from, to: from + offset + 1, squared: (x - otherX) ** 2 + (y - otherY) ** 2,
  }))).sort((a, b) => a.squared - b.squared || a.from - b.from || a.to - b.to);
  const parent = points.map((_, index) => index);
  function root(index) {
    while (parent[index] !== index) {
      parent[index] = parent[parent[index]];
      index = parent[index];
    }
    return index;
  }
  function snapshot() {
    const groups = new Map();
    points.forEach((_, index) => {
      const owner = root(index);
      const group = groups.get(owner) ?? [];
      group.push(index);
      groups.set(owner, group);
    });
    return [...groups.values()];
  }

  let length = 0;
  let links = 0;
  const frames = [{ edge: null, joined: false, groups: snapshot(), length, links }];
  for (const { squared, ...edge } of edges) {
    const first = root(edge.from);
    const second = root(edge.to);
    const joined = first !== second;
    const distance = Math.sqrt(squared);
    if (joined) {
      parent[second] = first;
      links += 1;
      length += distance;
    }
    frames.push({ edge: { ...edge, distance }, joined, groups: snapshot(), length, links });
    if (links === points.length - 1) break;
  }
  return frames;
}

export const spanningSteps = points => connectionTrace(points).filter(frame => frame.joined).map(frame => frame.edge);

export const componentScore = groups => groups.map(group => group.length).sort((a, b) => b - a)
  .slice(0, 3).reduce((total, size) => total * size, 1);
