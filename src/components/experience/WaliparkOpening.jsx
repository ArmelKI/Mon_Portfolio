import { useState } from 'react';
import { ArrowDown, ArrowRight, Check, Circle, Footprints, RotateCcw, X } from 'lucide-react';
import { getText } from '../../data/projects';
import { useClientReady } from '../../useBrowserState';
import runs from '../../data/walipark-runs.json';
import './walipark-opening.css';

const arrivals = [
  { name: 'Naya', fr: 'Wallaby', en: 'Wallaby' },
  { name: 'Kito', fr: 'Tigre', en: 'Tiger' },
  { name: 'Luma', fr: 'Manchot', en: 'Penguin' },
];

const decisions = {
  admitted: { fr: 'Entre dans l’enclos', en: 'Admitted to the enclosure' },
  full: { fr: 'Refus · Enclos plein', en: 'Declined · Enclosure full' },
  invalid: { fr: 'Refus · Nom manquant', en: 'Declined · Missing name' },
};

export default function WaliparkOpening({ project, language }) {
  const fr = language === 'fr';
  const ready = useClientReady();
  const [capacity, setCapacity] = useState(1);
  const [firstName, setFirstName] = useState(true);
  const [step, setStep] = useState(0);
  const frames = runs[capacity][firstName];
  const snapshot = frames[step];
  const lastResult = decisions[snapshot.result]?.[language];
  const finished = step === arrivals.length;
  const [border, ...consoleLines] = snapshot.console.trimEnd().split('\n');
  const grid = [border, ...consoleLines.slice(0, -1)].join('\n');
  const counters = consoleLines.at(-1).split(/ {2,}/).join('\n');

  return (
    <section className="case-opening walipark-opening" aria-labelledby="walipark-title">
      <header className="walipark-header">
        <p className="case-opening-label">{fr ? 'Télécom Nancy · Conception objet' : 'Télécom Nancy · Object-oriented design'}</p>
        <h1 id="walipark-title">WaliPark Tycoon</h1>
        <p>{fr ? 'Trois animaux arrivent, mais l’enclos ne peut pas tous les accueillir. À quel moment le parc doit-il refuser un achat ?' : 'Three animals are arriving, but the enclosure may not have room for them all. When should the park decline a purchase?'}</p>
        <a className="cross-link walipark-replay-link" href="#enclos">{fr ? 'Essayer les admissions' : 'Try the admissions'}<ArrowDown size={16} aria-hidden="true" /></a>
      </header>
      <section id="enclos" className="walipark-desk" aria-labelledby="walipark-desk-title">
        <div className="walipark-register">
          <h2 id="walipark-desk-title">{fr ? 'À l’entrée de l’enclos' : 'At the enclosure gate'}</h2>
          <div className="walipark-controls">
            <label>{fr ? 'Capacité de l’enclos' : 'Enclosure capacity'}
              <select value={capacity} disabled={!ready} onChange={event => {
                setCapacity(Number(event.target.value));
                setStep(0);
              }}>
                {[1, 2, 3].map(size => <option key={size} value={size}>{size}</option>)}
              </select>
            </label>
            <label className="walipark-name"><input type="checkbox" checked={!firstName} disabled={!ready} onChange={event => {
              setFirstName(!event.target.checked);
              setStep(0);
            }} />{fr ? 'Omettre le premier nom' : 'Omit the first name'}</label>
          </div>
          <ol className="walipark-queue" aria-label={fr ? 'Ordre des tentatives' : 'Order of attempts'}>
            {arrivals.map((animal, index) => {
              const frame = frames[index + 1];
              const reviewed = index < step;
              const name = index === 0 && !firstName ? (fr ? 'Sans nom' : 'Unnamed') : animal.name;
              const Icon = !reviewed ? Circle : frame.result === 'admitted' ? Check : X;
              return <li key={animal.name} data-result={reviewed ? frame.result : 'pending'}>
                <Icon size={17} aria-hidden="true" />
                <div><strong>{name}</strong> <span>{animal[language]}</span>
                  <small>{reviewed ? decisions[frame.result][language] : fr ? 'Demande en attente' : 'Pending request'}</small>
                </div>
                <span className="walipark-price">{frame.price}</span>
              </li>;
            })}
          </ol>
          <div className="walipark-actions">
            <button type="button" disabled={!ready} onClick={() => setStep(finished ? 0 : step + 1)}>
              {finished ? (fr ? 'Rejouer les demandes' : 'Replay the requests') : (fr ? 'Examiner la demande' : 'Review next request')}
              {finished ? <RotateCcw size={17} aria-hidden="true" /> : <ArrowRight size={17} aria-hidden="true" />}
            </button>
            <button type="button" className="walipark-reset" disabled={!ready || step === 0} onClick={() => setStep(0)} aria-label={fr ? 'Recommencer les admissions' : 'Restart admissions'}><RotateCcw size={17} aria-hidden="true" /></button>
          </div>
        </div>
        <div className="walipark-reading">
          <p role="status" className="walipark-metrics">
            {lastResult && <span className="walipark-balance-note">{lastResult}. </span>}
            <span className="walipark-occupancy"><Footprints size={22} aria-hidden="true" /><strong>{snapshot.occupied} / {capacity}</strong> {fr ? 'places occupées' : 'spaces occupied'}</span>
            <span>{fr ? 'Trésorerie' : 'Cash balance'} <strong>{snapshot.balance}</strong> {fr ? 'crédits' : 'credits'}</span>
          </p>
          <div className="walipark-slots" aria-hidden="true">
            {Array.from({ length: capacity }, (_, index) => <span key={index} data-filled={index < snapshot.occupied}>
              {index < snapshot.occupied && <Footprints size={24} />}
            </span>)}
          </div>
          <details className="walipark-console">
            <summary>{fr ? 'Lire la console Java' : 'Read the Java console'}</summary>
            <pre lang="fr">{grid}{'\n'}{counters}</pre>
            <p>{fr ? 'Le chiffre sur la grille indique le nombre d’animaux dans l’enclos.' : 'The number on the grid indicates how many animals are in the enclosure.'}</p>
          </details>
        </div>
        <p className="walipark-run-note">{fr ? 'Rejeu de six exécutions Java enregistrées sur des données fictives.' : 'Replay of six recorded Java runs with fictional data.'} <a href={project.sampleExport.href}>{getText(project.sampleExport.label, language)}</a></p>
      </section>
    </section>
  );
}
