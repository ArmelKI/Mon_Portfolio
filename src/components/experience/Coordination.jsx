import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Pause, Play, RotateCcw } from 'lucide-react';
import { coordinate, crossingAgents, field, obstructions, positionsAt } from '../../world/coordination';
import { useLanguage } from '../../context/LanguageContext';

const glyph = { a: 'A', b: 'B', c: 'C' };
export default function Coordination() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const [blocked, setBlocked] = useState(obstructions);
  const [reversed, setOrder] = useState(false);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [agents, setAgents] = useState(crossingAgents);
  const [selected, select] = useState(null);
  const suppressClick = useRef(false);
  const anchors = new Map(agents.flatMap(agent => [[agent.start, { id: agent.id, side: 'start' }], [agent.end, { id: agent.id, side: 'end' }]]));
  const plan = useMemo(() => coordinate(reversed ? [...agents].reverse() : agents, blocked), [agents, blocked, reversed]);
  const positions = positionsAt(plan, time);

  useEffect(() => {
    if (!playing) return;
    if (time >= plan.duration) return;
    const timer = setTimeout(() => setTime(time + 1), 550);
    return () => clearTimeout(timer);
  }, [time, playing, plan.duration]);

  function restart() {
    setTime(0);
    setPlaying(false);
  }

  function moveAnchor(from, to) {
    if (anchors.has(to) || blocked.includes(to)) return;
    const { id, side } = anchors.get(from);
    setAgents(previous => previous.map(agent => agent.id === id ? { ...agent, [side]: to } : agent));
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

  return (
    <section className="coordination terrain-shell" id="agents" aria-labelledby="agents-title">
      <div className="coordination-copy">
        <p className="display-kicker">{fr ? 'Expérience du laboratoire' : 'Lab experiment'}</p>
        <h2 id="agents-title">{fr ? 'Trois agents, un seul espace.' : 'Three agents, one shared space.'}</h2>
        <p>{fr ? 'Chaque agent doit atteindre son arrivée. Les cases et les passages sont réservés dans le temps pour éviter les collisions.' : 'Each agent must reach its destination. Cells and edges are reserved over time to prevent collisions.'}</p>
        <p>{fr ? 'Déplace un départ ou une arrivée en le faisant glisser, ou sélectionne-le puis choisis une case libre. Sélectionne une case seule pour ajouter un obstacle.' : 'Drag a start or destination, or select it and then choose an empty cell. Select a cell on its own to add an obstacle.'}</p>
        <label className="coordination-priority">{fr ? 'Ordre de priorité' : 'Priority order'}
          <select value={reversed ? 'reverse' : 'normal'} onChange={event => { setOrder(event.target.value === 'reverse'); restart(); }}><option value="normal">A → B → C</option><option value="reverse">C → B → A</option></select>
        </label>
        <p className="coordination-result" role="status">{plan.failed
          ? (fr ? `L’ordre actuel ne trouve pas de passage pour l’agent ${glyph[plan.failed]}.` : `The current order finds no route for agent ${glyph[plan.failed]}.`)
          : (fr ? `Arrivées planifiées en ${plan.duration} étapes.` : `All arrivals planned within ${plan.duration} steps.`)}</p>
      </div>
      <div>
        <div className="coordination-board" role="group" aria-label={fr ? 'Grille de coordination' : 'Coordination grid'}
          onKeyDown={event => { if (event.key === 'Escape') select(null); }}
          onPointerDownCapture={() => { suppressClick.current = false; }}
          onClickCapture={event => {
            if (!event.detail || !suppressClick.current) return;
            suppressClick.current = false;
            event.stopPropagation();
          }}>
          {Array.from({ length: field.rows * field.columns }, (_, cell) => {
            const anchor = anchors.get(cell);
            const position = [Math.floor(cell / field.columns) + 1, cell % field.columns + 1].join(', ');
            if (anchor) {
              const isGoal = anchor.side === 'end';
              const label = isGoal ? (fr ? 'Arrivée' : 'Arrival') : (fr ? 'Départ' : 'Start');
              return <button key={cell} type="button" className="coordination-cell is-anchor" data-coordination-cell={cell}
                data-agent={anchor.id} data-goal={isGoal} aria-pressed={selected === cell} aria-label={`${label} ${glyph[anchor.id]} · ${position}`}
                onPointerDown={event => {
                  if (event.isPrimary && event.button === 0) event.currentTarget.setPointerCapture(event.pointerId);
                }} onPointerUp={event => releaseAnchor(event, cell)}
                onClick={() => select(selected === cell ? null : cell)}>
                {isGoal ? '◎' : glyph[anchor.id]}
              </button>;
            }
            return <button key={cell} className="coordination-cell" type="button" data-coordination-cell={cell}
              aria-label={`${fr ? 'Case' : 'Cell'} ${position}`} aria-pressed={blocked.includes(cell)} onClick={() => {
              if (selected !== null) {
                moveAnchor(selected, cell);
                return;
              }
              setBlocked(current => current.includes(cell) ? current.filter(item => item !== cell) : [...current, cell]);
              restart();
            }} />;
          })}
          <div className="coordination-pieces" aria-hidden="true">
            {positions.map(({ id, cell }) => <span key={id} className="coordination-piece" data-piece={id}
              style={{ left: (cell % field.columns + .5) / field.columns * 100 + '%', top: (Math.floor(cell / field.columns) + .5) / field.rows * 100 + '%' }}>
              {glyph[id]}
            </span>)}
          </div>
        </div>
        <div className="coordination-controls">
          <button type="button" className="cross-button cross-button--primary" disabled={Boolean(plan.failed)} onClick={() => { if (time >= plan.duration) setTime(0); setPlaying(!(playing && time < plan.duration)); }}>
            {playing && time < plan.duration ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}{playing && time < plan.duration ? 'Pause' : (fr ? 'Jouer' : 'Play')}
          </button>
          <button type="button" className="cross-button cross-button--paper" disabled={time >= plan.duration} onClick={() => { setPlaying(false); setTime(time + 1); }}><ArrowRight aria-hidden="true" />{fr ? 'Avancer' : 'Step'}</button>
          <button type="button" className="cross-link" onClick={() => { setAgents(crossingAgents); select(null); setBlocked(obstructions); setOrder(false); restart(); }}><RotateCcw aria-hidden="true" />{fr ? 'Réinitialiser' : 'Reset'}</button>
          <span>{time}/{plan.duration}</span>
        </div>
      </div>
    </section>
  );
}
