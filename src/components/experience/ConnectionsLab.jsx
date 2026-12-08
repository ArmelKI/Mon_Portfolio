import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Pause, Play, RotateCcw } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { spanningSteps, stations } from '../../world/connections';

const links = spanningSteps(stations);

export default function ConnectionsLab() {
  const { language, siteHref } = useLanguage();
  const fr = language === 'fr';
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const complete = step === links.length;
  const length = links.slice(0, step).reduce((total, link) => total + link.distance, 0);

  useEffect(() => {
    if (!running || complete) return;
    const timer = setTimeout(() => setStep(value => value + 1), 650);
    return () => clearTimeout(timer);
  }, [running, complete, step]);

  return <section className="gradient-lab terrain-shell" id="connexions" aria-labelledby="connections-title">
    <div className="gradient-copy">
      <h2 id="connections-title">{fr ? 'Relie les stations.' : 'Connect the stations.'}</h2>
      <p>{fr ? 'L’algorithme prend la liaison disponible la plus courte et saute celles qui formeraient une boucle. La démonstration reprend le principe de mon exercice Advent of Code, sur dix points fictifs.' : 'The algorithm takes the shortest available edge and skips any that would form a cycle. This demo adapts the method from my Advent of Code exercise to ten fictional points.'}</p>
      <div className="gradient-buttons">
        <button type="button" className="cross-button cross-button--primary" onClick={() => {
          if (complete) setStep(0);
          setRunning(!(running && !complete));
        }}>{running && !complete ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}{running && !complete ? 'Pause' : (fr ? 'Lancer' : 'Run')}</button>
        <button type="button" className="cross-button cross-button--paper" disabled={complete} onClick={() => { setRunning(false); setStep(value => value + 1); }}><ArrowRight aria-hidden="true" />{fr ? 'Une liaison' : 'One connection'}</button>
        <button type="button" className="cross-link" onClick={() => { setRunning(false); setStep(0); }}><RotateCcw aria-hidden="true" />{fr ? 'Réinitialiser' : 'Reset'}</button>
      </div>
      <a className="cross-link" href={siteHref('/projets/advent-of-code/')}>{fr ? 'Voir le projet' : 'See the project'}<ArrowUpRight size={16} aria-hidden="true" /></a>
    </div>
    <div className="gradient-display">
      <div className="gradient-metrics"><span>{fr ? 'Liaisons' : 'Connections'} {step}/{links.length}</span><span>{fr ? 'Longueur totale' : 'Total length'} <strong>{Math.round(length)}</strong></span></div>
      <svg viewBox="0 0 480 280" className="station-graph" aria-hidden="true">
        <path className="gradient-grid" d="M20 50h440M20 100h440M20 150h440M20 200h440M20 250h440M40 20v240M90 20v240M140 20v240M190 20v240M240 20v240M290 20v240M340 20v240M390 20v240M440 20v240" />
        {links.slice(0, step).map(({ from, to }) => <line key={`${from}-${to}`} className="station-link" pathLength={1}
          x1={stations[from][0]} y1={stations[from][1]} x2={stations[to][0]} y2={stations[to][1]} />)}
        {stations.map(([x, y], index) => <g key={index} transform={`translate(${x} ${y})`}><circle r="8" /><text y="-15" textAnchor="middle">{index + 1}</text></g>)}
      </svg>
      <p className="gradient-status" role="status">{complete ? (fr ? 'Réseau complet. Toutes les stations sont reliées.' : 'Network complete. All stations are connected.')
        : (fr ? `${stations.length - step} groupes encore séparés.` : `${stations.length - step} groups still separate.`)}</p>
    </div>
  </section>;
}
