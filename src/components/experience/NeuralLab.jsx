import { useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { probability, samples, trainingFrames } from '../../world/neural';
import './neural-lab.css';

const resolution = 76;
const cold = [53, 62, 115];
const warm = [255, 190, 130];
const axes = [[74, 106], [74, 194]];
const inner = [[192, 49], [192, 116], [192, 184], [192, 251]];
const output = [310, 150];

function WeightNetwork({ network }) {
  const weights = network.units.flatMap((unit, index) => [
    ...axes.map((origin, input) => [origin, inner[index], unit[input]]),
    [inner[index], output, network.output[index]],
  ]);
  const links = weights.length ? weights : axes.map((origin, input) => [origin, output, network.output[input]]);
  return <svg viewBox="0 0 380 300" className="neural-wiring" aria-hidden="true">
    {links.map(([[x1, y1], [x2, y2], weight]) => <path key={`${x1}:${y1}:${x2}:${y2}`}
      d={`M${x1} ${y1}C${x1 + 52} ${y1} ${x2 - 52} ${y2} ${x2} ${y2}`}
      stroke={weight < 0 ? '#bcb1ff' : '#ffc386'} strokeWidth={1 + Math.min(Math.abs(weight), 3) * 1.65} opacity={Math.min(.92, .3 + Math.abs(weight) * .28)} />)}
    {[...axes, ...(weights.length ? inner : []), output].map(([x, y]) => <circle key={`${x}:${y}`} cx={x} cy={y} r={8} />)}
  </svg>;
}

function DecisionSurface({ frame }) {
  const canvas = useRef(null);
  useEffect(() => {
    const context = canvas.current.getContext('2d');
    if (!context) return;
    const image = context.createImageData(resolution, resolution);
    for (let row = 0; row < resolution; row++) {
      for (let col = 0; col < resolution; col++) {
        const x = (col / (resolution - 1) - .5) * 3.2;
        const y = (.5 - row / (resolution - 1)) * 3.2;
        const score = probability(frame.network, x, y);
        const offset = (row * resolution + col) * 4;
        for (let channel = 0; channel < 3; channel++) image.data[offset + channel] = Math.round(cold[channel] + score * (warm[channel] - cold[channel]));
        image.data[offset + 3] = 255;
      }
    }
    context.putImageData(image, 0, 0);
  }, [frame]);

  return <div className="neural-surface" aria-hidden="true">
    <canvas ref={canvas} width={resolution} height={resolution} />
    {samples.map(([x, y, label]) => <span className="neural-sample" key={`${x}:${y}`} data-target={label}
      style={{ left: `${50 + x * 31.25}%`, top: `${50 - y * 31.25}%` }}>{label}</span>)}
  </div>;
}

export default function NeuralLab() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const [hidden, setHidden] = useState(true);
  const [index, setIndex] = useState(0);
  const [running, setRunning] = useState(false);
  const frames = useMemo(() => trainingFrames(hidden), [hidden]);
  const frame = frames[index];
  const done = index === frames.length - 1;

  useEffect(() => {
    if (!running || done) return;
    const timer = setTimeout(() => setIndex(value => Math.min(value + 2, frames.length - 1)), 52);
    return () => clearTimeout(timer);
  }, [running, index, done, frames.length]);

  function reset() {
    setRunning(false);
    setIndex(0);
  }

  return <section className="terrain-shell neural-lab" id="reseau" aria-labelledby="neural-title">
    <div className="neural-copy">
      <p className="display-kicker">{fr ? 'Réseau de neurones' : 'Neural network'}</p>
      <h2 id="neural-title">{fr ? 'Apprendre les diagonales.' : 'Learning the diagonals.'}</h2>
      <p>{fr ? 'Sépare quatre points répartis en diagonale. Lance l’entraînement, puis compare ce que le réseau apprend avec et sans couche cachée.' : 'Separate four points arranged diagonally. Run training, then compare what the network learns with and without a hidden layer.'}</p>
      <label className="neural-model">{fr ? 'Architecture' : 'Architecture'}
        <select value={hidden ? 'mlp' : 'linear'} onChange={event => { setHidden(event.target.value === 'mlp'); reset(); }}>
          <option value="mlp">{fr ? 'Avec une couche cachée' : 'With a hidden layer'}</option>
          <option value="linear">{fr ? 'Sans couche cachée' : 'Without a hidden layer'}</option>
        </select>
      </label>
      <div className="gradient-buttons">
        <button type="button" className="cross-button cross-button--primary" onClick={() => {
          if (done) setIndex(0);
          setRunning(!running || done);
        }}>{running && !done ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}{running && !done ? 'Pause' : (fr ? 'Entraîner le réseau' : 'Train the network')}</button>
        <button type="button" className="cross-link" onClick={reset}><RotateCcw aria-hidden="true" />{fr ? 'Réinitialiser' : 'Reset'}</button>
      </div>
      <p className="neural-explain" role="status">{done && (fr ? (hidden ? 'La couche cachée a appris une séparation non linéaire pour ces quatre points.' : 'Un modèle linéaire ne peut pas séparer les deux diagonales.')
        : (hidden ? 'The hidden layer learned a nonlinear boundary for these four points.' : 'A linear model cannot separate the two diagonals.'))}</p>
    </div>
    <div className="neural-display">
      <div className="neural-metrics"><span>{fr ? 'Itération' : 'Iteration'} <strong>{frame.iteration}</strong></span><span>{fr ? 'Perte moyenne' : 'Mean loss'} <strong>{frame.loss.toFixed(3)}</strong></span></div>
      <div className="neural-visual"><DecisionSurface frame={frame} /><WeightNetwork network={frame.network} /></div>
      <div className="neural-legend"><span>0</span><span>{fr ? 'Probabilité de la classe 1' : 'Probability of class 1'}</span><span>1</span></div>
      <div className="neural-guesses" aria-label={fr ? 'Probabilités aux quatre points' : 'Probabilities at the four points'}>
        {samples.map(([x, y], position) => <span key={`${x}:${y}`}>({x}, {y}) <strong>{Math.round(frame.guesses[position] * 100)} %</strong></span>)}
      </div>
      <label className="neural-scrub"><span>{fr ? 'Rejouer les étapes' : 'Review training steps'}</span><input type="range" min="0" max={frames.length - 1} value={index} aria-valuetext={`${frame.iteration} ${fr ? 'itérations' : 'iterations'}`} onChange={event => { setRunning(false); setIndex(Number(event.target.value)); }} /></label>
    </div>
  </section>;
}
