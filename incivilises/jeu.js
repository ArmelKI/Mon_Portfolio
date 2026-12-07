const canvas = document.getElementById('canvas');
const status = document.getElementById('status');
const launch = document.getElementById('load');
const area = document.getElementById('play-area');
const units = document.getElementById('units');
const choices = document.getElementById('choices');
for (let choice = 0; choice < 10; choice++) {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.action = String(choice + 15);
  button.textContent = String(choice);
  choices.append(button);
}

function showError() {
  launch.disabled = false;
  launch.textContent = 'Réessayer';
  status.textContent = 'Le jeu n’a pas pu démarrer. Recharge la page pour réessayer.';
  launch.onclick = () => location.reload();
}

let ready = false;

window.Module = {
  canvas,
  onAbort: showError,
  onGameState(view, turn) {
    ready = true;
    const labels = ['Menu du jeu. Appuie sur Entrée pour commencer.', 'Options', 'Règles', 'Historique', `Tour ${turn}`, 'Recherche', 'Production de la ville', 'Fin de partie'];
    units.hidden = view !== 4;
    choices.hidden = view !== 5 && view !== 6;
    status.dataset.turn = view === 4 ? String(turn) : '';
    status.textContent = labels[view];
    launch.hidden = true;
  },
  onExit() {
    if (!ready) { showError(); return; }
    launch.hidden = false;
    launch.disabled = false;
    launch.textContent = 'Relancer le jeu';
    launch.onclick = () => location.reload();
    status.dataset.turn = '';
    status.textContent = 'Partie terminée.';
  },
  setStatus(message) {
    if (message) status.textContent = 'Chargement du moteur et des sprites…';
  },
};

launch.onclick = () => {
  launch.disabled = true;
  area.hidden = false;
  status.textContent = 'Chargement du moteur et des sprites…';
  const script = document.createElement('script');
  script.src = './incivilises.js';
  script.onerror = showError;
  document.body.append(script);
  canvas.focus({ preventScroll: true });
};

area.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (!button || launch.disabled && !launch.hidden) return;
  window.Module._civ_control?.(Number(button.dataset.action));
});

const zoom = document.getElementById('zoom');
const board = document.getElementById('board');
zoom.onclick = () => {
  const active = zoom.getAttribute('aria-pressed') !== 'true';
  zoom.setAttribute('aria-pressed', String(active));
  zoom.textContent = active ? 'Afficher le plateau entier' : 'Agrandir le plateau';
  board.dataset.zoom = String(active);
  board.scrollLeft = active ? (board.scrollWidth - board.clientWidth) / 3 : 0;
};
