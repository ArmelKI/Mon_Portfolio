import { useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useClientReady } from '../../useBrowserState';

const examples = [8, 12, 49, 72];

function inspectDivisors(number) {
  const divisors = Array.from({ length: number }, (_, index) => index + 1)
    .filter(divisor => number % divisor === 0);
  const checks = divisors.slice(0, -2).map((divisor, index) => {
    const sum = divisors[index + 1] + divisors[index + 2];
    return { divisor, sum, remainder: sum % divisor };
  });
  return { divisors, checks };
}

export default function ChibaNotebook({ language }) {
  const fr = language === 'fr';
  const ready = useClientReady();
  const [number, setNumber] = useState(12);
  const [entry, setEntry] = useState('12');
  const [selectedCheck, setSelectedCheck] = useState(null);
  const { divisors, checks } = inspectDivisors(number);
  const failureIndex = checks.findIndex(check => check.remainder !== 0);
  const checkIndex = selectedCheck ?? Math.max(0, failureIndex);
  const check = checks[checkIndex];

  function choose(candidate) {
    setEntry(String(candidate));
    setNumber(candidate);
    setSelectedCheck(null);
  }

  return <section id="carnet-chiba" className="chiba-notebook" aria-labelledby="chiba-notebook-title">
    <p className="chiba-notebook-label">IMO 2023 · {fr ? 'Problème 1' : 'Problem 1'}</p>
    <h3 id="chiba-notebook-title">{fr ? 'Essaie un nombre' : 'Try a number'}</h3>
    <p>{fr
      ? 'Range les diviseurs d’un nombre composé du plus petit au plus grand. Pour chaque trio consécutif, le premier doit diviser la somme des deux suivants. Quels nombres passent tous les tests ?'
      : 'Order the divisors of a composite number from smallest to largest. In every consecutive triple, the first must divide the sum of the next two. Which numbers pass every check?'}</p>
    <form onSubmit={event => {
      event.preventDefault();
      choose(Number(entry));
    }}>
      <label htmlFor="chiba-number">{fr ? 'Entier de 4 à 999' : 'Integer from 4 to 999'}</label>
      <div>
        <input id="chiba-number" type="number" inputMode="numeric" min="4" max="999" step="1" required
          value={entry} onChange={event => setEntry(event.target.value)} disabled={!ready} />
        <button type="submit" disabled={!ready}>{fr ? 'Vérifier' : 'Check'}</button>
      </div>
    </form>
    <div className="chiba-examples" role="group" aria-label={fr ? 'Nombres à essayer' : 'Numbers to try'}>
      {examples.map(example => <button key={example} type="button" onClick={() => choose(example)} disabled={!ready}
        aria-pressed={example === number}>{example}</button>)}
    </div>
    <div className="chiba-result" aria-live="polite" aria-atomic="true">
      <p className="chiba-result-label">{fr ? `Diviseurs de ${number}` : `Divisors of ${number}`}</p>
      <ul className="chiba-divisors" role="list">
        {divisors.map((divisor, index) => <li key={divisor} data-triple={Boolean(check) && index >= checkIndex && index <= checkIndex + 2}
          data-failure={Boolean(check?.remainder) && checkIndex === index}>{divisor}</li>)}
      </ul>
      {check ? <p key={`${number}-${checkIndex}`} className="chiba-calculation">
        <strong>{check.divisor} {check.remainder ? (fr ? 'ne divise pas' : 'does not divide') : (fr ? 'divise' : 'divides')} {divisors[checkIndex + 1]} + {divisors[checkIndex + 2]} = {check.sum}.</strong>
        {' '}{fr ? `Reste ${check.remainder}.` : `Remainder ${check.remainder}.`}
        {failureIndex === -1 && <span>{fr ? `Tous les trios de ${number} passent.` : `Every triple for ${number} passes.`}</span>}
      </p> : <p>{fr ? `${number} est premier. Le problème porte sur les nombres composés.` : `${number} is prime. The problem is about composite numbers.`}</p>}
    </div>
    <div className="chiba-notebook-footer">
      {checks.length > 1 && <div className="chiba-steps" role="group" aria-label={fr ? 'Vérifications par trio' : 'Checks by triple'}>
        <button type="button" disabled={!ready || checkIndex === 0} onClick={() => setSelectedCheck(checkIndex - 1)}
          aria-label={fr ? 'Trio précédent' : 'Previous triple'}><ChevronLeft size={17} aria-hidden="true" /></button>
        <span>{checkIndex + 1} / {checks.length}</span>
        <button type="button" disabled={!ready || checkIndex === checks.length - 1} onClick={() => setSelectedCheck(checkIndex + 1)}
          aria-label={fr ? 'Trio suivant' : 'Next triple'}><ChevronRight size={17} aria-hidden="true" /></button>
      </div>}
      <a className="chiba-source" href="https://www.imo-official.org/problems/2023/">
        {fr ? 'Sujets officiels de Chiba' : 'Official Chiba problem sets'} <ArrowUpRight size={14} aria-hidden="true" />
      </a>
    </div>
  </section>;
}
