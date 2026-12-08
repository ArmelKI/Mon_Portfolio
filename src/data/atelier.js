export const collectionOrder = [
  'axiane-cabinets', 'le-tiekson', 'axinafa-ai', 'faso-pratique', 'axiane-academy', 'fasopport',
  'civilisation', 'glow-soft', 'tieris-fashion', 'school-reporting', 'rentwise-africa', 'ankata', 'mototigui', 'tondtenga', 'imex-horizon', 'tns-prospector',
  'quick-menu-africa', 'salon-shine', 'grill-go', 'vetements-bf', 'delices-de-mira', 'sweet-site-studio', 'sql67', 'walipark', 'pycompressor', 'advent-of-code', 'netflix-catalogue',
];

export const projectFamilies = {
  products: ['axiane-cabinets', 'axiane-academy', 'ankata', 'mototigui', 'tondtenga', 'imex-horizon', 'school-reporting', 'rentwise-africa', 'tns-prospector', 'quick-menu-africa'],
  local: ['le-tiekson', 'faso-pratique', 'glow-soft', 'tieris-fashion', 'salon-shine', 'grill-go', 'vetements-bf', 'delices-de-mira', 'sweet-site-studio'],
  data: ['axinafa-ai', 'fasopport', 'netflix-catalogue'],
  tools: ['civilisation', 'sql67', 'walipark', 'pycompressor', 'advent-of-code'],
};

export const labObjects = [
  { id: 'ledger', slug: 'axinafa-ai', name: 'AxiNafa', title: { fr: 'Lire l’activité d’un commerce', en: 'Read a shop’s activity' }, object: { fr: 'Carnet de ventes', en: 'Sales ledger' } },
  { id: 'notice', slug: 'fasopport', name: 'Fas’Opport', title: { fr: 'Trouver un marché pertinent', en: 'Find a relevant tender' }, object: { fr: 'Avis de marché', en: 'Tender notice' } },
  { id: 'board', slug: 'civilisation', name: 'Les Incivilisés', title: { fr: 'Tracer le chemin le plus court', en: 'Find the shortest path' }, object: { fr: 'Plateau de jeu', en: 'Game board' } },
];

export const scenarioTenders = [
  { id: 'maintenance', label: { fr: 'Maintenance d’un parc informatique', en: 'IT equipment maintenance' }, city: 'Bobo-Dioulasso', sector: 'it' },
  { id: 'network', label: { fr: 'Installation d’un réseau local', en: 'Local network installation' }, city: 'Ouagadougou', sector: 'it' },
  { id: 'training', label: { fr: 'Ateliers d’initiation numérique', en: 'Digital literacy workshops' }, city: 'Bobo-Dioulasso', sector: 'training' },
];

export function rateTender(tender, criteria) {
  return { sector: tender.sector === criteria.sector, city: tender.city === criteria.city };
}

export const boardShape = { rows: 4, columns: 6, start: 6, finish: 17 };
export const initialBarriers = [2, 8, 10, 14, 16];

export function tracePath(blocked, { rows, columns, start, finish } = boardShape, algorithm = 'bfs') {
  const walls = new Set(blocked);
  const visited = [];
  if (walls.has(start) || walls.has(finish)) return { path: [], visited };
  const estimate = (cell) => Math.abs(Math.floor(cell / columns) - Math.floor(finish / columns)) + Math.abs(cell % columns - finish % columns);
  const distance = new Map([[start, 0]]);
  const visitedCells = new Set();
  const previous = new Map([[start, null]]);
  const frontier = [start];
  const prioritise = algorithm === 'astar';
  for (let cursor = 0; cursor < frontier.length; cursor += 1) {
    if (prioritise) {
      let first = cursor;
      for (let candidate = cursor + 1; candidate < frontier.length; candidate += 1) {
        const cell = frontier[candidate];
        const leading = frontier[first];
        const remaining = estimate(cell);
        const leadingRemaining = estimate(leading);
        const cost = distance.get(cell) + remaining;
        const leadingCost = distance.get(leading) + leadingRemaining;
        if (cost < leadingCost || (cost === leadingCost && remaining < leadingRemaining)) first = candidate;
      }
      [frontier[cursor], frontier[first]] = [frontier[first], frontier[cursor]];
    }

    const cell = frontier[cursor];
    if (visitedCells.has(cell)) continue;
    visited.push(cell);
    visitedCells.add(cell);
    if (cell === finish) {
      const path = [];
      for (let step = cell; step !== null; step = previous.get(step)) path.push(step);
      return { path: path.reverse(), visited };
    }
    const row = Math.floor(cell / columns);
    const column = cell % columns;
    const adjacent = [
      row > 0 ? cell - columns : null,
      column < columns - 1 ? cell + 1 : null,
      row < rows - 1 ? cell + columns : null,
      column > 0 ? cell - 1 : null,
    ];
    for (const neighbor of adjacent) {
      if (neighbor === null || walls.has(neighbor) || visitedCells.has(neighbor)) continue;
      const nextCost = distance.get(cell) + 1;
      if (nextCost >= (distance.get(neighbor) ?? Infinity)) continue;
      previous.set(neighbor, cell);
      distance.set(neighbor, nextCost);
      frontier.push(neighbor);
    }
  }
  return { path: [], visited };
}

export function shortestPath(blocked, shape) {
  return tracePath(blocked, shape).path;
}
