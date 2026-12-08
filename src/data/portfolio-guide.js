import { atlasStops, places } from './journey-atlas.js';
import { academyComparisonUrl, caseStoryFor, repairGuideUrl } from './case-stories.js';
import { journeyProfile, journeyTimeline } from './chapters.js';
import { certifications } from './certifications.js';
import { formatCredentialDate } from './credential-date.js';
import { getText } from './projects.js';
import { orderedProjects, projectHref, projectName } from './traversees.js';

const word = (fr, en) => ({ fr, en });
const link = (href, label) => ({ href, label });
const projectsById = Object.fromEntries(orderedProjects.map(project => [project.slug, project]));
const stopsById = Object.fromEntries(atlasStops.map(stop => [stop.id, stop]));
const credentialProviders = [...new Set(certifications.map(item => item.provider))];
const localExperiences = {
  'axinafa-ai': link('/projets/axinafa-ai/#operation', word('Analyser une opération sur le site', 'Analyse an operation on this site')),
  'axiane-academy': link(academyComparisonUrl, word('Comparer deux formations publiques', 'Compare two public courses')),
  'school-reporting': link('/projets/school-reporting/#consolidation', word('Comparer les deux états du rapport', 'Compare the two report states')),
  'imex-horizon': link('/projets/imex-horizon/#panier-mixte', word('Essayer le panier et préparer un devis', 'Try the basket and prepare a quote request')),
  'rentwise-africa': link('/projets/rentwise-africa/#lecture-mensuelle', word('Comparer le résultat et la trésorerie', 'Compare profit and cash flow')),
  tondtenga: link('/projets/tondtenga/#reprise', word('Rejouer la reprise hors ligne', 'Replay offline recovery')),
  walipark: link('/projets/walipark/#enclos', word('Vérifier la capacité de l’enclos', 'Check the enclosure capacity')),
  fasopport: link('/projets/fasopport/#rapprochement', word('Comparer des profils et des avis fictifs', 'Compare fictional profiles and tenders')),
  'faso-pratique': link(repairGuideUrl, word('Ouvrir un guide à enregistrer hors ligne', 'Open a guide you can save offline')),
  civilisation: link('/laboratoire/#atelier-civilisation', word('Comparer deux recherches de chemin', 'Compare two pathfinding searches')),
  sql67: link('/projets/sql67/#execution', word('Comparer les exécutions enregistrées', 'Compare the recorded runs')),
};

const projectAliases = {
  'axiane-cabinets': ['care', 'axiane cabinets', 'axianecare'],
  'le-tiekson': ['tiekson'],
  'axinafa-ai': ['axi nafa', 'axinafa ai'],
  'faso-pratique': ['axiane pratique', 'axianepratique'],
  'axiane-academy': ['academy', 'axianeacademy'],
  fasopport: ['fasopport', 'faso opport', 'fas opport'],
  civilisation: ['civilisation', 'incivilises', 'the uncivilized', 'le jeu de strategie', 'strategy game'],
  'glow-soft': ['glow soft', 'glowsoft'],
  'school-reporting': ['school reporting', 'rapports de rentree', 'rapport de rentree', 'consolidation provinciale', 'provincial school reports'],
  'rentwise-africa': ['rentwise', 'rapport rentwise', 'tresorerie locative', 'rental cash flow'],
  tondtenga: ['tondtenga', 'file hors ligne', 'signalement citoyen', 'offline queue', 'civic reporting'],
  walipark: ['walipark', 'walypark', 'wali park', 'enclos', 'enclosure', 'conception objet', 'object oriented design'],
  ankata: ['autocar', 'car au burkina', 'coach booking'],
  'imex-horizon': ['imex', 'im ex', 'import export', 'panier mixte', 'mixed basket'],
  'tns-prospector': ['tns', 'prospector', 'kanban', 'prospection tns', 'tns prospector'],
  'quick-menu-africa': ['quick menu', 'quickmenu'],
  'salon-shine': ['salon shine'],
  'grill-go': ['grillgo'],
  'vetements-bf': ['vetements bf'],
  'delices-de-mira': ['delices de mira'],
  'sweet-site-studio': ['sweet site'],
  sql67: ['sql 67', 'compilateur sql', 'sql compiler'],
  pycompressor: ['py compressor', 'compression de fichiers'],
  'advent-of-code': ['aoc', 'kruskal', 'relier les stations'],
};

const personalContributions = {
  sql67: projectsById.sql67.built,
};

const milestones = {
  toussiana: ['toussiana', 'internat', 'boarding school', 'be pc', 'bepc', '2016'],
  'hounde-prevention': ['hounde', 'paludisme', 'malaria', 'benevolat', 'volunteering'],
  'hounde-telecel': ['telecel'],
  'lycee-scientifique': ['bobo dioulasso', 'lycee scientifique', 'baccalaureat', 'lycee', 'high school'],
  'imo-2023': ['chiba', 'japon', 'japan', 'olympiade', 'olympiades', 'olympiad', 'imo'],
  cpge: ['cpge', 'prepa', 'mpsi', 'preparatory classes'],
  'cpge-mp': ['classe mp', 'preparatory mp'],
  'club-genie-logiciel': ['club de genie logiciel', 'software engineering club', '10000 codeurs'],
  'telecom-nancy': ['nancy', 'telecom nancy', 'ecole d ingenieur', 'engineering school'],
  'telecom-nancy-services': ['telecom nancy services'],
  'axiane-kia': ['axiane agency'],
  'wp-ai': ['wp ai', 'ouagadougou', 'minieres', 'mining', 'geologiques'],
  'sopra-smart-ops': ['sopra', 'sopra steria', 'sopra steria next', 'schiltigheim', 'alternance', 'apprenticeship', 'smart ops'],
};

const labs = [
  { id: 'gradient', label: word('Ajuster le taux de descente de gradient', 'Change the gradient descent learning rate'), aliases: ['gradient', 'minimum', 'learning rate'] },
  { id: 'reseau', label: word('Entraîner un réseau de neurones', 'Train a neural network'), aliases: ['reseau de neurones', 'neurones', 'neural network', 'xor'] },
  { id: 'agents', label: word('Coordonner trois agents', 'Coordinate three agents'), aliases: ['agents', 'orchestration', 'multi agents', 'multi agent', 'coordination'] },
  { id: 'quorum', label: word('Couper un nœud du réseau', 'Take a node offline'), aliases: ['quorum', 'distribue', 'distribues', 'distributed', 'noeud', 'node', 'panne de serveur'] },
  { id: 'connexions', label: word('Relier les stations', 'Connect the stations'), aliases: ['stations', 'kruskal', 'arbre couvrant', 'spanning tree'] },
  { id: 'atelier-civilisation', label: word('Comparer BFS et A*', 'Compare BFS and A*'), aliases: ['bfs', 'a star', 'pathfinding', 'labyrinthe', 'maze', 'recherche de chemin'] },
  { id: 'execution', label: word('Explorer les sorties du compilateur', 'Explore compiler output'), aliases: ['compilation', 'compilateur', 'compiler'] },
  { id: 'enigme', label: word('Résoudre une intégrale', 'Solve an integral'), aliases: ['enigme', 'puzzle', 'integrale', 'integral'] },
];

export const guideTopics = [
  { id: 'demos', title: word('Essayer un projet', 'Try a project'), detail: word('Choisir un trajet, déplacer un jalon ou analyser une vente.', 'Choose a trip, move a milestone, or analyse a sale.') },
  { id: 'journey', title: word('Suivre son parcours', 'Follow his journey'), detail: word('De l’internat de Toussiana aux olympiades de Chiba.', 'From boarding school in Toussiana to the Olympiad in Chiba.') },
  { id: 'lab', title: word('Manipuler un système', 'Experiment with a system'), detail: word('Coordonner des agents, entraîner un réseau ou couper un nœud.', 'Coordinate agents, train a network, or take a node offline.') },
  { id: 'library', title: word('Ouvrir les attestations', 'Browse the certificates'), detail: word('Consulter les PDF et les liens de vérification.', 'Open the PDFs and verification links.') },
];

function normalize(value) {
  return value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replaceAll('œ', 'oe').replaceAll('a*', 'a star').replace(/[^a-z0-9]+/g, ' ').trim();
}

const includes = (query, term) => ` ${query} `.includes(` ${normalize(term)} `);
const any = (query, terms) => terms.some(term => includes(query, term));

function bestMatch(query, items, termsFor) {
  let result;
  let length = 0;
  for (const item of items) {
    for (const term of termsFor(item)) {
      if (term.length > length && includes(query, term)) {
        result = item;
        length = term.length;
      }
    }
  }
  return { item: result, length };
}

function trialLinks(project) {
  const links = [];
  if (localExperiences[project.slug]) links.push(localExperiences[project.slug]);
  if (project.demoUrl) links.push(link(project.demoUrl, project.demoLabel ?? word('Ouvrir la démo', 'Open the demo')));
  if (project.video) links.push(link(`${projectHref(project.slug)}#video`, word('Voir le parcours en vidéo', 'Watch the walkthrough')));
  return links;
}

function projectAnswer(project, intent, language) {
  const title = projectName(project, language);
  const overview = project.summary ?? project.description;
  const file = link(projectHref(project.slug), word(`Fiche ${projectName(project, 'fr')}`, `${projectName(project, 'en')} case study`));
  const trials = trialLinks(project);
  const sampleExport = project.sampleExport && link(project.sampleExport.href, project.sampleExport.label);
  const repository = project.repoUrl ?? project.url;
  const code = repository && link(repository, word('Ouvrir le dépôt public', 'Open the public repository'));
  const technical = project.architecture?.length ? project.architecture : project.stack;
  let copy = overview;
  let links = [file, ...trials.slice(0, 2)];
  if (intent === 'try') {
    copy = project.limitations ?? (trials.length ? project.video?.summary ?? overview : word('La fiche décrit ce qui est présenté publiquement et les preuves disponibles.', 'The case study describes what is publicly available and the evidence you can inspect.'));
    links = [...trials, ...(sampleExport ? [sampleExport] : []), file];
  }
  const story = caseStoryFor(project.slug);
  if (intent === 'contribution') {
    copy = story?.contribution ?? personalContributions[project.slug] ?? word(
      'Cette fiche décrit le travail réalisé sur le projet. La répartition détaillée des contributions individuelles y reste à préciser.',
      'This case study explains the work done on the project. It does not yet document a detailed split of individual contributions.',
    );
    if (story) links = [link(`${projectHref(project.slug)}#narrative-title`, word('Lire le récit du projet', 'Read the project story')), ...trials.slice(0, 2)];
  }
  if (intent === 'technical') {
    const stack = technical.map(item => getText(item, language)).join(' · ');
    copy = [project.challenge ? getText(project.challenge, language) : '', stack].filter(Boolean).join(' ');
    if (story) links = [link(`${projectHref(project.slug)}#architecture`, word('Consulter les détails techniques', 'Read the technical details')), file];
  }
  if (intent === 'code') {
    copy = code ? project.built ?? overview : word('La fiche rassemble les preuves publiques disponibles, dont les captures ou démonstrations quand elles existent.', 'The case study gathers the available public evidence, including screenshots or demos where available.');
    links = [...(code ? [code] : []), file];
  }
  if (intent === 'export' && sampleExport) {
    copy = project.limitations ?? overview;
    links = [sampleExport, ...trials.slice(0, 1), file];
  }
  return { title, text: getText(copy, language), links, project: project.slug };
}

function milestoneAnswer(step, language) {
  const stop = stopsById[step.id];
  const title = getText(step.title, language);
  const date = getText(step.period, language);
  const source = link(`/parcours/#${step.id}`, word('Lire cette étape', 'Read this milestone'));
  const location = stop && link(`/parcours/#escale-${step.id}`, word(`Voir ${places[stop.at].name} sur la carte`, `See ${places[stop.at].name} on the map`));
  return { title, text: `${date}. ${getText(step.detail ?? step.summary, language)}`, links: [source, ...(location ? [location] : []), ...(step.links?.slice(0, 1) ?? [])] };
}

function topicAnswer(id, language) {
  const topic = guideTopics.find(item => item.id === id);
  const linksByTopic = {
    demos: [localExperiences['axinafa-ai'], ...trialLinks(projectsById.ankata).slice(0, 1), ...trialLinks(projectsById['tns-prospector']).slice(0, 1), link('/projets/?demo=1#dossiers', word('Toutes les démos', 'All demos'))],
    journey: [link('/parcours/#voyage', word('Ouvrir la carte du parcours', 'Open the journey map')), link('/parcours/#escale-imo-2023', word('Rejoindre Chiba en 2023', 'Jump to Chiba in 2023'))],
    lab: [labs[2], labs[1], labs[3]].map(lab => link(`/laboratoire/#${lab.id}`, lab.label)),
    library: [link('/bibliotheque/#certifications', word('Ouvrir le catalogue', 'Open the catalogue')), link('/parcours/#imo-2023', word('Lire l’étape des olympiades', 'Read the Olympiad milestone'))],
  };
  return { title: getText(topic.title, language), text: id === 'library'
    ? getText(word(`Le catalogue réunit ${certifications.length} attestations de formation. Il se filtre par domaine, année et organisme.`, `The catalogue has ${certifications.length} training credentials. You can filter by subject, year, and provider.`), language)
    : getText(topic.detail, language), links: linksByTopic[id] };
}

function credentialAnswer(item, language) {
  const preview = link(`/bibliotheque/?attestation=${item.id}#attestation-${item.id}`, word('Ouvrir cette attestation', 'Open this credential'));
  const verify = item.verifyUrl && link(item.verifyUrl, word('Vérifier auprès de l’organisme', 'Verify with the provider'));
  return {
    title: item.title,
    text: `${item.provider} · ${formatCredentialDate(item.date, language)}. ${item.skills.join(' · ')}`,
    links: [preview, ...(verify ? [verify] : [])],
  };
}

export function answerGuide(question, language, { currentProject, previousProject, topic } = {}) {
  if (topic) return topicAnswer(topic, language);
  const query = normalize(question);
  const matchedProject = bestMatch(query, orderedProjects, project => [projectName(project, 'fr'), projectName(project, 'en'), project.slug, ...(projectAliases[project.slug] ?? [])]);
  const matchedStep = bestMatch(query, journeyTimeline, step => milestones[step.id] ?? []);
  const matchedLab = bestMatch(query, labs, lab => lab.aliases);
  const matchedCredential = bestMatch(query, certifications, item => [item.title]);
  const askingCredentials = any(query, ['certification', 'certifications', 'certificate', 'certificates', 'credential', 'credentials', 'bibliotheque', 'library', 'formation en ligne', 'attestation', 'attestations']);
  const intent = any(query, ['code', 'github', 'depot', 'repo', 'repository']) ? 'code'
    : any(query, ['role', 'contribution', 'contributions', 'contribue', 'part personnelle', 'worked on', 'developpe quoi', 'fait dessus', 'qu a fait armel', 'qu a t il fait', 'what did armel do', 'what did he do']) ? 'contribution'
      : any(query, ['architecture', 'technologie', 'technologies', 'stack', 'outil', 'technique', 'techniques', 'frontend', 'backend']) ? 'technical'
        : any(query, ['telecharger', 'download', 'export', 'xlsx', 'excel']) ? 'export'
          : any(query, ['demo', 'demos', 'demonstration', 'essayer', 'essayable', 'tester', 'jouer', 'test', 'try', 'play', 'video', 'walkthrough']) ? 'try' : 'overview';
  if (matchedCredential.item && (askingCredentials || matchedCredential.length > matchedProject.length)) return credentialAnswer(matchedCredential.item, language);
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
  if (matchedProject.item && matchedProject.length >= matchedStep.length) return projectAnswer(matchedProject.item, intent, language);
  if (matchedStep.item) return milestoneAnswer(matchedStep.item, language);
  if (matchedLab.item) {
    return { title: getText(matchedLab.item.label, language), text: getText(word('Cette expérience est disponible directement dans le laboratoire.', 'This experiment runs directly in the Lab.'), language), links: [link(`/laboratoire/#${matchedLab.item.id}`, matchedLab.item.label)] };
  }
  if (any(query, ['contact', 'contacter', 'mail', 'email', 'linkedin', 'joindre', 'reach', 'get in touch'])) {
    return { title: getText(word('Contacter Armel', 'Contact Armel'), language), text: getText(word('La page de contact réunit son adresse professionnelle et ses profils publics.', 'The contact page lists his professional email and public profiles.'), language), links: [link('/contact/', word('Ouvrir le contact', 'Open the contact page'))] };
  }
  if (any(query, ['laboratoire', 'lab', 'experiences interactives', 'experiments'])) return topicAnswer('lab', language);
  if (any(query, ['qui est armel', 'who is armel', 'qui es tu', 'who are you', 'ton parcours', 'son parcours', 'parcours', 'background', 'etudes', 'education', 'ou a t il etudie', 'where did he study'])) {
    return { title: 'Armel KI', text: getText(journeyProfile.short, language), links: topicAnswer('journey', language).links };
  }
  const contextualProject = projectsById[previousProject ?? currentProject];
  const followup = query.startsWith('et ') || query.startsWith('and ') || any(query, ['ce projet', 'this project', 'dessus', 'son role', 'sa contribution']);
  const shortPrompt = ['code', 'github', 'role', 'contribution', 'demo', 'architecture', 'technologies', 'stack', 'video', 'export', 'xlsx', 'excel'].includes(query);
  if (contextualProject && intent !== 'overview' && (followup || shortPrompt)) return projectAnswer(contextualProject, intent, language);
  if (intent === 'try' || any(query, ['projets', 'projects', 'par ou commencer', 'where to start'])) return topicAnswer('demos', language);
  return {
    title: getText(word('Précise ta recherche', 'Narrow your question'), language),
    text: getText(word('Essaie le nom d’un projet, un lieu du parcours ou une expérience précise. Par exemple, « Que fait Ankata ? » ou « Comment essayer le quorum ? »', 'Try a project name, a place from the journey, or a specific experiment. For example, “What does Ankata do?” or “How can I try the quorum?”'), language),
    links: [link('/projets/', word('Voir l’index des projets', 'Browse all projects')), link('/parcours/', word('Voir le parcours', 'Open the journey'))],
  };
}
