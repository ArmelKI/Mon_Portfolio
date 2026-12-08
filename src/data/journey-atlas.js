// Populated-place coordinates from GeoNames. The lines show the order of the stories.
export const places = {
  toussiana: { name: 'Toussiana', lat: 10.83333, lon: -4.61667, region: 'bf', dx: -10, dy: 17 },
  bobo: { name: 'Bobo-Dioulasso', lat: 11.18064, lon: -4.29489, region: 'bf', dx: 7, dy: -9 },
  hounde: { name: 'Houndé', lat: 11.5, lon: -3.51667, region: 'bf', dx: 7, dy: -9 },
  ouaga: { name: 'Ouagadougou', lat: 12.36566, lon: -1.53388, region: 'bf', dx: -8, dy: -9 },
  chiba: { name: 'Chiba', lat: 35.6, lon: 140.11667, region: 'jp', dx: -8, dy: 17 },
  nancy: { name: 'Nancy', lat: 48.68439, lon: 6.18496, region: 'fr', dx: -8, dy: -9 },
  schiltigheim: { name: 'Schiltigheim', lat: 48.60749, lon: 7.74931, region: 'fr', dx: 8, dy: 17 },
};

export const views = {
  bf: { west: -6.2, east: .4, south: 9.35, north: 13.95, countries: ['BFA'] },
  jp: { west: 129, east: 147, south: 30, north: 44, countries: ['JPN'] },
  fr: { west: 2.8, east: 10.1, south: 45.7, north: 51.1, countries: ['FRA'] },
  world: { west: -23, east: 157, south: -21, north: 71, countries: ['BFA', 'FRA', 'JPN'] },
};

export const atlasStops = [
  { id: 'toussiana', at: 'toussiana', title: { fr: 'Mes années d’internat', en: 'My boarding-school years' } },
  { id: 'hounde-prevention', at: 'hounde', title: { fr: 'Auprès des familles', en: 'Working with families' } },
  { id: 'lycee-scientifique', at: 'bobo', title: { fr: 'Au lycée scientifique', en: 'At the science high school' }, photo: 'bobo' },
  { id: 'imo-2023', at: 'chiba', title: { fr: 'Le Burkina Faso à l’IMO', en: 'Burkina Faso at the IMO' }, photo: 'chiba' },
  { id: 'cpge-mp', at: 'bobo', period: { fr: '2023–2025', en: '2023–2025' }, title: { fr: 'De retour à Bobo', en: 'Back in Bobo' },
    summary: {
      fr: 'En prépa, entre deux cours de maths, j’essaie d’entraîner mes premiers GAN. En juin 2025, je participe à l’organisation du forum 10 000 Codeurs pour faire découvrir les métiers du numérique.',
      en: 'In preparatory classes, between mathematics lessons, I try training my first GANs. In June 2025, I help organise the 10,000 Coders forum to introduce young people to careers in tech.',
    } },
  { id: 'telecom-nancy', at: 'nancy', title: { fr: 'Devenir ingénieur', en: 'Becoming an engineer' } },
  { id: 'wp-ai', at: 'ouaga', title: { fr: 'Le machine learning sur le terrain', en: 'Machine learning in the field' } },
  { id: 'sopra-smart-ops', at: 'schiltigheim', title: { fr: 'L’IA en entreprise', en: 'AI in the workplace' } },
];

export const photos = {
  bobo: { width: 1080, height: 810, name: 'Mosquée de Dioulasso-bâ, 2022', author: 'EKokou', license: '4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Mosqu%C3%A9e_de_Dioulasso-b%C3%A2.jpg' },
  chiba: { width: 800, height: 450, name: 'Makuhari Messe, Chiba, 2011', author: '三人日', license: '3.0',
    source: 'https://commons.wikimedia.org/wiki/File:MakuhariMesse20110828.jpg' },
};

export const fieldNotes = {
  'imo-2023': {
    label: { fr: '8–9 juillet 2023 · Les épreuves', en: '8–9 July 2023 · The contest' },
    detail: {
      fr: 'À Makuhari Messe, je participe aux deux journées d’épreuves avec la délégation du Burkina Faso.',
      en: 'At Makuhari Messe, I compete over two days as part of the Burkina Faso delegation.',
    },
    links: [
      { href: 'https://www.imo-official.org/results/contestant/33531/', label: { fr: 'Ma fiche officielle à l’IMO', en: 'My official IMO record' } },
      { href: 'https://cmathburkina.org/nouvelles.html', label: { fr: 'Photo de la délégation · CMath', en: 'Delegation photo · CMath' } },
    ],
  },
  'cpge-mp': {
    label: { fr: '28 juin 2025 · Forum 10 000 Codeurs', en: '28 June 2025 · 10,000 Coders forum' },
    detail: {
      fr: 'Le programme du forum à Bobo-Dioulasso commence par une découverte des métiers du numérique.',
      en: 'The programme in Bobo-Dioulasso opens with an introduction to careers in tech.',
    },
    links: [
      { href: 'https://10000codeurs.com/evenements/bobo-dioulasso', label: { fr: 'Programme du forum', en: 'Forum programme' } },
    ],
  },
};

export const mapWidth = 720;
export const mapHeight = 475;

export function projection({ west, east, south, north }) {
  const longitudeFactor = Math.cos((south + north) * Math.PI / 360);
  const yScale = Math.min(mapHeight / (north - south), mapWidth / ((east - west) * longitudeFactor));
  const xScale = yScale * longitudeFactor;
  return {
    xScale, yScale,
    x: mapWidth / 2 - (west + east) / 2 * xScale,
    y: mapHeight / 2 + (south + north) / 2 * yScale,
  };
}

export function mapPoint({ lat, lon }, frame) {
  return [frame.x + lon * frame.xScale, frame.y - lat * frame.yScale];
}
