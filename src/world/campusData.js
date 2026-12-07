export const districtSites = [
  { id: 'bobo', at: [-20, -14], goal: [0, -4.4], focus: [0, 0],
    solids: [[0, -2.05, 9.5, 4.5, 3.2], [-3, 5.7, 1.5, 1.3, 1.8], [3.75, 4, 1.5, 1.3, 1.8], [5.35, 4.47, 1.5, 1.3, 1.8]] },
  { id: 'chiba', at: [19, -15], goal: [0, -4.5], focus: [0, 0],
    solids: [[.35, -1.45, 5.1, 4.1, 5.2], [-1.38, 5.72, .29, .29, 2.45], [1.38, 5.72, .29, .29, 2.45]] },
  { id: 'nancy', at: [-20, 15], goal: [0, -5.7], focus: [0, 0],
    solids: [[0, -2.65, 11, 3.25, 4], [-6.9, -.9, 2.25, 3.25, 4], [6.9, -.9, 2.25, 3.25, 4], [0, 3.15, 1.1, .9, 1.4]] },
  { id: 'schiltigheim', at: [19, 15], goal: [0, -6.1], focus: [0, 0],
    solids: [[-4.45, -2.36, 3.2, 3.3, 3.1], [-1, -2.7, 3, 3.8, 3.64], [2.12, -2.26, 2.6, 3.8, 3.1], [4.96, -2.82, 2.9, 3.5, 4], [1.3, 2.96, 5.4, 1.03, 1.4]] },
];

export const scenicPlates = { world: 'archipel', lab: 'laboratoire', showroom: 'showroom', contact: 'contact' };

export const podiums = ['axiane-cabinets', 'fasopport', 'ankata', 'faso-pratique', 'civilisation'];
export const boboMarkers = [
  { id: 'bobo', x: .9, z: 3.1, tint: '#ffc580' },
  { id: 'marche', x: 4.41, z: 6.46, tint: '#c0a3ff' },
];
export const boboBaobabs = [
  { x: -7.08, z: 1.48, height: 6.35, rotation: .41, trunk: 2.45 },
  { x: 7.13, z: 2.91, height: 4.65, rotation: 2.63, trunk: 1.72 },
];
export const workstations = [
  { id: 'agents', icon: 'agents', x: -5.7, target: '#agents', label: { fr: 'Simulation multi-agents', en: 'Multi-agent simulation' } },
  { id: 'algorithm', icon: 'code', x: -2.7, target: '#atelier-civilisation', label: { fr: 'Algorithmes', en: 'Algorithms' } },
  { id: 'matching', icon: 'search', x: 2.3, target: '#rapprochement', label: { fr: 'Rapprochement explicable', en: 'Explainable matching' } },
  { id: 'math', icon: 'math', x: 5.67, target: '#enigme', label: { fr: 'Énigme mathématique', en: 'Math puzzle' } },
  { id: 'prototype', icon: 'box', x: .97, target: '/projets/axinafa-ai/', label: { fr: 'Prototype logiciel', en: 'Software prototype' } },
];
