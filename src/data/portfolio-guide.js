import { atlasStops, fieldNotes, places } from './journey-atlas.js';
import { caseContinuations } from './case-continuations.js';
import { caseStoryFor } from './case-stories.js';
import { journeyProfile, journeyTimeline } from './chapters.js';
import { certifications } from './certifications.js';
import { formatCredentialDate } from './credential-date.js';
import { credentialSkills } from './credential-catalogue.js';
import { credentialPractice } from './credential-shelves.js';
import { journey } from './portfolio.js';
import { getText } from './projects.js';
import { hostedDemo, localExperiences, publicWalkthrough } from './project-proofs.js';
import { projectEvidence } from './project-evidence.js';
import { orderedProjects, projectHref, projectName } from './traversees.js';

const word = (fr, en) => ({ fr, en });
const link = (href, label) => ({ href, label });
const projectsById = Object.fromEntries(orderedProjects.map(project => [project.slug, project]));
const stopsById = Object.fromEntries(atlasStops.map(stop => [stop.id, stop]));
const credentialProviders = [...new Set(certifications.map(item => item.provider))];
const projectAliases = {
  'axiane-cabinets': ['care', 'axiane cabinets', 'axianecare'],
  'le-tiekson': ['tiekson', 'attiekedrome', 'carte du restaurant', 'attieke au poisson', 'restaurant menu', 'attieke with fish'],
  'axinafa-ai': ['axi nafa', 'axinafa ai'],
  'faso-pratique': ['axiane pratique', 'axianepratique'],
  'axiane-academy': ['academy', 'axianeacademy'],
  fasopport: ['fasopport', 'faso opport', 'fas opport'],
  civilisation: ['civilisation', 'incivilises', 'the uncivilized', 'le jeu de strategie', 'strategy game'],
  'glow-soft': ['glow soft', 'glowsoft', 'panier bilingue', 'bilingual basket', 'bilingual cart', 'radiance face oil'],
  'tieris-fashion': ['tieris', 'na koni', 'pagne', 'pagnes', 'faso danfani', 'textile catalogue', 'fabric catalogue'],
  'school-reporting': ['school reporting', 'rapports de rentree', 'rapport de rentree', 'consolidation provinciale', 'provincial school reports'],
  'rentwise-africa': ['rentwise', 'rapport rentwise', 'tresorerie locative', 'rental cash flow'],
  tondtenga: ['tondtenga', 'file hors ligne', 'signalement citoyen', 'offline queue', 'civic reporting'],
  walipark: ['walipark', 'walypark', 'wali park', 'enclos', 'enclosure', 'admissions du parc', 'park admissions', 'conception objet', 'object oriented design'],
  ankata: ['autocar', 'car au burkina', 'reservation de bus', 'reservation d autocar', 'coach booking', 'bus booking', 'coach seat'],
  mototigui: ['moto tigui', 'caisse de vehicule', 'acompte moto', 'devis moto', 'motorcycle deposit', 'vehicle sales workflow'],
  'imex-horizon': ['imex', 'im ex', 'import export', 'panier mixte', 'mixed basket'],
  'tns-prospector': ['tns', 'prospector', 'kanban', 'prospection tns', 'tns prospector'],
  'quick-menu-africa': ['quick menu', 'quickmenu', 'ticket de caisse', 'caisse de restaurant', 'point of sale'],
  'salon-shine': ['salon shine', 'creneau de coiffure', 'tressage', 'box braids', 'salon booking'],
  'grill-go': ['grillgo'],
  'vetements-bf': ['vetements bf'],
  'delices-de-mira': ['mira', 'delices de mira', 'moderation des avis', 'publication d un avis', 'review moderation', 'approve a review'],
  'sweet-site-studio': ['sweet site'],
  sql67: ['sql 67', 'compilateur sql', 'sql compiler'],
  'netflix-catalogue': ['netflix', 'coproduction', 'coproductions', 'comptage pays', 'country rankings'],
  pycompressor: ['py compressor', 'compression de fichiers', 'compression jpeg', 'file compression', 'jpeg compression'],
  'advent-of-code': ['aoc', 'kruskal', 'relier les stations', 'boucle a eviter', 'union find', 'advent of code'],
};

const milestones = {
  toussiana: ['toussiana', 'internat', 'boarding school', 'be pc', 'bepc', '2016'],
  'hounde-prevention': ['hounde', 'paludisme', 'malaria', 'benevolat', 'volunteering'],
  'hounde-telecel': ['telecel'],
  'lycee-scientifique': ['bobo dioulasso', 'lycee scientifique', 'baccalaureat', 'lycee', 'high school'],
  'imo-2023': ['chiba', 'japon', 'japan', 'olympiade', 'olympiades', 'olympiad', 'imo', 'delegation burkinabe', 'burkina faso delegation'],
  cpge: ['cpge', 'prepa', 'mpsi', 'preparatory classes'],
  'cpge-mp': ['classe mp', 'preparatory mp'],
  'club-genie-logiciel': ['club de genie logiciel', 'software engineering club', '10000 codeurs'],
  'telecom-nancy': ['nancy', 'telecom nancy', 'ecole d ingenieur', 'engineering school', 'fise', 'fisa'],
  'telecom-nancy-services': ['telecom nancy services'],
  'axiane-kia': ['axiane agency'],
  'wp-ai': ['wp ai', 'ouagadougou', 'minieres', 'mining', 'geologiques'],
  'sopra-smart-ops': ['sopra', 'sopra steria', 'sopra steria next', 'schiltigheim', 'alternance', 'apprenticeship', 'smart ops'],
};

const labs = [
  { id: 'gradient', label: word('Ajuster le taux de descente de gradient', 'Change the gradient descent learning rate'), aliases: ['gradient', 'minimum', 'learning rate'] },
  { id: 'reseau', label: word('Entraîner un réseau de neurones', 'Train a neural network'), aliases: ['reseau de neurones', 'neurones', 'neural network', 'xor'] },
  { id: 'agents', label: word('Coordonner trois agents', 'Coordinate three agents'), aliases: ['agents', 'orchestration', 'multi agents', 'multi agent', 'coordination', 'ordre de priorite', 'priority order'],
    detail: word('Change les priorités, déplace une arrivée ou ajoute un obstacle. Le curseur permet de voir quel agent attend à chaque pas.', 'Change priorities, move a destination or add a wall. Use the slider to see which agent waits at each step.') },
  { id: 'quorum', label: word('Couper un nœud du réseau', 'Take a node offline'), aliases: ['quorum', 'distribue', 'distribues', 'distributed', 'noeud', 'node', 'panne de serveur'] },
  { id: 'connexions', label: word('Relier les stations', 'Connect the stations'), aliases: ['stations', 'kruskal', 'arbre couvrant', 'spanning tree'],
    detail: word('Examine les paires, repère celles qui ne fusionnent aucun groupe, puis déplace une station pour changer l’ordre.', 'Check the pairs, spot those that merge no groups, then move a station to change the order.') },
  { id: 'atelier-civilisation', label: word('Comparer BFS et A*', 'Compare BFS and A*'), aliases: ['bfs', 'a star', 'pathfinding', 'labyrinthe', 'maze', 'recherche de chemin'] },
  { id: 'execution', label: word('Explorer les sorties du compilateur', 'Explore compiler output'), aliases: ['compilation', 'compilateur', 'compiler'] },
  { id: 'dames', label: word('Placer les dames sur l’échiquier', 'Place the queens on the chessboard'), aliases: ['dames', 'dame', 'echiquier', 'queens', 'chessboard', 'backtracking', 'retour en arriere'] },
  { id: 'enigme', label: word('Résoudre une intégrale', 'Solve an integral'), aliases: ['enigme', 'puzzle', 'integrale', 'integral'] },
  { id: 'passage-etroit', href: '/laboratoire/?scenario=passage#agents',
    label: word('Ouvrir le passage étroit', 'Open the narrow passage'), aliases: ['passage etroit', 'narrow passage'],
    detail: word('A occupe le centre une fois arrivé. Dans cette grille, trois des six ordres laissent passer tout le monde.', 'A holds the centre after arriving. On this grid, three of the six orders let every agent through.') },
];

export const guideTopics = [
  { id: 'demos', title: word('Essayer un projet', 'Try a project'), detail: word('Choisir un trajet, déplacer un jalon ou analyser une vente.', 'Choose a trip, move a milestone, or analyse a sale.') },
  { id: 'journey', title: word('Suivre son parcours', 'Follow his journey'), detail: word('De l’internat de Toussiana aux olympiades de Chiba.', 'From boarding school in Toussiana to the Olympiad in Chiba.') },
  { id: 'lab', title: word('Manipuler un système', 'Experiment with a system'), detail: word('Coordonner des agents, entraîner un réseau ou couper un nœud.', 'Coordinate agents, train a network, or take a node offline.') },
  { id: 'library', title: word('Ouvrir les attestations', 'Browse the certificates'), detail: word('Consulter les PDF et les liens de vérification.', 'Open the PDFs and verification links.') },
  { id: 'honours', title: word('Voir les distinctions', 'See honours'), detail: word('Retrouver les olympiades de Chiba et le premier prix MJRA.', 'Find the Chiba Olympiad and the MJRA first prize.') },
];

function normalize(value) {
  return value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replaceAll('œ', 'oe').replaceAll('a*', 'a star').replace(/[^a-z0-9]+/g, ' ').trim();
}

const englishWords = new Set(['who', 'what', 'how', 'which', 'where', 'does', 'did', 'his', 'you', 'your', 'the', 'tell', 'can', 'about']);
const frenchWords = new Set(['qui', 'quoi', 'comment', 'quel', 'quelle', 'est', 'es', 'tu', 'peux', 'peut', 'les', 'sur', 'son', 'ses', 'parle', 'montre']);

export function guideReplyLanguage(question, pageLanguage) {
  const words = new Set(normalize(question).split(' '));
  const en = [...words].filter(word => englishWords.has(word)).length;
  const fr = [...words].filter(word => frenchWords.has(word)).length;
  if (en >= 2 && en > fr) return 'en';
  if (fr >= 2 && fr > en) return 'fr';
  return pageLanguage;
}

const includes = (query, term) => ` ${query} `.includes(` ${normalize(term)} `);
const any = (query, terms) => terms.some(term => includes(query, term));
const projectNames = project => [
  projectName(project, 'fr'), projectName(project, 'en'), project.slug, ...(projectAliases[project.slug] ?? []),
];

function bestMatch(query, items, termsFor) {
  let result;
  let length = 0;
  for (const item of items) {
    for (const term of termsFor(item)) {
      const size = normalize(term).length;
      if (size > length && includes(query, term)) {
        result = item;
        length = size;
      }
    }
  }
  return { item: result, length };
}

const intentTerms = {
  code: ['code', 'github', 'depot', 'repo', 'repository', 'sources du projet', 'source files'],
  contribution: ['role', 'roles', 'contribution', 'contributions', 'contribue', 'part personnelle', 'qu a fait armel', 'qu est ce qu armel a fait', 'qu est ce qu il a fait', 'qu a t il fait', 'il a fait quoi', 'fait dessus', 'travaille sur', 'a t il rendu', 'a t il construit', 'a t il developpe', 'a construit', 'developpe quoi', 'qui a cree', 'what did armel do', 'what did armel build', 'what did he build', 'what did he do', 'what he built', 'who built', 'who created', 'worked on', 'his part', 'personally build'],
  continuation: ['poursuivre la visite', 'quoi voir ensuite', 'je regarde quoi apres', 'et apres', 'keep exploring', 'what can i do next', 'what should i see next', 'what next'],
  detail: ['dis m en plus', 'parle m en plus', 'en savoir plus', 'explique moi davantage', 'plus de details', 'tell me more', 'go into more detail', 'more details'],
  technical: ['architecture', 'technologie', 'technologies', 'stack', 'outil', 'technique', 'techniques', 'frontend', 'backend', 'comment ca marche', 'how does it work', 'under the hood'],
  screens: ['capture', 'captures', 'screenshot', 'screenshots', 'ecran', 'ecrans', 'screen', 'screens', 'agrandir', 'agrandie', 'full size'],
  video: ['video', 'videos', 'walkthrough', 'film', 'filme', 'parcours filme', 'en action', 'in action'],
  export: ['telecharger', 'download', 'export', 'pdf', 'xlsx', 'excel', 'releves', 'output transcript'],
  offline: ['hors ligne', 'hors connexion', 'sans connexion', 'sans reseau', 'pas de connexion', 'offline', 'without internet', 'without a connection'],
  scope: ['donnees reelles', 'donnees fictives', 'donnees patients', 'vrais patients', 'vraies donnees', 'vrai paiement', 'paiement reel',
    'payer vraiment', 'vrai billet', 'est ce reel', 'est ce fictif', 'en production', 'perimetre', 'real data', 'patient data',
    'fictional data', 'sample data', 'real patients', 'real payments', 'actually pay', 'real ticket', 'is this real', 'what is real', 'demo scope'],
  try: ['demo', 'demos', 'demonstration', 'essai', 'essayer', 'essayable', 'tester', 'jouer', 'test', 'try', 'play', 'le voir fonctionner', 'la voir fonctionner', 'voir tourner', 'see it working', 'see it run', 'can i use it', 'use it myself'],
  map: ['sur la carte', 'on the map', 'where was that', 'ou se trouve ce lieu'],
  evidence: ['preuve', 'preuves', 'proof', 'source', 'sources', 'verification', 'verifier', 'verify', 'photo', 'photos', 'photograph', 'photographs'],
  result: ['resultat', 'resultats', 'results', 'outcome', 'outcomes', 'mesures', 'benchmarks'],
};

const nextPrompts = {
  contribution: word('Son rôle', 'Contribution'),
  technical: word('Architecture', 'Architecture'),
  try: word('Démo', 'Demo'),
  scope: word('Périmètre', 'Demo scope'),
  screens: word('Captures', 'Screenshots'),
  video: word('Vidéo', 'Video'),
  evidence: word('Ce que je peux vérifier', 'What I can verify'),
  detail: word('En savoir plus', 'Tell me more'),
  continuation: word('Poursuivre la visite', 'Keep exploring'),
};

const contextTerms = [
  'ce projet', 'this project', 'ce produit', 'this app', 'sur cette fiche', 'on this page',
  'dessus', 'son role', 'sa contribution', 'his role', 'his contribution', 'what did he do',
  'le voir fonctionner', 'la voir fonctionner', 'voir tourner', 'see it working', 'see it run',
  'je peux l essayer', 'puis je l essayer', 'je peux le tester', 'je peux la tester', 'can i try it', 'can i test it',
  'can i use it', 'use it myself', 'comment ca marche', 'how does it work', 'under the hood',
  'la capture', 'les captures', 'the screenshot', 'the screenshots', 'sa video', 'the video',
  'le pdf', 'the pdf', 'sur la carte', 'on the map', 'where was that', 'ou se trouve ce lieu', 'de la delegation', 'the delegation',
];

const honourTerms = ['distinction', 'distinctions', 'recompenses', 'prix mjra', 'mjra', 'premier prix', 'gagne les olympiades', 'honours', 'honors', 'awards', 'award', 'prizes', 'mjra first prize', 'national olympiad'];
const bookingTerms = ['application de reservation', 'booking app', 'reservation app'];
const comparisonTerms = ['compare', 'comparer', 'comparaison', 'difference', 'differences', 'versus', 'vs', 'differ from', 'side by side', 'cote a cote'];
const mobileTerms = ['sur mon telephone', 'sur telephone', 'sur mobile', 'sur mon smartphone', 'on my phone', 'on a phone', 'on mobile', 'from my phone', 'mobile demo', 'demo mobile'];
const trainingTerms = ['formation liee', 'attestation liee', 'certification liee', 'formation associee', 'quel certificat', 'related training', 'related course', 'related certificate', 'certificate linked'];
const comparisonTitles = {
  try: word('Ce que tu peux essayer', 'What you can try'),
  scope: word('Périmètre des essais', 'What the demos cover'),
  contribution: word('Contributions pour chaque projet', 'Contributions by project'),
};
const offlineExamples = {
  'faso-pratique': word('Ouvre le guide avec une connexion, enregistre-le, puis rouvre sa copie depuis « Hors ligne » dans le même navigateur.',
    'Open the guide while connected, save it, then reopen its copy from “Offline” in the same browser.'),
  tondtenga: word('Le rejeu met en scène un signalement fictif, une coupure et la reprise de la synchronisation.',
    'The replay shows a fictional report, a network outage and what happens when syncing resumes.'),
};

function proofLinks(project) {
  const page = projectHref(project.slug);
  const local = localExperiences[project.slug];
  const demo = hostedDemo(project);
  const video = publicWalkthrough(project);
  const original = project.media ?? project.gallery?.[0] ?? project.cover;
  const hasGallery = Number(Boolean(project.media)) + (project.gallery?.length ?? 0) > 1;
  const screens = hasGallery
    ? link(`${page}#captures`, word('Voir et agrandir les captures', 'View and enlarge screenshots'))
    : original && link(original.src, word('Ouvrir l’image originale', 'Open the original image'));
  const sampleExport = project.sampleExport && link(project.sampleExport.href, project.sampleExport.label);
  return { local, demo, video, screens, sampleExport };
}

const uniqueLinks = (links) => [...new Map(links.filter(Boolean).map(item => [item.href, item])).values()];

function projectAnswer(project, intent, language) {
  const title = projectName(project, language);
  const page = projectHref(project.slug);
  const overview = project.summary ?? project.description;
  const file = link(page, word(`Fiche ${projectName(project, 'fr')}`, `${projectName(project, 'en')} case study`));
  const { local, demo, video, screens, sampleExport } = proofLinks(project);
  const trials = [local, demo].filter(Boolean);
  const continuations = caseContinuations[project.slug];
  const story = caseStoryFor(project.slug);
  const contribution = story?.contribution ?? project.prototypeOrigin ?? (project.slug === 'sql67' ? project.built : undefined);
  const contributionLink = story
    ? link(`${page}#narrative-title`, word('Lire le récit du projet', 'Read the project story'))
    : project.prototypeOrigin ? link(`${page}#contribution`, word('Voir l’origine du prototype', 'See the prototype’s origin')) : file;
  const repository = project.repoUrl ?? project.url;
  const code = repository && link(repository, word('Ouvrir le dépôt public', 'Open the public repository'));
  let copy = overview;
  let links = [file, ...trials, video];
  switch (intent) {
    case 'continuation':
      copy = continuations ? continuations.map(item => getText(item.detail, language)).join(' ') : overview;
      links = continuations ?? [file, ...trials, video];
      break;
    case 'try':
      copy = project.limitations ?? (trials.length ? overview : word(
        'Les éléments disponibles se consultent depuis la fiche du projet.',
        'Open the case study to see the available evidence.',
      ));
      links = [...trials, video, screens, sampleExport, file];
      break;
    case 'offline':
      copy = offlineExamples[project.slug] ?? word(
        'Les preuves de cette fiche documentent le parcours en ligne.',
        'This case study documents the online workflow.',
      );
      links = [...trials, file];
      break;
    case 'scope':
      copy = project.limitations ?? word(
        'Le périmètre de la démo se lit dans la fiche et les preuves publiques.',
        'The case study and its public evidence describe what the demo covers.',
      );
      links = [...trials, file, video];
      break;
    case 'contribution':
      copy = contribution ?? word(
        'La fiche décrit le travail réalisé. Elle ne détaille pas encore la répartition des contributions individuelles.',
        'The case study describes the work. It does not yet document the individual contributions.',
      );
      links = [contributionLink, ...trials, code, story && screens];
      break;
    case 'detail':
      copy = [project.problem, contribution, project.challenge].map(item => getText(item, language)).filter(Boolean).join(' ');
      copy ||= getText(overview, language);
      links = [contributionLink, link(`${page}#preuves`, word('Voir les preuves de la fiche', 'See the case study evidence')), ...trials];
      break;
    case 'technical':
      copy = [getText(project.challenge, language), (project.architecture?.length ? project.architecture : project.stack)
        .map(item => getText(item, language)).join(' · ')].filter(Boolean).join(' ');
      links = [link(`${page}#architecture`, word('Consulter les détails techniques', 'Read the technical details')), file];
      break;
    case 'code':
      copy = code ? project.prototypeOrigin ?? project.built ?? overview : word(
        'Le site donne accès aux preuves publiques disponibles sur cette fiche.',
        'The case study links to the public evidence available for this project.',
      );
      links = [code, file, ...trials, video];
      break;
    case 'screens':
      copy = screens ? word(
        'Tu peux ouvrir les images en taille originale.',
        'You can open the images at full size.',
      ) : word('La fiche regroupe les preuves disponibles.', 'The case study gathers the available evidence.');
      links = [screens, file, video, ...trials];
      break;
    case 'evidence':
      copy = projectEvidence[project.slug] ?? overview;
      links = [link(`${page}#preuves`, word('Voir les preuves de la fiche', 'See the case study evidence')), ...trials, video, screens];
      break;
    case 'video':
      copy = project.video?.summary ?? word(
        'La fiche propose les éléments publics disponibles pour découvrir le projet.',
        'Open the case study to see the public material available for this project.',
      );
      links = [video, screens, ...trials, file];
      break;
    case 'export':
      copy = project.limitations ?? overview;
      links = [sampleExport, ...trials, file, video];
      break;
    case 'result':
      copy = project.result ?? project.limitations ?? overview;
      links = [sampleExport, ...trials, video, file];
      break;
  }
  const followUps = [
    contribution && 'contribution',
    intent === 'overview' && 'detail',
    'technical',
    continuations && 'continuation',
    intent === 'contribution' && 'evidence',
    intent === 'try' && project.limitations ? 'scope' : trials.length ? 'try' : video ? 'video' : false,
    video ? 'video' : screens ? 'screens' : false,
  ].filter((next, index, list) => next && next !== intent && list.indexOf(next) === index)
    .map(next => nextPrompts[next]);
  return { title, text: getText(copy, language), links: uniqueLinks(links).slice(0, 4), followUps,
    project: project.slug, subject: { kind: 'project', id: project.slug } };
}

function comparisonProjects(query) {
  const padded = ` ${query} `;
  return orderedProjects.flatMap(project => {
    const positions = projectNames(project).map(name => padded.indexOf(` ${normalize(name)} `)).filter(position => position >= 0);
    return positions.length ? [{ project, position: Math.min(...positions) }] : [];
  }).sort((a, b) => a.position - b.position).map(match => match.project);
}

function comparisonAnswer(projects, intent, language) {
  const label = comparisonTitles[intent] ?? word('Projets côte à côte', 'Projects side by side');
  const followUps = ['try', 'scope', 'contribution'].filter(next => next !== intent).map(next => nextPrompts[next]);
  return {
    title: getText(label, language),
    sections: projects.map(project => {
      const answer = projectAnswer(project, intent, language);
      return { title: answer.title, text: answer.text, links: answer.links.slice(0, 2) };
    }),
    links: [],
    followUps,
    subject: { kind: 'comparison', ids: projects.map(project => project.slug) },
  };
}

function offlineAnswer(language) {
  return {
    title: getText(word('Deux usages du hors-ligne', 'Two offline workflows'), language),
    sections: Object.keys(offlineExamples).map(id => ({
      title: projectName(projectsById[id], language),
      text: getText(offlineExamples[id], language),
      links: [localExperiences[id]],
    })),
    links: [],
  };
}

function mobileAnswer(language) {
  return {
    title: getText(word('Essayer sur ton téléphone', 'Try on your phone'), language),
    text: getText(word('Choisis une place d’autocar, catégorise une vente ou enregistre un guide de proximité.', 'Pick a coach seat, categorise a sale, or save a local guide.'), language),
    links: [proofLinks(projectsById.ankata).demo, localExperiences['axinafa-ai'], localExperiences['faso-pratique']],
  };
}

function flutterAnswer(language) {
  return {
    title: 'Flutter',
    text: getText(word('Choisis une place dans la démo d’Ankata ou rejoue un dossier de vente de MotoTigui et un signalement de Tondtenga.',
      'Choose a seat in the Ankata demo, or replay a MotoTigui sales record and a Tondtenga report.'), language),
    links: [hostedDemo(projectsById.ankata), localExperiences.mototigui, localExperiences.tondtenga],
  };
}

function briefVisit(language) {
  const fr = language === 'fr';
  return {
    title: fr ? 'Deux minutes pour explorer' : 'Two minutes to explore',
    text: fr ? 'Commence par une action. Tu peux ensuite lire comment elle est construite et revoir le parcours complet.' : 'Start by trying one action. Then see how it works and explore the full workflow.',
    links: [],
    sections: ['ankata', 'axinafa-ai', 'sql67'].map(id => ({
      title: projectName(projectsById[id], language),
      text: getText(projectEvidence[id], language),
      links: [localExperiences[id] ?? hostedDemo(projectsById[id])],
    })),
    followUps: [
      word('Que peux-tu faire ?', 'What can you do?'),
      word('Comparer les démos d’Ankata et TNS', 'Compare the Ankata and TNS demos'),
    ],
  };
}

function aiProfile(language) {
  const fr = language === 'fr';
  return {
    title: fr ? 'Le profil IA d’Armel' : 'Armel’s AI profile',
    text: fr ? 'Tu peux voir trois aspects de son travail : expliquer un rapprochement, rendre un score lisible et visualiser la coordination entre agents.'
      : 'You can explore three aspects of his work: explaining a match, making a score interpretable, and visualising how agents coordinate.',
    links: [localExperiences.fasopport, localExperiences['axinafa-ai'], link('/laboratoire/#agents', word('Expérimenter la coordination dans le Lab', 'Explore coordination in the Lab'))],
    followUps: [
      word('Qu’est-ce qu’Armel a construit pour Fas’Opport ?', 'What did Armel build for Fas’Opport?'),
      word('Comparer Fas’Opport et AxiNafa', 'Compare Fas’Opport and AxiNafa'),
    ],
  };
}

function milestoneAnswer(step, language, intent = 'overview') {
  const stop = stopsById[step.id];
  const title = getText(step.title, language);
  const date = getText(step.period, language);
  const source = link(`/parcours/#${step.id}`, word('Lire cette étape', 'Read this milestone'));
  const location = stop && link(`/parcours/#escale-${step.id}`, word(`Voir ${places[stop.at].name} sur la carte`, `See ${places[stop.at].name} on the map`));
  const evidence = fieldNotes[step.id]?.links ?? [];
  const sources = [...evidence, ...(step.links?.slice(0, 1) ?? [])];
  const exercise = step.id === 'imo-2023' && link('/parcours/#carnet-chiba', word('Essayer le problème de Chiba', 'Try the Chiba problem'));
  const links = intent === 'map' ? [location, source, ...sources]
    : intent === 'evidence' ? [...sources, location, source]
      : [source, location, exercise, ...sources];
  return { title, text: `${date}. ${getText(step.detail ?? step.summary, language)}`,
    links: uniqueLinks(links), subject: { kind: 'milestone', id: step.id },
    followUps: [stop && intent !== 'map' && word('Sur la carte', 'On the map'), sources.length > 0 && intent !== 'evidence' && word('Sources', 'Sources')].filter(Boolean) };
}

function honoursAnswer(language) {
  const imo = journeyTimeline.find(step => step.id === 'imo-2023');
  return {
    title: getText(word('Distinctions et olympiades', 'Honours and Olympiads'), language),
    text: journey.distinctions.map(item => `${item.date} · ${getText(item.title, language)} (${getText(item.place, language)})`).join('. ') + '.',
    links: [
      link('/parcours/#mathematiques', word('Lire le récit des olympiades', 'Read about the Olympiads')),
      link('/bibliotheque/#archives-parcours', word('Ouvrir les archives du parcours', 'Open the journey archives')),
      imo.links[0],
      link('/parcours/#carnet-chiba', word('Essayer le problème de Chiba', 'Try the Chiba problem')),
    ],
  };
}

function bookingAnswer(language) {
  return {
    title: getText(word('De quelle réservation parles-tu ?', 'Which booking did you mean?'), language),
    text: getText(word('Ankata sert à réserver un trajet en autocar. Salon Shine propose une prise de rendez-vous.', 'Ankata handles coach bookings. Salon Shine offers appointment scheduling.'), language),
    links: [
      link(projectHref('ankata'), word('Ankata · Trajet en autocar', 'Ankata · Coach trip')),
      link(projectHref('salon-shine'), word('Salon Shine · Rendez-vous', 'Salon Shine · Appointment')),
    ],
  };
}

function topicAnswer(id, language) {
  if (id === 'honours') return honoursAnswer(language);
  const topic = guideTopics.find(item => item.id === id);
  const linksByTopic = {
    demos: [localExperiences['axinafa-ai'], proofLinks(projectsById.ankata).demo, localExperiences['tns-prospector'], link('/projets/?demo=1#dossiers', word('Toutes les démos', 'All demos'))],
    journey: [link('/parcours/#voyage', word('Ouvrir la carte du parcours', 'Open the journey map')), link('/parcours/#escale-imo-2023', word('Rejoindre Chiba en 2023', 'Jump to Chiba in 2023'))],
    lab: [labs.find(lab => lab.id === 'dames'), labs[2], labs[1], labs[3]].map(lab => link(`/laboratoire/#${lab.id}`, lab.label)),
    library: [link('/bibliotheque/#certifications', word('Ouvrir le catalogue', 'Open the catalogue')), link('/bibliotheque/#archives-parcours', word('Ouvrir les archives du parcours', 'Open the journey archives'))],
  };
  return { title: getText(topic.title, language), text: id === 'library'
    ? getText(word(`Le catalogue réunit ${certifications.length} attestations de formation. Il se filtre par domaine, année et organisme.`, `The catalogue has ${certifications.length} training credentials. You can filter by subject, year, and provider.`), language)
    : getText(topic.detail, language), links: linksByTopic[id] };
}

function credentialAnswer(item, language, intent = 'overview') {
  const preview = link(`/bibliotheque/?attestation=${item.id}#attestation-${item.id}`, word('Ouvrir cette attestation', 'Open this credential'));
  const verify = item.verifyUrl && link(item.verifyUrl, word('Vérifier auprès de l’organisme', 'Verify with the provider'));
  const pdf = item.pdf && link(item.pdf, word('Ouvrir le PDF', 'Open the PDF'));
  const practice = credentialPractice[item.id];
  const project = practice && link(practice.href, practice.href.startsWith('/laboratoire/')
    ? word(`Essayer · ${practice.name}`, `Try · ${practice.name}`)
    : word(`Voir le projet · ${practice.name}`, `See the project · ${practice.name}`));
  return {
    title: item.title,
    text: `${item.provider} · ${formatCredentialDate(item.date, language)}. ${credentialSkills(item, language).join(' · ')}`,
    links: uniqueLinks(intent === 'export' ? [pdf, preview, verify] : intent === 'evidence' ? [verify, preview, pdf] : [preview, verify, project]),
    subject: { kind: 'credential', id: item.id },
    followUps: [pdf && intent !== 'export' && word('PDF', 'PDF'), verify && intent !== 'evidence' && word('Vérifier', 'Verify')].filter(Boolean),
  };
}

export function answerGuide(question, language, { currentProject, previousProject, previousSubject, topic } = {}) {
  if (topic) return topicAnswer(topic, language);
  const query = normalize(question);
  const matchedProject = bestMatch(query, orderedProjects, projectNames);
  const matchedStep = bestMatch(query, journeyTimeline, step => milestones[step.id] ?? []);
  const matchedLab = bestMatch(query, labs, lab => lab.aliases);
  const matchedCredential = bestMatch(query, certifications, item => [item.title]);
  const askingCredentials = any(query, ['certification', 'certifications', 'certificate', 'certificates', 'credential', 'credentials', 'bibliotheque', 'library', 'formation en ligne', 'attestation', 'attestations']);
  const askingHonours = any(query, honourTerms);
  const intent = Object.entries(intentTerms).find(([, terms]) => any(query, terms))?.[0] ?? 'overview';
  const onThisPage = currentProject && any(query, ['ce projet', 'cette fiche', 'ce produit', 'this project', 'this page', 'this app']);
  const contextProject = previousProject ?? currentProject;
  const context = onThisPage ? { kind: 'project', id: currentProject }
    : previousSubject ?? (contextProject && { kind: 'project', id: contextProject });
  const trainingProject = matchedProject.item ?? (context?.kind === 'project' ? projectsById[context.id] : undefined);

  if (matchedCredential.item && (askingCredentials || matchedCredential.length > matchedProject.length)) return credentialAnswer(matchedCredential.item, language, intent);
  if (trainingProject && any(query, trainingTerms)) {
    const related = caseContinuations[trainingProject.slug]?.filter(item => item.href.startsWith('/bibliotheque/?attestation='));
    if (related?.length) return {
      title: projectName(trainingProject, language),
      text: related.map(item => getText(item.detail, language)).join(' '),
      links: related,
      subject: { kind: 'project', id: trainingProject.slug },
    };
  }
  if (askingCredentials && !matchedProject.item) {
    const { item: provider } = bestMatch(query, credentialProviders, candidate => [candidate]);
    if (!provider) return topicAnswer('library', language);
    const count = certifications.filter(item => item.provider === provider).length;
    return {
      title: provider,
      text: language === 'fr' ? `${count} ${count === 1 ? 'attestation dans le catalogue' : 'attestations dans le catalogue'}.` : `${count} ${count === 1 ? 'credential in the catalogue' : 'credentials in the catalogue'}.`,
      links: [link(`/bibliotheque/?organisme=${encodeURIComponent(provider)}#certifications`, word('Voir les attestations de cet organisme', 'See credentials from this provider'))],
    };
  }
  const asksAboutSeveral = ['try', 'scope', 'contribution'].includes(intent) && any(query, ['et', 'ou', 'and', 'or']);
  if (matchedProject.item && (asksAboutSeveral || any(query, comparisonTerms))) {
    const compared = comparisonProjects(query);
    if (compared.length > 1) return comparisonAnswer(compared, intent, language);
  }
  if (matchedProject.item && matchedProject.length >= matchedStep.length) return projectAnswer(matchedProject.item, intent, language);
  if (askingHonours && !any(query, ['chiba', 'imo', 'japon', 'japan'])) return honoursAnswer(language);
  if (matchedStep.item) return milestoneAnswer(matchedStep.item, language, intent);
  if (matchedLab.item) {
    const { id, href, label, detail } = matchedLab.item;
    return {
      title: getText(label, language),
      text: getText(detail ?? word('Cette expérience est disponible directement dans le laboratoire.', 'This experiment runs directly in the Lab.'), language),
      links: [link(href ?? `/laboratoire/#${id}`, label)],
    };
  }
  if (any(query, ['deux minutes', '2 minutes', 'two minutes', '20 secondes', '20 seconds', 'pitch', 'visite rapide', 'quick tour', 'par quoi commencer', 'where should i start'])) return briefVisit(language);
  if (any(query, ['profil ia', 'ai profile', 'competences en ia', 'ai skills'])) return aiProfile(language);
  if (any(query, ['que peux tu faire', 'tu peux m aider', 'what can you do', 'what can you help with', 'qui es tu', 'qui est tu',
    'qui tu es', 'tu es qui', 't es qui', 'a qui je parle', 'who are you', 'who am i talking to',
    'what are you', 'es tu une ia', 'are you a bot', 'comment tu reponds', 'how do you answer'])
      || ['bonjour', 'salut', 'hello', 'hi', 'hey'].includes(query)) {
    return {
      title: language === 'fr' ? 'L’assistant du portfolio' : 'The portfolio assistant',
      text: getText(word('Je suis l’assistant du portfolio d’Armel. Je peux te présenter son parcours, t’expliquer ce qu’il a construit et ouvrir une preuve ou une démo. Je réponds à partir du contenu du site, dans ton navigateur.', 'I’m Armel’s portfolio assistant. I can introduce his journey, explain what he built and take you to a demo or other evidence. I answer from the site’s content, in your browser.'), language),
      links: [],
      followUps: [
        word('Par quoi commencer en deux minutes ?', 'Where should I start in two minutes?'),
        word('Qu’est-ce qu’Armel a construit pour Mira ?', 'What did Armel build for Mira?'),
        word('Que s’est-il passé à Chiba ?', 'What happened in Chiba?'),
      ],
    };
  }
  if (any(query, bookingTerms)) return bookingAnswer(language);
  if (any(query, ['contact', 'contacter', 'mail', 'email', 'linkedin', 'joindre', 'reach', 'get in touch'])) {
    return { title: getText(word('Contacter Armel', 'Contact Armel'), language), text: getText(word('La page de contact réunit son adresse professionnelle et ses profils publics.', 'The contact page lists his professional email and public profiles.'), language), links: [link('/contact/', word('Ouvrir le contact', 'Open the contact page'))] };
  }
  if (any(query, ['laboratoire', 'lab', 'experiences interactives', 'experiments'])) return topicAnswer('lab', language);
  if (any(query, ['qui est armel', 'who is armel', 'ton parcours', 'son parcours', 'parcours', 'background', 'etudes', 'education', 'ou a t il etudie', 'where did he study'])) {
    return { title: 'Armel KI', text: getText(journeyProfile.short, language), links: topicAnswer('journey', language).links };
  }

  const shortPrompt = intentTerms[intent]?.some(term => normalize(term) === query) || normalize(nextPrompts[intent]?.[language] ?? '') === query;
  const followUp = query.startsWith('et ') || query.startsWith('and ') || any(query, contextTerms);
  if (context && (shortPrompt || followUp) && intent !== 'overview') {
    if (context.kind === 'comparison') return comparisonAnswer(context.ids.map(id => projectsById[id]), intent, language);
    if (context.kind === 'project' && projectsById[context.id]) return projectAnswer(projectsById[context.id], intent, language);
    if (context.kind === 'milestone' && ['map', 'evidence'].includes(intent)) {
      const step = journeyTimeline.find(step => step.id === context.id);
      if (step) return milestoneAnswer(step, language, intent);
    }
    if (context.kind === 'credential' && ['export', 'evidence'].includes(intent)) {
      const credential = certifications.find(item => item.id === context.id);
      if (credential) return credentialAnswer(credential, language, intent);
    }
  }

  if (intent === 'offline') return offlineAnswer(language);
  if (intent === 'try' && any(query, ['flutter'])) return flutterAnswer(language);
  if (intent === 'try' && any(query, mobileTerms)) return mobileAnswer(language);
  if ((intent === 'try' && !followUp) || any(query, ['projets', 'projects', 'par ou commencer', 'where to start'])) return topicAnswer('demos', language);
  return {
    title: getText(word('Précise ta recherche', 'Narrow your question'), language),
    text: getText(word('Je n’ai pas trouvé cette information dans le portfolio. Tu peux me demander ce qu’Armel a construit, un moment de son parcours ou un exemple à essayer.', 'I couldn’t find that information in the portfolio. You can ask what Armel built, about a milestone in his journey, or for an example to try.'), language),
    links: [link('/projets/', word('Voir l’index des projets', 'Browse all projects')), link('/parcours/', word('Voir le parcours', 'Open the journey'))],
    followUps: [word('Qui est Armel ?', 'Who is Armel?'), word('Quel est son profil IA ?', 'What is his AI profile?'), word('Par quoi commencer en deux minutes ?', 'Where should I start in two minutes?')],
  };
}
