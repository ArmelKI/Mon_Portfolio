import { imoDelegationPhoto, imoRecord, schoolAdmission } from './journey-evidence.js';

// GeoNames city centres, with venues from OpenStreetMap ways 374815914 and 230416428.
// The lines show the order of the stories.
export const places = {
  toussiana: { name: 'Toussiana', lat: 10.83333, lon: -4.61667, region: 'bf', dx: -10, dy: 17 },
  bobo: { name: 'Bobo-Dioulasso', lat: 11.18064, lon: -4.29489, region: 'bf', dx: 7, dy: -9 },
  hounde: { name: 'Houndé', lat: 11.5, lon: -3.51667, region: 'bf', dx: 7, dy: -9 },
  ouaga: { name: 'Ouagadougou', lat: 12.36566, lon: -1.53388, region: 'bf', dx: -8, dy: -9 },
  chiba: { name: 'Chiba', lat: 35.64704, lon: 140.03423, region: 'jp', dx: -8, dy: 17 },
  nancy: { name: 'Villers-lès-Nancy', lat: 48.66882, lon: 6.15542, region: 'fr', dx: -8, dy: -9 },
  schiltigheim: { name: 'Schiltigheim', lat: 48.60749, lon: 7.74931, region: 'fr', dx: 8, dy: 17 },
};

export const views = {
  bf: { west: -6.2, east: .4, south: 9.35, north: 13.95, countries: ['BFA'] },
  jp: { west: 129, east: 147, south: 30, north: 44, countries: ['JPN'] },
  fr: { west: 2.8, east: 10.1, south: 45.7, north: 51.1, countries: ['FRA'] },
  world: { west: -23, east: 157, south: -21, north: 71, countries: ['BFA', 'FRA', 'JPN'] },
};

export const atlasStops = [
  { id: 'toussiana', at: 'toussiana', title: { fr: 'Mes années d’internat', en: 'My boarding-school years' }, photo: 'toussiana',
    summary: { fr: 'En 2016, j’entre au collège à Toussiana. L’internat, le scoutisme et mes premiers mandats de délégué me font découvrir la vie en groupe.',
      en: 'I start secondary school in Toussiana in 2016. Boarding school, scouting and my first years as a class representative teach me how to live and work with others.' } },
  { id: 'hounde-prevention', at: 'hounde', title: { fr: 'Auprès des familles', en: 'Working with families' },
    summary: { fr: 'Dès 2019, je participe à des campagnes saisonnières de prévention du paludisme. À Houndé, je vais à la rencontre des familles pour leur expliquer la campagne et répondre à leurs questions.',
      en: 'I start taking part in seasonal malaria prevention campaigns in 2019. In Houndé, I meet families to explain the campaign and answer their questions.' } },
  { id: 'lycee-scientifique', at: 'bobo', title: { fr: 'Au lycée scientifique', en: 'At the science high school' }, photo: 'bobo',
    summary: { fr: 'Je partage mes années de lycée entre les maths, le bureau des élèves et les cages de l’équipe de foot. En terminale, les compétitions scientifiques prennent une place de plus en plus grande.',
      en: 'In high school, I divide my time between maths, the student association and playing goalkeeper. By my final year, science competitions have become a bigger part of my life.' } },
  { id: 'imo-2023', at: 'chiba', title: { fr: 'Le Burkina Faso à l’IMO', en: 'Burkina Faso at the IMO' }, photo: 'chiba' },
  { id: 'cpge-mp', at: 'bobo', period: { fr: '2023–2025', en: '2023–2025' }, title: { fr: 'De retour à Bobo', en: 'Back in Bobo' },
    summary: {
      fr: 'En prépa, entre deux cours de maths, j’essaie d’entraîner mes premiers GAN. En juin 2025, je participe à l’organisation du forum 10 000 Codeurs pour faire découvrir les métiers du numérique.',
      en: 'In preparatory classes, between mathematics lessons, I try training my first GANs. In June 2025, I help organise the 10,000 Coders forum to introduce young people to careers in tech.',
    } },
  { id: 'telecom-nancy', at: 'nancy', title: { fr: 'Construire en équipe', en: 'Building with a team' }, project: 'civilisation',
    summary: { fr: 'À Télécom Nancy, je travaille sur un jeu de stratégie en C avec mon équipe. Je m’occupe notamment du comportement des barbares et de leurs déplacements sur le plateau.',
      en: 'At Télécom Nancy, my team builds a strategy game in C. My work includes the behaviour of the barbarians and how they move around the board.' } },
  { id: 'wp-ai', at: 'ouaga', title: { fr: 'Le machine learning sur le terrain', en: 'Machine learning in the field' },
    summary: { fr: 'À Ouagadougou, mon stage chez WP AI Consulting me confronte à des données géologiques. Je les explore, les prépare, puis analyse les résultats des modèles de prédiction.',
      en: 'During my internship at WP AI Consulting in Ouagadougou, I explore and prepare geological data, then analyse the results of predictive models.' } },
  { id: 'sopra-smart-ops', at: 'schiltigheim', title: { fr: 'Apprendre l’IA en entreprise', en: 'Learning applied AI at work' },
    summary: { fr: 'En alternance chez Sopra Steria Next, je poursuis ma formation au sein de l’équipe AI & Smart Ops. La coordination entre agents est l’un des sujets que j’approfondis.',
      en: 'I continue my engineering studies as an apprentice on the AI & Smart Ops team at Sopra Steria Next. Coordination between agents is one of the topics I am exploring.' } },
];

export const photos = {
  toussiana: {
    width: 1000, height: 748, preserveFrame: true,
    title: { fr: 'Un taxi-brousse à Toussiana, 2011', en: 'A bush taxi in Toussiana, 2011' },
    author: 'Le Cacheux Bruno', license: '4.0',
    source: 'https://commons.wikimedia.org/wiki/File:P1130001_Taxi_brousse_%C3%A0_Toussiana.jpg',
  },
  'lycee-scientifique': {
    label: { fr: '2020 · L’entrée au lycée scientifique', en: '2020 · Admission to the science high school' },
    detail: {
      fr: 'Le classement de la DGEC pour l’entrée au lycée scientifique régional des Hauts-Bassins indique mon nom, la note de 17,00 et le 25e rang.',
      en: 'The DGEC admission ranking for the Hauts-Bassins regional science high school lists my name, the score of 17.00 and 25th place.',
    },
    links: [schoolAdmission],
  },
  bobo: { width: 1080, height: 810, name: 'Mosquée de Dioulasso-bâ, 2022', author: 'EKokou', license: '4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Mosqu%C3%A9e_de_Dioulasso-b%C3%A2.jpg' },
  chiba: { width: 800, height: 450, name: 'Makuhari Messe, Chiba, 2011', author: '三人日', license: '3.0',
    source: 'https://commons.wikimedia.org/wiki/File:MakuhariMesse20110828.jpg' },
};

export const fieldNotes = {
  toussiana: {
    label: { fr: '2016 · L’entrée au collège', en: '2016 · Starting secondary school' },
    detail: {
      fr: 'Au Collège moderne privé de Toussiana, l’internat rythme mes semaines. Je deviens délégué de promotion et je découvre le scoutisme et le secourisme.',
      en: 'Boarding school sets the rhythm of my weeks at Collège moderne privé de Toussiana. I become a class representative and take up scouting and first aid.',
    },
    links: [
      { href: 'https://www.educationcatholiquebf.org/index.php/component/k2/item/126-college-moderne-prive-de-toussiana',
        label: { fr: 'Fiche du collège', en: 'School directory entry' } },
    ],
  },
  'imo-2023': {
    label: { fr: '8–9 juillet 2023 · Les épreuves', en: '8–9 July 2023 · The contest' },
    detail: {
      fr: 'À Makuhari Messe, je participe aux deux journées d’épreuves avec la délégation du Burkina Faso.',
      en: 'At Makuhari Messe, I compete over two days as part of the Burkina Faso delegation.',
    },
    links: [imoRecord, imoDelegationPhoto],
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
  'telecom-nancy': {
    label: { fr: '2025 · Un nouveau campus', en: '2025 · A new campus' },
    detail: {
      fr: 'L’école se trouve sur le campus des Aiguillettes, à Villers-lès-Nancy. Sa galerie donne à voir les salles, le parvis et les associations étudiantes.',
      en: 'The school is on the Aiguillettes campus in Villers-lès-Nancy. Its gallery shows the classrooms, the forecourt and the student societies.',
    },
    links: [
      { href: 'https://telecomnancy.univ-lorraine.fr/lecole/mediatheque/galerie-photos/',
        label: { fr: 'Voir le campus et la rentrée 2025', en: 'See the campus and the 2025 intake' } },
    ],
  },
  'sopra-smart-ops': {
    label: { fr: 'À essayer au Lab', en: 'Try it in the Lab' },
    detail: {
      fr: 'Donnez la même ressource à trois agents et changez leur règle de coordination. Cette simulation pédagogique utilise son propre scénario fictif.',
      en: 'Give three agents a shared resource and change how they coordinate. This teaching simulation uses its own fictional scenario.',
    },
    links: [
      { href: '/laboratoire/#agents', label: { fr: 'Faire coopérer les agents', en: 'Coordinate the agents' } },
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
