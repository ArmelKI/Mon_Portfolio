import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowRight, Flag, MoveRight, RotateCcw, UserRound } from 'lucide-react';
import { boardShape, initialBarriers, labObjects, rateTender, scenarioTenders, shortestPath } from '../../data/atelier';
import { useLanguage } from '../../context/LanguageContext';
import { projectHref } from '../../data/traversees';

function Ledger({ fr }) {
  const [kind, setKind] = useState('stock');
  const [amount, setAmount] = useState('3250');
  const [entry, setEntry] = useState(null);
  const number = new Intl.NumberFormat(fr ? 'fr-FR' : 'en-GB');
  const categories = fr ? { stock: 'Achat de stock', sale: 'Vente', rent: 'Loyer' } : { stock: 'Stock purchase', sale: 'Sale', rent: 'Rent' };
  const submit = (event) => {
    event.preventDefault();
    setEntry({ kind, amount: Number(amount) });
  };
  return (
    <form className="experiment-form" onSubmit={submit}>
      <div className="experiment-inputs">
        <label><span id="ledger-kind-label">{fr ? 'Opération' : 'Transaction'}</span><select aria-labelledby="ledger-kind-label" value={kind} onChange={(event) => { setKind(event.target.value); setEntry(null); }}>{Object.entries(categories).map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select></label>
        <label>{fr ? 'Montant en FCFA' : 'Amount in CFA francs'}<input type="number" inputMode="numeric" min="1" max="10000000" step="1" required value={amount} onChange={(event) => { setAmount(event.target.value); setEntry(null); }} /></label>
      </div>
      <div className="experiment-result" aria-live="polite">
        <small>{fr ? 'Dans le carnet' : 'In the ledger'}</small>
        <strong>{entry ? `${categories[entry.kind]} · ${entry.kind === 'sale' ? '+' : '−'}${number.format(entry.amount)} FCFA` : (fr ? 'En attente d’une écriture' : 'Waiting for an entry')}</strong>
        {entry && <span>{fr ? 'Solde fictif après l’opération' : 'Sample balance after the transaction'} {number.format(20000 + (entry.kind === 'sale' ? entry.amount : -entry.amount))} FCFA</span>}
      </div>
      <button className="button button--primary" type="submit">{fr ? 'Inscrire au carnet' : 'Add to the ledger'} <ArrowRight aria-hidden="true" /></button>
    </form>
  );
}

function Notice({ fr }) {
  const [sector, setSector] = useState('it');
  const [city, setCity] = useState('Bobo-Dioulasso');
  const [evaluated, setEvaluated] = useState(false);
  return (
    <form className="experiment-form" onSubmit={(event) => { event.preventDefault(); setEvaluated(true); }}>
      <div className="experiment-inputs">
        <label><span id="tender-sector-label">{fr ? 'Ton activité' : 'Your sector'}</span><select aria-labelledby="tender-sector-label" value={sector} onChange={(event) => { setSector(event.target.value); setEvaluated(false); }}><option value="it">{fr ? 'Informatique' : 'IT'}</option><option value="training">{fr ? 'Formation' : 'Training'}</option></select></label>
        <label><span id="tender-city-label">{fr ? 'Ta ville' : 'Your city'}</span><select aria-labelledby="tender-city-label" value={city} onChange={(event) => { setCity(event.target.value); setEvaluated(false); }}><option>Bobo-Dioulasso</option><option>Ouagadougou</option></select></label>
      </div>
      <div className="experiment-result" aria-live="polite">
        <small>{fr ? 'Avis fictifs' : 'Sample tenders'}</small>
        {!evaluated && <strong>{fr ? '3 avis à comparer' : '3 tenders to compare'}</strong>}
        {evaluated && (
          <ul className="tender-results">
            {scenarioTenders.map((tender) => ({ tender, match: rateTender(tender, { sector, city }) }))
              .sort((a, b) => Number(b.match.sector) + Number(b.match.city) - Number(a.match.sector) - Number(a.match.city))
              .map(({ tender, match }) => (
                <li key={tender.id}>
                  <strong>{tender.label[fr ? 'fr' : 'en']}</strong>
                  <span>{match.sector ? '✓' : '×'} {fr ? 'Activité' : 'Sector'} · {match.city ? '✓' : '×'} {fr ? 'Ville' : 'City'}</span>
                </li>
              ))}
          </ul>
        )}
      </div>
      <button className="button button--primary" type="submit">{fr ? 'Comparer les avis' : 'Compare tenders'} <ArrowRight aria-hidden="true" /></button>
    </form>
  );
}

function Board({ fr }) {
  const [barriers, setBarriers] = useState(initialBarriers);
  const [route, setRoute] = useState(null);
  const { rows, columns, start, finish } = boardShape;
  const toggle = (cell) => {
    setBarriers((items) => items.includes(cell) ? items.filter((item) => item !== cell) : [...items, cell]);
    setRoute(null);
  };
  return (
    <div className="experiment-form board-form">
      <p className="board-hint">{fr ? 'Clique sur une case pour ajouter ou retirer un obstacle.' : 'Select a tile to add or remove an obstacle.'}</p>
      <div className="play-board" role="group" aria-label={fr ? 'Plateau de quatre rangées sur six' : 'Four-by-six game board'} style={{ '--columns': columns }}>
        {Array.from({ length: rows * columns }, (_, cell) => {
          const position = `${Math.floor(cell / columns) + 1}, ${cell % columns + 1}`;
          if (cell === start || cell === finish) {
            return <span className="board-marker" key={cell} role="img" aria-label={cell === start ? (fr ? 'Départ' : 'Start') : (fr ? 'Arrivée' : 'Finish')}>{cell === start ? <UserRound /> : <Flag />}</span>;
          }
          return <button key={cell} type="button" className={route?.includes(cell) ? 'is-path' : undefined} aria-label={`${fr ? 'Case' : 'Tile'} ${position}`} aria-pressed={barriers.includes(cell)} onClick={() => toggle(cell)}>{route?.includes(cell) && <span aria-hidden="true">·</span>}</button>;
        })}
      </div>
      <p className="board-status" aria-live="polite">{route && (route.length
        ? (fr ? `Chemin trouvé en ${route.length - 1} déplacements.` : `Path found in ${route.length - 1} moves.`)
        : (fr ? 'La cible est inaccessible avec ces obstacles.' : 'The target is unreachable with these obstacles.'))}</p>
      <div className="board-actions">
        <button className="button button--primary" type="button" onClick={() => setRoute(shortestPath(barriers))}>{fr ? 'Calculer le chemin' : 'Find the path'} <MoveRight aria-hidden="true" /></button>
        <button className="text-link" type="button" onClick={() => { setBarriers(initialBarriers); setRoute(null); }}><RotateCcw aria-hidden="true" />{fr ? 'Réinitialiser' : 'Reset'}</button>
      </div>
    </div>
  );
}

const interactions = { ledger: Ledger, notice: Notice, board: Board };
const linkedObject = () => labObjects.find(({ slug }) => window.location.hash === `#atelier-${slug}`);

function ObjectIcon({ type }) {
  return <span className={`object-illustration object-illustration--${type}`} aria-hidden="true"><i /><i /><i /></span>;
}

export default function Workshop() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const [object, setObject] = useState(() => linkedObject() ?? labObjects[0]);
  useEffect(() => {
    function openLinkedObject() {
      const selected = linkedObject();
      if (!selected) return;
      setObject(selected);
      document.getElementById('atelier')?.scrollIntoView();
    }
    if (linkedObject()) document.getElementById('atelier')?.scrollIntoView();
    window.addEventListener('hashchange', openLinkedObject);
    return () => window.removeEventListener('hashchange', openLinkedObject);
  }, []);
  const Interaction = interactions[object.id];
  return (
    <section id="atelier" className="workshop" aria-labelledby="workshop-title">
      <div className="section-shell workshop-shell">
        <header className="workshop-header">
          <div><p className="eyebrow">{fr ? 'Atelier interactif' : 'Interactive workshop'}</p><h2 id="workshop-title">{fr ? 'À toi de jouer.' : 'Your turn.'}</h2></div>
          <p>{fr ? 'Choisis un objet. Chacun ouvre une expérience inspirée d’un projet.' : 'Pick an object. Each opens an experiment based on a project.'}</p>
        </header>
        <div className="workbench">
          <div className="object-shelf" role="group" aria-label={fr ? 'Objets de l’atelier' : 'Workshop objects'}>
            {labObjects.map((item) => (
              <button key={item.id} type="button" aria-pressed={object.id === item.id} aria-controls="workshop-experiment" className={`lab-object lab-object--${item.id}`} onClick={() => setObject(item)}>
                <ObjectIcon type={item.id} /><span><strong>{item.name}</strong><small>{item.object[language]}</small></span><ArrowDownRight className="object-arrow" aria-hidden="true" />
              </button>
            ))}
          </div>
          <article id="workshop-experiment" className={`experiment experiment--${object.id}`}>
            <header><span>{fr ? 'Exercice interactif · Données fictives' : 'Interactive exercise · Sample data'}</span><h3>{object.title[language]}</h3></header>
            <Interaction key={object.id} fr={fr} />
            <a className="text-link workshop-project-link" href={projectHref(object.slug)}>{fr ? 'Découvrir le projet' : 'Explore the project'} <ArrowDownRight aria-hidden="true" /></a>
          </article>
        </div>
      </div>
    </section>
  );
}
