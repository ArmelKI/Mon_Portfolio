import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Play, Pause, RotateCcw } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useClientReady, useReducedMotion } from '../../useBrowserState';
import { queenConflicts, queenTrace } from '../../world/queens';
import './queens-lab.css';

const emptyBoard = size => Array(size).fill(null);
const coordinate = (row, column) => String.fromCharCode(97 + column) + (row + 1);
const movement = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
const thought = {
  start: { fr: 'Le solveur conserve tes dames.', en: 'The solver keeps your queens in place.' },
  place: { fr: 'Case libre', en: 'Open square' },
  reject: { fr: 'Case attaquée', en: 'Under attack' },
  retreat: { fr: 'Retour en arrière', en: 'Backtrack' },
  solved: { fr: 'Placement trouvé', en: 'Solution found' },
  impossible: { fr: 'Aucune solution avec ces dames. Essaie de déplacer l’une d’elles.', en: 'There is no solution with these queens. Try moving one of them.' },
  conflict: { fr: 'Deux de tes dames s’attaquent. Déplace l’une d’elles pour continuer.', en: 'Two of your queens attack each other. Move one to continue.' },
};

export default function QueensLab() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const ready = useClientReady();
  const reduced = useReducedMotion();
  const [size, setSize] = useState(4);
  const [pinned, setPinned] = useState([null, null, null, 2]);
  const [frames, setFrames] = useState(null);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [focus, setFocus] = useState(0);
  const cells = useRef([]);
  const active = frames?.[step];
  const board = active?.board ?? pinned;
  const collisions = queenConflicts(board);
  const count = board.filter(column => column !== null).length;
  const last = frames ? frames.length - 1 : 0;
  const animating = playing && step < last;

  useEffect(() => {
    if (!animating) return undefined;
    const interval = Math.max(100, Math.min(290, 7600 / last));
    const timer = window.setTimeout(() => setStep(current => Math.min(current + 1, last)), interval);
    return () => window.clearTimeout(timer);
  }, [animating, step, last]);

  function stopTrace() {
    setFrames(null);
    setPlaying(false);
    setStep(0);
  }

  function reset(nextSize) {
    stopTrace();
    setPinned(emptyBoard(nextSize));
    setSize(nextSize);
    setFocus(0);
  }

  function pin(row, column) {
    setPinned(current => current.map((chosen, index) => index === row ? (chosen === column ? null : column) : chosen));
  }

  function guide() {
    const next = queenTrace(pinned);
    const canAnimate = next.length > 2;
    setFrames(next);
    setStep(canAnimate ? 0 : next.length - 1);
    setPlaying(canAnimate && !reduced);
  }

  function seek(target) {
    setPlaying(false);
    setStep(target);
  }

  function moveFocus(event, row, column) {
    if (!Object.hasOwn(movement, event.key)) return;
    event.preventDefault();
    const [dy, dx] = movement[event.key];
    const withinBoard = value => Math.max(0, Math.min(value, size - 1));
    const next = withinBoard(row + dy) * size + withinBoard(column + dx);
    cells.current[next]?.focus();
  }

  const message = active
    ? [thought[active.kind][language], active.cell && coordinate(active.cell.row, active.cell.column)].filter(Boolean).join(' · ')
    : collisions.length
      ? (fr ? 'Les dames surlignées s’attaquent.' : 'The highlighted queens attack one another.')
      : count === size
        ? (fr ? 'Défi réussi. Aucune dame ne peut en attaquer une autre.' : 'Challenge solved. None of the queens can attack another.')
        : (fr ? 'Une dame par ligne, sans partager de colonne ni de diagonale.' : 'One queen per row, with no shared columns or diagonals.');

  return <section className="queens-lab" id="dames" aria-labelledby="queens-title">
    <div className="queens-heading">
      <div>
        <h2 id="queens-title">{fr ? 'Le défi des dames' : 'The queens challenge'}</h2>
        <p>{fr ? 'Pose ou déplace une dame en choisissant une case. Clique une seconde fois pour la retirer.' : 'Pick a square to place or move a queen. Select it again to remove her.'}</p>
      </div>
      <div className="queens-sizes" role="group" aria-label={fr ? 'Taille de l’échiquier' : 'Board size'}>
        {[4, 6].map(value => <button key={value} type="button" disabled={!ready} aria-pressed={size === value} onClick={() => { if (size !== value) reset(value); }}>{value}×{value}</button>)}
      </div>
    </div>
    <div className="queens-interaction">
      <div className="queens-board" data-size={size} role="group" aria-label={fr ? 'Échiquier' : 'Chessboard'} style={{ '--board-size': size }}>
        {board.flatMap((chosen, row) => board.map((_, column) => {
          const index = row * size + column;
          const occupied = chosen === column;
          const attacked = occupied && collisions.some(pair => pair.includes(row));
          const highlighted = active?.cell?.row === row && active.cell.column === column;
          const label = [
            coordinate(row, column),
            occupied && (fr ? 'dame' : 'queen'),
            attacked && (fr ? 'en conflit' : 'under attack'),
          ].filter(Boolean).join(', ');
          return <button key={index} ref={element => { cells.current[index] = element; }} className="queens-cell" type="button"
            data-tone={(row + column) % 2 ? 'dark' : 'light'} data-conflict={attacked || undefined}
            data-step={highlighted ? active.kind : undefined} data-fixed={active && pinned[row] === column ? 'true' : undefined}
            aria-label={label} aria-pressed={occupied} aria-disabled={Boolean(active) || undefined} tabIndex={focus === index ? 0 : -1} disabled={!ready}
            onFocus={() => setFocus(index)} onKeyDown={event => moveFocus(event, row, column)} onClick={() => { if (!active) pin(row, column); }}>
            {occupied && <span aria-hidden="true" className="queens-piece">♛</span>}
            {(column === 0 || row === size - 1) && <span aria-hidden="true" className="queens-coordinate">{column === 0 && <span>{row + 1}</span>}{row === size - 1 && <span className="queens-column">{coordinate(row, column)[0]}</span>}</span>}
          </button>;
        }))}
      </div>
      <div className="queens-side">
        <p className="queens-score"><strong>{count} / {size}</strong> {fr ? 'dames posées' : 'queens placed'}</p>
        <p className="queens-feedback" aria-live={animating ? 'off' : 'polite'}>{message}</p>
        {active && <dl className="queens-metrics">
          <div><dt>{fr ? 'Cases testées' : 'Squares tried'}</dt><dd>{active.attempts}</dd></div>
          <div><dt>{fr ? 'Retours' : 'Backtracks'}</dt><dd>{active.retreats}</dd></div>
        </dl>}
        <div className="queens-actions">
          <button type="button" className="queens-solve" disabled={!ready} onClick={active ? stopTrace : guide}>
            {active ? (fr ? 'Reprendre le défi' : 'Back to the puzzle') : (fr ? 'Observer le solveur' : 'Watch the solver')}
          </button>
          <button type="button" className="queens-reset" disabled={!ready || (!active && count === 0)} onClick={() => reset(size)}
            aria-label={fr ? 'Vider l’échiquier' : 'Clear the board'}><RotateCcw size={17} aria-hidden="true" /></button>
        </div>
      </div>
    </div>
    {active && last > 1 && <div className="queens-trace" aria-label={fr ? 'Étapes de la recherche' : 'Search steps'}>
      <button type="button" disabled={step === 0} onClick={() => seek(step - 1)} aria-label={fr ? 'Étape précédente' : 'Previous step'}><ArrowLeft size={17} aria-hidden="true" /></button>
      <button type="button" onClick={() => { if (step === last) setStep(0); setPlaying(!animating); }}
        aria-label={animating ? (fr ? 'Mettre en pause' : 'Pause') : (fr ? 'Lire les étapes' : 'Play the steps')}>
        {animating ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
      </button>
      <input type="range" min="0" max={last} value={step} onChange={event => seek(Number(event.target.value))}
        aria-label={fr ? 'Position dans la recherche' : 'Search position'} />
      <button type="button" disabled={step === last} onClick={() => seek(step + 1)} aria-label={fr ? 'Étape suivante' : 'Next step'}><ArrowRight size={17} aria-hidden="true" /></button>
    </div>}
    <details className="queens-method">
      <summary>{fr ? 'Comment le solveur choisit' : 'How the solver chooses'}</summary>
      <p>{fr ? 'Il essaie les colonnes d’une ligne. Quand aucune n’est libre, il retire la dernière dame qu’il a posée et essaie la case suivante. Ton placement de départ reste fixe.' : 'It tries the columns in one row. When none is free, it removes the last queen it placed and tries the next square. Your starting placement stays fixed.'}</p>
      <a href="https://developers.google.com/optimization/cp/queens">{fr ? 'Le problème des N dames, expliqué' : 'The N-queens problem explained'}</a>
    </details>
  </section>;
}
