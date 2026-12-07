const captions = (fr, en) => ({ fr, en });
export const compositions = {
  'axinafa-ai': { layout: 'phones', media: 'gallery', labels: [captions('Saisir une vente', 'Record a sale'), captions('Comprendre le score', 'Understand the score')] },
  ankata: { layout: 'boarding', labels: [captions('Comparer les départs', 'Compare departures'), captions('Choisir une place', 'Choose a seat')] },
  'axiane-cabinets': { layout: 'care', labels: [captions('Consultation', 'Consultation'), captions('Laboratoire', 'Lab'), captions('Pharmacie', 'Pharmacy')] },
  'axiane-academy': { layout: 'classroom', labels: [captions('Catalogue', 'Catalogue'), captions('Programme de formation', 'Course programme')] },
  fasopport: { layout: 'signal' },
  'imex-horizon': { layout: 'cargo' },
  civilisation: { layout: 'game' },
  'faso-pratique': { layout: 'guide', media: 'gallery', labels: [captions('Guide vérifiable', 'Source-backed guide'), captions('Copie hors connexion', 'Offline copy')] },
  'le-tiekson': { layout: 'menu' },
};

export const hasProjectStage = project => Object.hasOwn(compositions, project.slug);

export const openingProjects = ['ankata', 'tns-prospector', 'axinafa-ai', 'axiane-cabinets'];
