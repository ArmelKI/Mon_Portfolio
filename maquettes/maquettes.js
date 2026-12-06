const modes = {
  traversees: {
    title: { fr: 'Traversées', en: 'Crossings' },
    origin: 'Burkina Faso ↔ France',
    intro: { fr: 'Des lieux qui m’ont formé aux systèmes que je construis.', en: 'From the places that shaped me to the systems I build.' },
    enter: { fr: 'Commencer la traversée', en: 'Begin the journey' },
    stations: [
      { title: 'Bobo-Dioulasso', fr: 'Classes préparatoires, ateliers avec le club de génie logiciel et engagement de terrain.', en: 'Preparatory classes, software engineering club workshops and community work.', link: '/#parcours' },
      { title: 'Chiba', fr: 'Représenter le Burkina Faso à l’Olympiade internationale de mathématiques en 2023.', en: 'Representing Burkina Faso at the International Mathematical Olympiad in 2023.', link: '/#parcours' },
      { title: 'Nancy', fr: 'Le cycle ingénieur à Télécom Nancy et les projets d’équipe, du jeu de stratégie à la prospection.', en: 'Engineering at Télécom Nancy and team projects, from a strategy game to a prospecting tool.', link: '/#civilisation' },
      { title: 'Schiltigheim', fr: 'L’alternance en IA et Smart Ops chez Sopra Steria Next.', en: 'The AI and Smart Ops apprenticeship at Sopra Steria Next.', link: '/#parcours' },
    ],
  },
  interferences: {
    title: { fr: 'Interférences', en: 'Interference' },
    origin: 'Armel KI · Prototype Lab',
    intro: { fr: 'Quatre systèmes à explorer, de la règle métier à l’intelligence artificielle.', en: 'Explore four systems, from business rules to artificial intelligence.' },
    enter: { fr: 'Explorer le laboratoire', en: 'Explore the lab' },
    stations: [
      { title: 'AxiNafa', fr: 'Classer une opération et comprendre l’effet sur le carnet.', en: 'Classify a transaction and see its effect on the ledger.', link: '/#atelier-axinafa-ai' },
      { title: 'Fas’Opport', fr: 'Comprendre les critères qui rapprochent une activité et un avis de marché.', en: 'See how a business sector and location help match a contract notice.', link: '/#fasopport' },
      { title: 'AXIANE Care', fr: 'Essayer la prise de rendez-vous d’un cabinet fictif.', en: 'Try booking an appointment at a fictional practice.', link: 'https://armelki.github.io/Mon_Portfolio/axiane-care/' },
      { title: 'Les Incivilisés', fr: 'Modifier un plateau et calculer un trajet sur la grille.', en: 'Edit a board and find a route across the grid.', link: '/#atelier-civilisation' },
    ],
  },
  correspondances: {
    title: { fr: 'Correspondances', en: 'Correspondences' },
    origin: 'Armel Stéphane Novak KI',
    intro: { fr: 'Une collection de projets, de lieux et de traces de travail.', en: 'A collection of projects, places and evidence of the work.' },
    enter: { fr: 'Ouvrir les dossiers', en: 'Open the archive' },
    stations: [
      { title: 'Faso Pratique', fr: 'Chercher un service de proximité et emporter un guide hors ligne.', en: 'Search for a local service and save a guide for offline use.', link: '/#faso-pratique' },
      { title: 'Les Incivilisés', fr: 'Un jeu de stratégie en C et un travail d’équipe autour du moteur.', en: 'A C strategy game and collaborative work on its engine.', link: '/#civilisation' },
      { title: 'Le Tiekson', fr: 'Parcourir la carte d’un restaurant à Bobo-Dioulasso.', en: 'Browse the menu of a restaurant in Bobo-Dioulasso.', link: 'https://letiekson.com/carte' },
      { title: 'AXIANE Care', fr: 'Relier réservation de démonstration et logiciel métier.', en: 'Connect demo appointment booking with business software.', link: '/#axiane-cabinets' },
    ],
  },
};

const proposal = document.getElementById('proposal');
const stage = document.getElementById('scene');
const label = document.getElementById('label');
const title = document.getElementById('title');
const lede = document.getElementById('lede');
const enter = document.getElementById('enter');
const direct = document.getElementById('direct');
const controls = document.getElementById('stations');
const note = document.getElementById('station-note');
const audioControl = document.getElementById('sound');
const languageControl = document.getElementById('language');
const reset = document.getElementById('reset');
let name = Object.hasOwn(modes, location.hash.slice(1)) ? location.hash.slice(1) : 'traversees';
let language = 'fr';
let selected = -1;
let viewport = null;
let audioContext = null;
let audible = false;

function chime(index) {
  if (!audible || !audioContext || audioContext.state !== 'running') return;
  const now = audioContext.currentTime;
  const note = audioContext.createOscillator();
  const level = audioContext.createGain();
  note.type = 'sine';
  note.frequency.value = [196, 247, 293.7, 329.6][Math.max(0, index)];
  level.gain.setValueAtTime(.001, now);
  level.gain.exponentialRampToValueAtTime(.065, now + .035);
  level.gain.exponentialRampToValueAtTime(.001, now + .62);
  note.connect(level);
  level.connect(audioContext.destination);
  note.start(now);
  note.stop(now + .65);
}

async function toggleSound() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  try {
    if (!audioContext) audioContext = new Audio();
    if (!audible) await audioContext.resume();
    else await audioContext.suspend();
    audible = audioContext.state === 'running';
    audioControl.setAttribute('aria-pressed', String(audible));
    chime(selected);
  } catch {
    audioControl.disabled = true;
  }
}

function render() {
  const mode = modes[name];
  const station = mode.stations[selected];
  proposal.dataset.direction = name;
  document.documentElement.lang = language;
  label.textContent = station ? mode.title[language] : mode.origin;
  title.textContent = station?.title ?? mode.title[language];
  lede.textContent = station?.[language] ?? mode.intro[language];
  direct.firstChild.nodeValue = station ? (language === 'fr' ? 'Ouvrir le dossier ' : 'Open this project ') : (language === 'fr' ? 'Accès direct aux projets ' : 'Go straight to the projects ');
  direct.href = station?.link ?? '/#projets';
  enter.firstChild.nodeValue = station ? (language === 'fr' ? 'Étape suivante ' : 'Next stop ') : mode.enter[language] + ' ';
  audioControl.textContent = language === 'fr' ? 'Son' : 'Sound';
  languageControl.textContent = language === 'fr' ? 'EN' : 'FR';
  languageControl.lang = language === 'fr' ? 'en' : 'fr';
  reset.textContent = language === 'fr' ? 'Revenir à la vue d’ensemble' : 'Return to the overview';
  controls.setAttribute('aria-label', language === 'fr' ? 'Stations de l’expérience' : 'Experience stops');
  note.textContent = station ? '' : (language === 'fr' ? 'Glisse pour faire tourner la scène, ou choisis une station.' : 'Drag to rotate the scene or pick a stop.');
  const buttons = [...controls.querySelectorAll('button')];
  for (const [index, item] of mode.stations.entries()) {
    const button = buttons[index];
    button.textContent = item.title;
    button.setAttribute('aria-pressed', String(selected === index));
  }
  for (const button of document.querySelectorAll('.alternatives button')) {
    button.textContent = modes[button.dataset.mode].title[language];
    button.setAttribute('aria-pressed', String(button.dataset.mode === name));
  }
}

function focus(index) {
  selected = index;
  viewport?.focus(index);
  render();
  chime(index);
}

function change(mode) {
  name = mode;
  selected = -1;
  viewport?.show(mode);
  render();
}

for (let index = 0; index < 4; index += 1) {
  const button = document.createElement('button');
  button.type = 'button';
  button.addEventListener('click', () => focus(index));
  controls.append(button);
}
for (const button of document.querySelectorAll('.alternatives button')) {
  button.addEventListener('click', () => {
    history.replaceState(null, '', '#' + button.dataset.mode);
    change(button.dataset.mode);
  });
}
enter.addEventListener('click', () => focus((selected + 1) % modes[name].stations.length));
reset.addEventListener('click', () => focus(-1));
audioControl.addEventListener('click', toggleSound);
languageControl.addEventListener('click', () => { language = language === 'fr' ? 'en' : 'fr'; render(); });
render();

if (document.createElement('canvas').getContext('webgl2') && !navigator.connection?.saveData) {
  import('../src/world/viewport.js').then(({ createViewport }) => {
    viewport = createViewport(stage, focus, { reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches });
    viewport.show(name);
    viewport.focus(selected);
  }).catch(() => { stage.dataset.webgl = 'unavailable'; });
}
