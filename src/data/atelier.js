export const collectionOrder = [
  'axiane-cabinets', 'le-tiekson', 'axinafa-ai', 'faso-pratique', 'axiane-academy', 'fasopport',
  'civilisation', 'glow-soft', 'school-reporting', 'rentwise-africa', 'ankata', 'imex-horizon', 'tns-prospector',
  'quick-menu-africa', 'salon-shine', 'grill-go', 'vetements-bf', 'delices-de-mira', 'sweet-site-studio', 'sql67', 'pycompressor', 'advent-of-code',
];

export const projectFamilies = {
  products: ['axiane-cabinets', 'axiane-academy', 'ankata', 'imex-horizon', 'school-reporting', 'rentwise-africa', 'tns-prospector', 'quick-menu-africa'],
  local: ['le-tiekson', 'faso-pratique', 'glow-soft', 'salon-shine', 'grill-go', 'vetements-bf', 'delices-de-mira', 'sweet-site-studio'],
  data: ['axinafa-ai', 'fasopport'],
  tools: ['civilisation', 'sql67', 'pycompressor', 'advent-of-code'],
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

export function shortestPath(blocked, { rows, columns, start, finish } = boardShape) {
  const available = new Set(blocked);
  if (available.has(start) || available.has(finish)) return [];
  const previous = new Map([[start, null]]);
  const queue = [start];
  for (let cursor = 0; cursor < queue.length; cursor += 1) {
    const cell = queue[cursor];
    if (cell === finish) {
      const path = [];
      for (let step = cell; step !== null; step = previous.get(step)) path.push(step);
      return path.reverse();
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
      if (neighbor === null || available.has(neighbor) || previous.has(neighbor)) continue;
      previous.set(neighbor, cell);
      queue.push(neighbor);
    }
  }
  return [];
}
