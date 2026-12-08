import { useRef, useState, useSyncExternalStore } from 'react';
import { ArrowUpRight, CalendarDays, CirclePlay, ClipboardList, Plus, RotateCcw } from 'lucide-react';
import { useClientReady } from '../../useBrowserState';
import { initialMilestones, readMilestones, tnsDossiers, tnsStatuses } from '../../data/tns-scenario';
import './tns-opening.css';

const storageKey = 'tns-milestones-v1';
const readInitial = () => null;
const subscribeToMount = () => () => {};
const statuses = Object.entries(tnsStatuses);

function readSession() {
  try { return sessionStorage.getItem(storageKey); }
  catch { return null; }
}

export default function TnsOpening({ project, language }) {
  const fr = language === 'fr';
  const ready = useClientReady();
  const snapshot = useSyncExternalStore(subscribeToMount, readSession, readInitial);
  const [stored, setStored] = useState(null);
  const [dossier, setDossier] = useState('horizon');
  const [selectedId, setSelectedId] = useState('pilot');
  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState('');
  const nameInput = useRef(null);
  const moveInput = useRef(null);
  const milestones = stored ?? readMilestones(snapshot);
  const cards = milestones.filter(item => item.dossier === dossier);
  const selected = cards.find(item => item.id === selectedId) ?? cards[0];
  const dateFormat = new Intl.DateTimeFormat(fr ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
  const guidance = selected
    ? (fr ? 'Choisis une carte, puis son statut. Tes changements restent dans cet onglet.' : 'Pick a card, then choose its status. Your changes stay in this tab.')
    : (fr ? 'Ce dossier attend son premier jalon.' : 'This client file is ready for its first milestone.');

  function save(next) {
    setStored(next);
    try { sessionStorage.setItem(storageKey, JSON.stringify(next)); }
    catch { /* The board remains usable during this visit. */ }
  }

  function move(id, status) {
    const item = cards.find(card => card.id === id);
    if (!item || !Object.hasOwn(tnsStatuses, status) || item.status === status) return;
    save(milestones.map(card => card.id === id ? { ...card, status } : card));
    setSelectedId(id);
    setMessage(`${item.title[language]} · ${tnsStatuses[status][language]}`);
  }

  function add(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = form.get('title').trim();
    if (!name) {
      nameInput.current.setCustomValidity(fr ? 'Saisis un nom de jalon.' : 'Enter a milestone name.');
      nameInput.current.reportValidity();
      return;
    }
    const card = { id: crypto.randomUUID(), dossier, date: form.get('deadline'), status: 'upcoming', title: { fr: name, en: name } };
    save([...milestones, card]);
    setAdding(false);
    setSelectedId(card.id);
    setMessage(fr ? `Jalon créé · ${name}` : `Milestone created · ${name}`);
    requestAnimationFrame(() => moveInput.current?.focus());
  }

  function reset() {
    save(initialMilestones);
    setDossier('horizon');
    setSelectedId('pilot');
    setAdding(false);
    setMessage(fr ? 'Scénario réinitialisé.' : 'Scenario reset.');
  }

  return <section className="case-opening kanban-opening" aria-labelledby="kanban-opening-title">
    <header className="kanban-copy">
      <p className="case-opening-label"><ClipboardList size={17} aria-hidden="true" />{fr ? 'Projet d’équipe · Télécom Nancy' : 'Team project · Télécom Nancy'}</p>
      <h1 id="kanban-opening-title">{project.title[language]}</h1>
      <p>{fr ? 'Après le rendez-vous client, l’équipe doit passer de la discussion au travail à faire. Ouvre un dossier, ajoute une échéance et fais-la avancer.'
        : 'After meeting a client, the team needs to turn the conversation into action. Open a file, add a deadline and move it forward.'}</p>
    </header>
    <section className="kanban-desk" id="jalon" aria-labelledby="kanban-dossier-title">
      <div className="kanban-desk-header">
        <div><p>{fr ? 'Essai dans le navigateur · Données fictives' : 'Browser trial · Fictional data'}</p><h2 id="kanban-dossier-title">{tnsDossiers[dossier].project[language]}</h2></div>
        <button type="button" className="kanban-reset" disabled={!ready} onClick={reset} aria-label={fr ? 'Réinitialiser le scénario' : 'Reset the scenario'}><RotateCcw size={19} aria-hidden="true" /></button>
      </div>
      <div className="tns-toolbar">
        <label>{fr ? 'Dossier client' : 'Client file'}
          <select value={dossier} disabled={!ready} onChange={event => {
            setDossier(event.target.value);
            setSelectedId(null);
            setMessage('');
          }}>
            {Object.entries(tnsDossiers).map(([id, entry]) => <option value={id} key={id}>{entry.client}</option>)}
          </select>
        </label>
        <button type="button" className="tns-add" aria-expanded={adding} aria-controls="tns-add-milestone" disabled={!ready} onClick={() => {
          setAdding(!adding);
          if (!adding) requestAnimationFrame(() => nameInput.current?.focus());
        }}><Plus size={16} aria-hidden="true" />{fr ? 'Nouveau jalon' : 'New milestone'}</button>
      </div>
      <form className="tns-add-form" id="tns-add-milestone" hidden={!adding} onSubmit={add}>
        <label>{fr ? 'Nom du jalon' : 'Milestone name'}
          <input ref={nameInput} name="title" maxLength={96} required onInput={event => event.currentTarget.setCustomValidity('')} />
        </label>
        <label>{fr ? 'Date de fin' : 'Due date'}<input type="date" name="deadline" required max="9999-12-31" /></label>
        <button type="submit" className="tns-add">{fr ? 'Ajouter au tableau' : 'Add to board'}</button>
      </form>
      {selected && <label className="tns-move">
        <span><strong>{fr ? 'Déplacer' : 'Move'}</strong> · {selected.title[language]}</span>
        <select ref={moveInput} value={selected.status} disabled={!ready} onChange={event => move(selected.id, event.target.value)}>
          {statuses.map(([id, label]) => <option key={id} value={id}>{label[language]}</option>)}
        </select>
      </label>}
      <div className="tns-lanes">
        {statuses.map(([status, label]) => {
          const lane = cards.filter(item => item.status === status);
          return <section className="tns-lane" key={status} data-status={status} onDragOver={event => event.preventDefault()} onDrop={event => {
            event.preventDefault();
            move(event.dataTransfer.getData('text/plain'), status);
          }}>
            <h3>{label[language]} <span>{lane.length}</span></h3>
            <ul role="list">
              {lane.map(item => <li key={item.id}>
                <button className="tns-card" type="button" disabled={!ready} draggable={ready}
                  aria-pressed={selected?.id === item.id} onClick={() => { setSelectedId(item.id); setMessage(''); }}
                  onDragStart={event => event.dataTransfer.setData('text/plain', item.id)}>
                  <strong>{item.title[language]}</strong>
                  <time dateTime={item.date}><CalendarDays size={13} aria-hidden="true" />{dateFormat.format(new Date(item.date))}</time>
                </button>
              </li>)}
            </ul>
          </section>;
        })}
      </div>
      <p className="tns-board-status" role="status">{message || guidance}</p>
      <div className="kanban-links">
        <a className="case-opening-action" href={project.demoUrl} target="_blank" rel="noreferrer">{fr ? 'Ouvrir la démo Flask' : 'Open the Flask demo'}<ArrowUpRight size={17} aria-hidden="true" /></a>
        <a className="cross-link" href="#video"><CirclePlay size={16} aria-hidden="true" />{fr ? 'Voir le Kanban en vidéo' : 'Watch the Kanban walkthrough'}</a>
      </div>
      <p>{fr ? 'La version Flask peut prendre un moment à démarrer après une période sans visite.' : 'The Flask demo may take a moment to start after a period without visits.'}</p>
    </section>
  </section>;
}
