import { useEffect, useState } from 'react';
import { ArrowRight, Flag, Pause, Play, RotateCcw } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { descent, stepsAllowed, targetLoss } from '../../world/gradient';

const graphX = x => 260 + x * 48;
const graphY = x => 244 - x * x * 9.4;
const graphCurve = 'M' + Array.from({ length: 101 }, (_, index) => {
  const x = (index - 50) / 10;
  return `${graphX(x)} ${graphY(x)}`;
}).join('L');

export default function GradientLab() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const [rate, setRate] = useState(.08);
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const result = descent(rate, step);
  const point = result.at(-1);
  const loss = point ** 2;
  const won = loss < targetLoss;
  const done = won || step === stepsAllowed;
  const format = new Intl.NumberFormat(language, { maximumFractionDigits: 3 });

  useEffect(() => {
    if (!running || done) return;
    const timer = setTimeout(() => setStep(value => value + 1), 540);
    return () => clearTimeout(timer);
  }, [done, running, step]);

  function reset() {
    setStep(0);
    setRunning(false);
  }

  return <section className="gradient-lab terrain-shell" id="gradient" aria-labelledby="gradient-title">
    <div className="gradient-copy">
      <h2 id="gradient-title">{fr ? 'Trouve le minimum.' : 'Find the minimum.'}</h2>
      <p>{fr ? 'À chaque pas, le point se déplace selon la pente de la courbe. Ajuste le taux d’apprentissage pour atteindre une erreur inférieure à 0,005 en huit pas.' : 'On each step, the point moves according to the slope. Adjust the learning rate to bring the error below 0.005 within eight steps.'}</p>
      <label className="gradient-rate">
        <span>{fr ? 'Taux d’apprentissage' : 'Learning rate'} <output>{format.format(rate)}</output></span>
        <input type="range" min=".05" max="1.15" step=".01" value={rate}
          onChange={event => { setRate(Number(event.target.value)); reset(); }} />
      </label>
      <div className="gradient-buttons">
        <button type="button" className="cross-button cross-button--primary" onClick={() => {
          if (done) setStep(0);
          setRunning(!(running && !done));
        }}>{running && !done ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
          {running && !done ? 'Pause' : (fr ? 'Lancer' : 'Run')}
        </button>
        <button type="button" className="cross-button cross-button--paper" disabled={done} onClick={() => { setRunning(false); setStep(step + 1); }}><ArrowRight aria-hidden="true" />{fr ? 'Un pas' : 'One step'}</button>
        <button type="button" className="cross-link" onClick={reset}><RotateCcw aria-hidden="true" />{fr ? 'Réinitialiser' : 'Reset'}</button>
      </div>
    </div>
    <div className="gradient-display">
      <div className="gradient-metrics"><span>f(x) = x²</span><span>{fr ? 'Erreur' : 'Error'} <strong>{format.format(loss)}</strong></span><span>{fr ? 'Pas' : 'Step'} {step}/{stepsAllowed}</span></div>
      <svg viewBox="0 0 520 275" aria-hidden="true">
        <path className="gradient-grid" d="M20 53h480M20 101h480M20 149h480M20 197h480M20 244h480M68 20v224M116 20v224M164 20v224M212 20v224M260 20v224M308 20v224M356 20v224M404 20v224M452 20v224" />
        <path className="gradient-curve" d={graphCurve} />
        {result.slice(0, -1).filter(value => Math.abs(value) <= 5).map((value, index) => <circle
          key={index} cx={graphX(value)} cy={graphY(value)} r="3" className="gradient-trace" />)}
        {Math.abs(point) <= 5 && <circle cx="0" cy="0" r="8" className="gradient-point" style={{ transform: `translate(${graphX(point)}px, ${graphY(point)}px)` }} />}
      </svg>
      <p role="status" className="gradient-status">
        {won ? <><Flag size={17} aria-hidden="true" />{fr ? 'Défi réussi. Le point a atteint la zone du minimum.' : 'Challenge complete. The point reached the minimum zone.'}</>
          : Math.abs(point) > 5 ? (fr ? 'Le point sort du graphique. Réduis le taux d’apprentissage.' : 'The point leaves the graph. Decrease the learning rate.')
          : done ? (fr ? 'Huit pas écoulés. Essaie un autre taux.' : 'Eight steps elapsed. Try a different rate.')
          : (fr ? 'Objectif : erreur < 0,005.' : 'Target: error < 0.005.')}
      </p>
    </div>
  </section>;
}
