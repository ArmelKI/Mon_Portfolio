import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Pause, Play, RotateCcw } from 'lucide-react';
import { compareOrders, coordinationScenarios, field, movesAt } from '../../world/coordination';
import { useLanguage } from '../../context/LanguageContext';
import { useLocationSearch } from '../../useBrowserState';
import './coordination.css';

const glyph = { a: 'A', b: 'B', c: 'C' };
const scenarioLabels = {
  crossing: { fr: 'Le carrefour', en: 'The crossing' },
  junction: { fr: 'Le passage étroit', en: 'The narrow passage' },
};
const moveLabels = {
  fr: { start: 'Au départ', arrived: 'Arrivé', wait: 'Attend', move: 'En mouvement', blocked: 'Bloqué', unplanned: 'Sans plan' },
  en: { start: 'At start', arrived: 'Arrived', wait: 'Waiting', move: 'Moving', blocked: 'Blocked', unplanned: 'Unscheduled' },
};
const cells = Array.from({ length: field.rows * field.columns }, (_, cell) => cell);
const labelOrder = order => Array.from(order, id => glyph[id]).join(' → ');
const location = cell => [Math.floor(cell / field.columns) + 1, cell % field.columns + 1].join(', ');
const point = cell => [cell % field.columns + .5, Math.floor(cell / field.columns) + .5];

function Routes({ plan, time }) {
  return <svg className="coordination-routes" viewBox="0 0 7 7" aria-hidden="true">
    {plan.paths.map(({ id, cells }) => <g key={id} data-agent={id}>
      <polyline className="coordination-route-ahead" points={cells.map(point).join(' ')} />
      {time > 0 && <polyline className="coordination-route-done" points={cells.slice(0, time + 1).map(point).join(' ')} />}
    </g>)}
  </svg>;
}

export default function Coordination() {
  const params = new URLSearchParams(useLocationSearch());
  const initial = params.get('scenario') === 'passage' ? 'junction' : 'crossing';
  return <CoordinationStation key={initial} initial={initial} />;
}

function CoordinationStation({ initial }) {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const [scenarioId, setScenarioId] = useState(initial);
  const [setup, setSetup] = useState(coordinationScenarios[initial]);
  const [order, setOrder] = useState('abc');
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [selected, select] = useState(null);
  const [focusCell, setFocusCell] = useState(coordinationScenarios[initial].agents[0].start);
  const suppressClick = useRef(false);
  const { agents, blocked } = setup;
  const anchors = new Map(agents.flatMap(agent => [[agent.start, { id: agent.id, side: 'start' }], [agent.end, { id: agent.id, side: 'end' }]]));
  const options = useMemo(() => compareOrders(agents, blocked), [agents, blocked]);
  const plan = options.find(option => option.order === order).plan;
  const validOrders = options.filter(option => !option.plan.failed);
  const moves = plan.failed
    ? agents.map(agent => ({ id: agent.id, cell: agent.start, state: agent.id === plan.failed ? 'blocked' : 'unplanned' }))
    : movesAt(plan, time);
  const waiting = moves.filter(move => move.state === 'wait').map(move => glyph[move.id]);
  const isPlaying = playing && time < plan.duration;
  const steps = length => fr ? length + ' pas' : length + (length === 1 ? ' step' : ' steps');
  const blockedByCenter = setup === coordinationScenarios.junction && order.startsWith('a');
  const activeAnchor = anchors.get(selected);
  const scenarioNote = setup !== coordinationScenarios[scenarioId]
    ? (fr ? 'La grille a été modifiée. Les six ordres sont recalculés sur cette version.' : 'The grid has changed. All six orders are recalculated for this layout.')
    : scenarioId === 'crossing'
      ? (fr ? 'Au carrefour, deux agents se disputent la même case. Qui cède le passage ?' : 'At the crossing, two agents need the same cell. Who yields?')
      : (fr ? 'A termine au centre. Essaie différents ordres pour dégager le passage.' : 'A stops in the middle. Try different orders to clear the passage.');

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setTimeout(() => setTime(current => current + 1), 580);
    return () => clearTimeout(timer);
  }, [time, isPlaying]);

  function restart() {
    setTime(0);
    setPlaying(false);
  }

  function loadScenario(next) {
    setScenarioId(next);
    setSetup(coordinationScenarios[next]);
    setOrder('abc');
    select(null);
    setFocusCell(coordinationScenarios[next].agents[0].start);
    restart();
  }

  function jumpTo(next) {
    setTime(next);
    setPlaying(false);
  }

  function moveAnchor(from, to) {
    if (anchors.has(to) || blocked.includes(to)) return;
    const { id, side } = anchors.get(from);
    setSetup({ ...setup, agents: agents.map(agent => agent.id === id ? { ...agent, [side]: to } : agent) });
    select(null);
    restart();
  }

  function releaseAnchor(event, from) {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const { clientX, clientY } = event;
    const destination = document.elementFromPoint(clientX, clientY)?.closest('[data-coordination-cell]');
    const next = destination ? Number(destination.dataset.coordinationCell) : null;
    if (next === from) return;
    suppressClick.current = true;
    if (next !== null) moveAnchor(from, next);
  }

  function activateCell(cell) {
    if (anchors.has(cell)) {
      select(selected === cell ? null : cell);
    } else if (selected !== null) {
      moveAnchor(selected, cell);
    } else {
      const walls = blocked.includes(cell) ? blocked.filter(item => item !== cell) : [...blocked, cell];
      setSetup({ ...setup, blocked: walls });
      restart();
    }
  }

  function focusNeighbour(event) {
    if (event.key === 'Escape') {
      select(null);
      return;
    }
    const current = Number(event.target.dataset.coordinationCell);
    if (!Number.isInteger(current)) return;
    const column = current % field.columns;
    const row = Math.floor(current / field.columns);
    const offsets = {
      ArrowLeft: column > 0 ? -1 : 0,
      ArrowRight: column < field.columns - 1 ? 1 : 0,
      ArrowUp: row > 0 ? -field.columns : 0,
      ArrowDown: row < field.rows - 1 ? field.columns : 0,
    };
    if (!Object.hasOwn(offsets, event.key)) return;
    event.preventDefault();
    event.currentTarget.querySelector('[data-coordination-cell="' + (current + offsets[event.key]) + '"]')?.focus();
  }

  return <section className="coordination terrain-shell" id="agents" aria-labelledby="agents-title">
    <div className="coordination-copy">
      <h2 id="agents-title">{fr ? 'Trois agents, un seul espace.' : 'Three agents, one shared space.'}</h2>
      <p>{fr ? 'Dans cette simulation, chaque agent garde sa case une fois arrivé. Change la priorité et observe qui attend, qui passe et qui se retrouve bloqué.' : 'In this simulation, each agent holds its cell after arriving. Change the priority and see who waits, who gets through and who gets stuck.'}</p>
      <div className="coordination-scenarios" role="group" aria-label={fr ? 'Scénario de circulation' : 'Traffic scenario'}>
        {Object.entries(scenarioLabels).map(([id, label]) => <button key={id} type="button" aria-pressed={scenarioId === id}
          onClick={() => loadScenario(id)}>{label[language]}</button>)}
      </div>
      <p className="coordination-scenario-note">{scenarioNote}</p>
      <a className="cross-link coordination-jump" href="#agents-priorites">{fr ? 'Comparer les priorités' : 'Compare priorities'}<ArrowDown size={16} aria-hidden="true" /></a>
    </div>

    <div className="coordination-console" id="agents-grille">
      <div className="coordination-board" role="group" aria-label={fr ? 'Grille de coordination' : 'Coordination grid'}
        aria-describedby="coordination-grid-help" onKeyDown={focusNeighbour} onPointerDownCapture={() => { suppressClick.current = false; }}
        onClickCapture={event => {
          if (!event.detail || !suppressClick.current) return;
          suppressClick.current = false;
          event.stopPropagation();
        }}>
        {cells.map(cell => {
          const anchor = anchors.get(cell);
          const isGoal = anchor?.side === 'end';
          const label = anchor ? (isGoal ? (fr ? 'Arrivée' : 'Arrival') : (fr ? 'Départ' : 'Start')) + ' ' + glyph[anchor.id] + ' · '
            : (fr ? 'Case ' : 'Cell ');
          return <button key={cell} type="button" data-coordination-cell={cell} className={'coordination-cell' + (anchor ? ' is-anchor' : '')}
            data-agent={anchor?.id} data-goal={anchor ? isGoal : undefined}
            data-bottleneck={blockedByCenter && isGoal && anchor.id === 'a' ? true : undefined} tabIndex={focusCell === cell ? 0 : -1}
            onFocus={() => setFocusCell(cell)} aria-label={label + location(cell)} aria-pressed={anchor ? selected === cell : blocked.includes(cell)}
            onPointerDown={anchor ? event => { if (event.isPrimary && event.button === 0) event.currentTarget.setPointerCapture(event.pointerId); } : undefined}
            onPointerUp={anchor ? event => releaseAnchor(event, cell) : undefined} onClick={() => activateCell(cell)}>
            {anchor && glyph[anchor.id]}
          </button>;
        })}
        <Routes plan={plan} time={time} />
        <div className="coordination-pieces" aria-hidden="true">
          {moves.map(({ id, cell, state }) => <span key={id} className="coordination-piece" data-piece={id} data-state={state}
            style={{ left: point(cell)[0] / field.columns * 100 + '%', top: point(cell)[1] / field.rows * 100 + '%' }}>{glyph[id]}</span>)}
        </div>
      </div>
      <p id="coordination-grid-help" className="coordination-grid-help">{activeAnchor
        ? (fr ? 'Repère ' + glyph[activeAnchor.id] + ' sélectionné. Choisis une case libre.' : 'Marker ' + glyph[activeAnchor.id] + ' selected. Choose an empty cell.')
        : (fr ? 'Déplace un repère ou sélectionne une case pour changer un obstacle. Les flèches déplacent le focus dans la grille.'
          : 'Drag a marker or select a cell to change an obstacle. The arrow keys move focus around the grid.')}</p>

      <div className="coordination-controls">
        <button type="button" className="cross-button cross-button--primary" disabled={Boolean(plan.failed)} onClick={() => {
          if (time >= plan.duration) setTime(0);
          setPlaying(!isPlaying);
        }}>
          {isPlaying ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}{isPlaying ? 'Pause' : (fr ? 'Jouer' : 'Play')}
        </button>
        <button type="button" className="cross-button cross-button--paper" disabled={time === 0}
          aria-label={fr ? 'Reculer d’un pas' : 'Step back'} onClick={() => jumpTo(time - 1)}><ArrowLeft aria-hidden="true" /></button>
        <button type="button" className="cross-button cross-button--paper" disabled={time >= plan.duration}
          aria-label={fr ? 'Avancer' : 'Step'} onClick={() => jumpTo(time + 1)}><ArrowRight aria-hidden="true" /></button>
        <button type="button" className="cross-link" onClick={() => loadScenario(scenarioId)}><RotateCcw aria-hidden="true" />{fr ? 'Réinitialiser' : 'Reset'}</button>
        <span>{time}/{plan.duration}</span>
      </div>
      {!plan.failed && <label className="coordination-timeline">
        {fr ? 'Inspecter un pas' : 'Inspect a step'}
        <input type="range" min="0" max={plan.duration} value={time} aria-valuetext={fr ? 'Pas ' + time + ' sur ' + plan.duration : 'Step ' + time + ' of ' + plan.duration}
          onChange={event => jumpTo(Number(event.target.value))} />
      </label>}
      <ul className="coordination-moves" aria-label={fr ? 'État des agents' : 'Agent status'}>
        {[...moves].sort((a, b) => a.id.localeCompare(b.id)).map(move => <li key={move.id} data-agent={move.id} data-state={move.state}>
          <strong>{glyph[move.id]}</strong><span>{moveLabels[language][move.state]}</span><small>{location(move.cell)}</small>
        </li>)}
      </ul>
      {waiting.length > 0 && <p className="coordination-wait">{fr ? 'En attente à ce pas · ' : 'Waiting on this step · '}{waiting.join(', ')}</p>}
    </div>

    <div className="coordination-orders" id="agents-priorites">
      <h3>{fr ? 'Qui part avec la priorité ?' : 'Who gets priority?'}</h3>
      <p>{fr
        ? validOrders.length + (validOrders.length === 1 ? ' ordre sur 6 trouve un passage.' : ' ordres sur 6 trouvent un passage.')
        : validOrders.length + ' of 6 orders find a route.'}</p>
      <div className="coordination-order-list" role="group" aria-label={fr ? 'Ordre de priorité' : 'Priority order'}>
        {options.map(option => <button key={option.order} type="button" data-order={option.order} aria-pressed={option.order === order}
          onClick={() => { setOrder(option.order); restart(); }}>
          <strong>{labelOrder(option.order)}</strong>
          <span>{option.plan.failed ? (fr ? 'Bloqué · ' : 'Blocked · ') + glyph[option.plan.failed] : steps(option.plan.duration)}</span>
        </button>)}
      </div>
      <p className="coordination-result" role="status">{plan.failed
        ? (fr ? 'Aucun trajet trouvé pour ' + glyph[plan.failed] + ' avec cet ordre.' : 'No route found for ' + glyph[plan.failed] + ' in this order.')
        : (fr ? 'Toutes les arrivées sont planifiées en ' + steps(plan.duration) + '.' : 'All arrivals are scheduled within ' + steps(plan.duration) + '.')}</p>
      {blockedByCenter && <p className="coordination-explanation">{fr
        ? 'A réserve le centre dès son arrivée au pas 3. Les autres agents ont besoin de cette case pour traverser.'
        : 'A holds the centre after arriving on step 3. The other agents need that cell to cross.'}</p>}
      <a className="cross-link coordination-return" href="#agents-grille">{fr ? 'Revenir à la grille' : 'Back to the grid'}<ArrowUp size={16} aria-hidden="true" /></a>
      <details className="coordination-method">
        <summary>{fr ? 'Comment les trajets sont calculés' : 'How routes are calculated'}</summary>
        <p>{fr ? 'Une recherche en largeur explore les couples case et instant jusqu’à 64 pas. Le moteur réserve les cases et les traversées des agents déjà planifiés. Le résultat dépend de l’ordre choisi et de cet horizon.' : 'Breadth-first search explores cell and time pairs up to 64 steps. The solver reserves cells and traversals for agents already scheduled. The result depends on the chosen order and that horizon.'}</p>
      </details>
    </div>
  </section>;
}
