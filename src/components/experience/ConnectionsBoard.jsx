import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowRight, Pause, Play, RotateCcw } from 'lucide-react';
import { componentScore, connectionTrace } from '../../world/connections';
import { useClientReady } from '../../useBrowserState';
import './connections-board.css';

const stationName = index => String.fromCharCode(65 + index);
const bounds = [[26, 454], [34, 252]];
const groupColors = ['#80f1d8', '#ffce88', '#a8bbff', '#ffa4c2', '#b6e686', '#d2adff', '#7edffc', '#ffc49e', '#e9dc91', '#ecd8ef'];

export default function ConnectionsBoard({ initialPoints, language, initialStep = 0, editable = false }) {
  const fr = language === 'fr';
  const ready = useClientReady();
  const [points, setPoints] = useState(initialPoints);
  const [step, setStep] = useState(initialStep);
  const [running, setRunning] = useState(false);
  const [selected, setSelected] = useState(0);
  const drag = useRef(null);
  const trace = connectionTrace(points);
  const last = trace.length - 1;
  const index = Math.min(step, last);
  const { groups, length, edge, joined, links } = trace[index];
  const complete = index === last;
  const connections = trace.slice(1, index + 1).filter(frame => frame.joined);
  const nextJoin = trace.findIndex((frame, position) => position > index && frame.joined);
  const number = new Intl.NumberFormat(fr ? 'fr-FR' : 'en-GB', { maximumFractionDigits: 1 });
  const edgeLabel = edge && `${stationName(edge.from)}–${stationName(edge.to)}`;

  useEffect(() => {
    if (!running || complete) return;
    const timer = setTimeout(() => setStep(index + 1), 690);
    return () => clearTimeout(timer);
  }, [running, complete, index]);

  function goTo(next) {
    setRunning(false);
    setStep(next);
  }

  function changePoint(id, x, y) {
    const point = [x, y].map((value, dimension) => {
      const [min, max] = bounds[dimension];
      return Math.max(min, Math.min(max, Math.round(value)));
    });
    setRunning(false);
    setPoints(previous => previous.map((entry, position) => position === id ? point : entry));
  }

  function startDrag(event, point) {
    if (!editable || event.button !== 0) return;
    const graph = event.currentTarget.ownerSVGElement;
    graph.setPointerCapture(event.pointerId);
    drag.current = { point, pointerId: event.pointerId };
    setSelected(point);
    setRunning(false);
  }

  function moveDrag(event) {
    if (!drag.current || drag.current.pointerId !== event.pointerId) return;
    const rect = event.currentTarget.getBoundingClientRect();
    changePoint(drag.current.point, (event.clientX - rect.left) / rect.width * 480, (event.clientY - rect.top) / rect.height * 280);
  }

  function endDrag(event) {
    if (drag.current?.pointerId === event.pointerId) drag.current = null;
  }

  const status = complete
    ? (fr ? `Réseau complet. ${edgeLabel} réunit les deux derniers groupes.` : `Network complete. ${edgeLabel} merges the last two groups.`)
    : edge ? (joined
      ? (fr ? `Liaison ${edgeLabel} retenue. Deux groupes fusionnent.` : `Connection ${edgeLabel} added. Two groups merge.`)
      : (fr ? `Paire ${edgeLabel} écartée. Les stations sont déjà dans le même groupe.` : `Pair ${edgeLabel} skipped. Both stations are already in the same group.`))
      : (fr ? 'Les stations sont séparées. Examine la paire la plus proche.' : 'The stations are separate. Check the closest pair.');

  return <div className="connections-board" data-attempt={index} data-groups={groups.length} data-joined={joined}>
    <dl className="connections-metrics">
      <div><dt>{fr ? 'Paires examinées' : 'Pairs checked'}</dt><dd>{index} / {last}</dd></div>
      <div><dt>{fr ? 'Liaisons retenues' : 'Connections added'}</dt><dd>{links}</dd></div>
      <div><dt>{fr ? 'Groupes' : 'Groups'}</dt><dd>{groups.length}</dd></div>
      <div><dt>{fr ? 'Longueur totale' : 'Total length'}</dt><dd>{number.format(length)}</dd></div>
    </dl>
    <svg viewBox="0 0 480 280" className="station-graph" data-editable={editable} aria-hidden="true"
      onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag} onLostPointerCapture={endDrag}>
      <path className="connections-grid" d="M20 50h440M20 100h440M20 150h440M20 200h440M20 250h440M40 20v240M90 20v240M140 20v240M190 20v240M240 20v240M290 20v240M340 20v240M390 20v240M440 20v240" />
      {connections.map(({ edge: wire }) => <line key={`${wire.from}-${wire.to}`} className="station-link"
        pathLength={1} x1={points[wire.from][0]} y1={points[wire.from][1]} x2={points[wire.to][0]} y2={points[wire.to][1]} />)}
      {edge && <line key={index} className="connections-probe" data-joined={joined} x1={points[edge.from][0]} y1={points[edge.from][1]}
        x2={points[edge.to][0]} y2={points[edge.to][1]} />}
      {points.map(([x, y], position) => {
        const group = groups.find(component => component.includes(position));
        return <g key={position} transform={`translate(${x} ${y})`} className="connections-station" data-station={stationName(position)}
          data-selected={editable && selected === position} style={{ '--station-color': groupColors[group[0]] }}>
          <circle className="connections-target" r="18" onPointerDown={event => startDrag(event, position)} />
          <circle className="connections-dot" r="8" />
          <text y="-15" textAnchor="middle">{stationName(position)}</text>
        </g>;
      })}
    </svg>
    <div className="connections-inspector">
      <p className="connections-status" role="status">{status}</p>
      <ul className="connections-groups" aria-label={fr ? 'Stations par groupe' : 'Stations by group'}>
        {groups.map(group => <li key={group[0]} style={{ '--station-color': groupColors[group[0]] }}>
          {group.map(stationName).join(' · ')}
        </li>)}
      </ul>
      <label className="connections-range"><span>{fr ? 'Paires à examiner' : 'Pairs to check'}</span>
        <input type="range" min="0" max={last} value={index} disabled={!ready}
          aria-valuetext={`${index} / ${last}`} onChange={event => goTo(Number(event.target.value))} />
      </label>
      <div className="connections-actions">
        <button type="button" className="cross-button" disabled={!ready || complete} onClick={() => goTo(index + 1)}>
          <ArrowRight size={17} aria-hidden="true" />{fr ? 'Une paire' : 'One pair'}
        </button>
        {editable && <button type="button" className="cross-button" disabled={!ready || nextJoin < 0} onClick={() => goTo(nextJoin)}>
          <ArrowDownRight size={17} aria-hidden="true" />{fr ? 'Une liaison' : 'One connection'}
        </button>}
        <button type="button" className="cross-button" disabled={!ready} onClick={() => {
          if (complete) setStep(0);
          setRunning(!(running && !complete));
        }}>{running && !complete ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
          {running && !complete ? 'Pause' : complete ? (fr ? 'Relancer' : 'Replay') : (fr ? 'Lancer' : 'Run')}
        </button>
        <button type="button" className="cross-button" disabled={!ready} onClick={() => {
          goTo(0);
          setSelected(0);
          setPoints(initialPoints);
        }}><RotateCcw size={17} aria-hidden="true" />{fr ? 'Réinitialiser' : 'Reset'}</button>
      </div>
      <p className="connections-score">
        {fr ? 'Produit des tailles des trois plus grands groupes' : 'Product of the three largest group sizes'} <strong>{number.format(componentScore(groups))}</strong>
        {complete && <span>{fr ? 'Produit des abscisses de la dernière liaison' : 'Product of the final connection’s x-coordinates'} <strong>{number.format(points[edge.from][0] * points[edge.to][0])}</strong></span>}
      </p>
      {editable && <details className="connections-editor">
        <summary>{fr ? 'Déplacer une station' : 'Move a station'}</summary>
        <label>Station <select value={selected} disabled={!ready} onChange={event => setSelected(Number(event.target.value))}>
          {points.map((_, position) => <option key={position} value={position}>{stationName(position)}</option>)}
        </select></label>
        {bounds.map(([min, max], dimension) => <label key={dimension}>
          {dimension === 0 ? (fr ? 'Position horizontale' : 'Horizontal position') : (fr ? 'Position verticale' : 'Vertical position')}
          <input type="range" min={min} max={max} value={points[selected][dimension]} disabled={!ready} onChange={event => {
            const point = [...points[selected]];
            point[dimension] = Number(event.target.value);
            changePoint(selected, ...point);
          }} />
        </label>)}
      </details>}
    </div>
  </div>;
}
