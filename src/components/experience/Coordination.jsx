import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Pause, Play, RotateCcw } from 'lucide-react';
import { coordinate, crossingAgents, field, obstructions, positionsAt } from '../../world/coordination';
import { useLanguage } from '../../context/LanguageContext';

const glyph = { a: 'A', b: 'B', c: 'C' };
const anchors = new Map(crossingAgents.flatMap(agent => [[agent.start, { id: agent.id, end: false }], [agent.end, { id: agent.id, end: true }]]));

export default function Coordination() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const [blocked, setBlocked] = useState(obstructions);
  const [reversed, setOrder] = useState(false);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const plan = useMemo(() => coordinate(reversed ? [...crossingAgents].reverse() : crossingAgents, blocked), [blocked, reversed]);
  const positions = new Map(positionsAt(plan, time).map(agent => [agent.cell, agent.id]));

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

  return (
    <section className="coordination terrain-shell" id="agents" aria-labelledby="agents-title">
      <div className="coordination-copy">
        <p className="display-kicker">{fr ? 'Expérience du laboratoire' : 'Lab experiment'}</p>
        <h2 id="agents-title">{fr ? 'Trois agents, un seul espace.' : 'Three agents, one shared space.'}</h2>
        <p>{fr ? 'Chaque agent doit atteindre son arrivée. Les cases et les passages sont réservés dans le temps pour éviter les collisions.' : 'Each agent must reach its destination. Cells and edges are reserved over time to prevent collisions.'}</p>
        <p>{fr ? 'Ajoute un obstacle ou change l’ordre de priorité et regarde le trajet se recalculer.' : 'Add an obstacle or change the priority order to see the routes update.'}</p>
        <label className="coordination-priority">{fr ? 'Ordre de priorité' : 'Priority order'}
          <select value={reversed ? 'reverse' : 'normal'} onChange={event => { setOrder(event.target.value === 'reverse'); restart(); }}><option value="normal">A → B → C</option><option value="reverse">C → B → A</option></select>
        </label>
        <p className="coordination-result" role="status">{plan.failed
          ? (fr ? `L’ordre actuel ne trouve pas de passage pour l’agent ${glyph[plan.failed]}.` : `The current order finds no route for agent ${glyph[plan.failed]}.`)
          : (fr ? `Arrivées planifiées en ${plan.duration} étapes.` : `All arrivals planned within ${plan.duration} steps.`)}</p>
      </div>
      <div>
        <div className="coordination-board" role="group" aria-label={fr ? 'Grille de coordination' : 'Coordination grid'}>
          {Array.from({ length: field.rows * field.columns }, (_, cell) => {
            const anchor = anchors.get(cell);
            const agent = positions.get(cell);
            const position = [Math.floor(cell / field.columns) + 1, cell % field.columns + 1].join(', ');
            if (anchor) return <span key={cell} role="img" className="coordination-cell is-anchor" data-agent={agent ?? anchor.id} data-goal={anchor.end} aria-label={`${anchor.end ? (fr ? 'Arrivée' : 'Arrival') : (fr ? 'Départ' : 'Start')} ${glyph[anchor.id]}`}>{agent ? glyph[agent] : anchor.end ? '◎' : glyph[anchor.id]}</span>;
            return <button key={cell} className="coordination-cell" type="button" aria-label={`${fr ? 'Case' : 'Cell'} ${position}`} aria-pressed={blocked.includes(cell)} data-agent={agent} onClick={() => {
              setBlocked(current => current.includes(cell) ? current.filter(item => item !== cell) : [...current, cell]);
              restart();
            }}>{agent ? glyph[agent] : ''}</button>;
          })}
        </div>
        <div className="coordination-controls">
          <button type="button" className="cross-button cross-button--primary" disabled={Boolean(plan.failed)} onClick={() => { if (time >= plan.duration) setTime(0); setPlaying(!(playing && time < plan.duration)); }}>
            {playing && time < plan.duration ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}{playing && time < plan.duration ? 'Pause' : (fr ? 'Jouer' : 'Play')}
          </button>
          <button type="button" className="cross-button cross-button--paper" disabled={time >= plan.duration} onClick={() => { setPlaying(false); setTime(time + 1); }}><ArrowRight aria-hidden="true" />{fr ? 'Avancer' : 'Step'}</button>
          <button type="button" className="cross-link" onClick={() => { setBlocked(obstructions); setOrder(false); restart(); }}><RotateCcw aria-hidden="true" />{fr ? 'Réinitialiser' : 'Reset'}</button>
          <span>{time}/{plan.duration}</span>
        </div>
      </div>
    </section>
  );
}
