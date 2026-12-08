import { academyComparisonUrl, repairGuideUrl } from './case-stories.js';
import { projectHref } from './traversees.js';

const word = (fr, en) => ({ fr, en });
const link = (href, label) => ({ href, label });

export const localExperiences = {
  mototigui: link('/projets/mototigui/#dossier-vente', word('Rejouer le dossier de vente', 'Replay the sales record')),
  'advent-of-code': link('/projets/advent-of-code/#circuits', word('Observer une boucle', 'Inspect a cycle')),
  'delices-de-mira': link('/projets/delices-de-mira/#moderation', word('Suivre la publication d’un avis', 'Follow a review through publication')),
  'salon-shine': link('/projets/salon-shine/#creneaux', word('Comparer les créneaux', 'Compare booking times')),
  'glow-soft': link('/projets/glow-soft/#panier', word('Essayer le panier bilingue', 'Try the bilingual basket')),
  'axinafa-ai': link('/projets/axinafa-ai/#operation', word('Analyser une opération sur le site', 'Analyse an operation on this site')),
  'axiane-academy': link(academyComparisonUrl, word('Comparer deux formations publiques', 'Compare two public courses')),
  'school-reporting': link('/projets/school-reporting/#consolidation', word('Comparer les deux états du rapport', 'Compare the two report states')),
  'imex-horizon': link('/projets/imex-horizon/#panier-mixte', word('Essayer le panier et préparer un devis', 'Try the basket and prepare a quote request')),
  'rentwise-africa': link('/projets/rentwise-africa/#lecture-mensuelle', word('Comparer le résultat et la trésorerie', 'Compare profit and cash flow')),
  tondtenga: link('/projets/tondtenga/#reprise', word('Rejouer la reprise hors ligne', 'Replay offline recovery')),
  walipark: link('/projets/walipark/#enclos', word('Vérifier la capacité de l’enclos', 'Check the enclosure capacity')),
  pycompressor: link('/projets/pycompressor/#comparateur', word('Comparer les JPEG avant et après', 'Compare the before and after JPEGs')),
  'le-tiekson': link('/projets/le-tiekson/#assiette', word('Composer une assiette d’exemple', 'Build a sample plate')),
  'tns-prospector': link('/projets/tns-prospector/#jalon', word('Déplacer un jalon sur le site', 'Move a milestone on this site')),
  fasopport: link('/projets/fasopport/#rapprochement', word('Comparer des profils et des avis fictifs', 'Compare fictional profiles and tenders')),
  'faso-pratique': link(repairGuideUrl, word('Ouvrir un guide à enregistrer hors ligne', 'Open a guide you can save offline')),
  civilisation: link('/laboratoire/#atelier-civilisation', word('Comparer deux recherches de chemin', 'Compare two pathfinding searches')),
  sql67: link('/projets/sql67/#execution', word('Comparer les exécutions enregistrées', 'Compare the recorded runs')),
  'netflix-catalogue': link('/projets/netflix-catalogue/#comptage-pays', word('Comparer les deux comptages', 'Compare the two counting rules')),
};

export function hostedDemo(project) {
  return project.demoUrl && link(project.demoUrl, project.demoLabel ?? word('Ouvrir la démo', 'Open the demo'));
}

export function publicWalkthrough(project) {
  return project.video && link(`${projectHref(project.slug)}#video`, word('Voir le parcours en vidéo', 'Watch the walkthrough'));
}

export function collectionProof(project) {
  if (project.slug === 'civilisation') return hostedDemo(project);
  return localExperiences[project.slug] ?? hostedDemo(project) ?? publicWalkthrough(project);
}
