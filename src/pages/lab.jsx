import { Activity, ArrowDown, ArrowDownRight, BrainCircuit, GitFork, Network, Server, Sigma, Terminal } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Workshop from '../components/sections/Workshop';
import Coordination from '../components/experience/Coordination';
import MatchingLab from '../components/experience/MatchingLab';
import GradientLab from '../components/experience/GradientLab';
import ConnectionsLab from '../components/experience/ConnectionsLab';
import NeuralLab from '../components/experience/NeuralLab';
import QuorumLab from '../components/experience/QuorumLab';
import QueensLab from '../components/experience/QueensLab';
import SqlCompilerProof from '../components/experience/SqlCompilerProof';
import '../components/experience/motion-rooms.css';

export default function LabPage() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  return (
    <main id="contenu" className="crossing-content">
      <section className="lab-opening lab-playground">
        <div>
          <h1>Armel’s <em>Lab</em></h1>
          <p>{fr ? 'Commence par un défi de programmation par contraintes. Une dame est déjà posée. Essaie de compléter l’échiquier, puis compare ta méthode à celle du solveur.' : 'Start with a constraint programming challenge. One queen is already on the board. Try completing it, then compare your approach with the solver’s.'}</p>
          <a className="reel-index" href="#experiences">{fr ? 'Voir les autres expériences' : 'Explore the other experiments'}<ArrowDown size={16} aria-hidden="true" /></a>
        </div>
        <QueensLab />
      </section>
      <section className="terrain-shell lab-directory" id="experiences" aria-labelledby="experiences-title">
        <h2 id="experiences-title">{fr ? 'Les autres expériences' : 'Other experiments'}</h2>
        <nav className="lab-stations" aria-label={fr ? 'Expériences du laboratoire' : 'Lab experiments'}>
          <a href="#reseau"><BrainCircuit aria-hidden="true" /><span>{fr ? 'Entraîner un réseau' : 'Train a network'}</span><ArrowDownRight aria-hidden="true" /></a>
          <a href="#agents"><Network aria-hidden="true" /><span>{fr ? 'Coordonner trois agents' : 'Coordinate three agents'}</span><ArrowDownRight aria-hidden="true" /></a>
          <a href="#quorum"><Server aria-hidden="true" /><span>{fr ? 'Couper un nœud' : 'Take a node offline'}</span><ArrowDownRight aria-hidden="true" /></a>
          <a href="#gradient"><Activity aria-hidden="true" /><span>{fr ? 'Trouver un minimum' : 'Find a minimum'}</span><ArrowDownRight aria-hidden="true" /></a>
          <a href="#connexions"><Network aria-hidden="true" /><span>{fr ? 'Relier dix stations' : 'Connect ten stations'}</span><ArrowDownRight aria-hidden="true" /></a>
          <a href="#execution"><Terminal aria-hidden="true" /><span>{fr ? 'Inspecter la compilation' : 'Inspect compilation'}</span><ArrowDownRight aria-hidden="true" /></a>
          <a href="#rapprochement"><GitFork aria-hidden="true" /><span>{fr ? 'Comparer des scores' : 'Compare scores'}</span><ArrowDownRight aria-hidden="true" /></a>
          <a href="#atelier-civilisation"><GitFork aria-hidden="true" /><span>{fr ? 'Comparer BFS et A*' : 'Compare BFS and A*'}</span><ArrowDownRight aria-hidden="true" /></a>
          <a href="#enigme"><Sigma aria-hidden="true" /><span>{fr ? 'Résoudre une intégrale' : 'Solve an integral'}</span><ArrowDownRight aria-hidden="true" /></a>
        </nav>
      </section>
      <NeuralLab />
      <Coordination />
      <QuorumLab />
      <GradientLab />
      <ConnectionsLab />
      <div className="terrain-shell"><SqlCompilerProof language={language} embedded /></div>
      <MatchingLab />
      <section id="enigme" className="terrain-shell lab-puzzle" aria-labelledby="math-title">
        <p className="display-kicker">{fr ? 'Mathématiques' : 'Mathematics'}</p>
        <h2 id="math-title">{fr ? 'Une intégrale à résoudre' : 'An integral to solve'}</h2>
        <p className="lab-integral" aria-label={fr ? 'Intégrale de 0 à 1 de x fois e puissance x carré' : 'Integral from 0 to 1 of x times e to the power x squared'}>∫<sub>0</sub><sup>1</sup> x e<sup>x²</sup> dx</p>
        <details><summary>{fr ? 'Voir la solution' : 'Show the solution'}</summary>
          <p>{fr ? 'Avec u = x², on obtient du = 2x dx. Les bornes restent 0 et 1, et l’intégrale vaut (e − 1) / 2.' : 'Set u = x², which gives du = 2x dx. The bounds remain 0 and 1, and the integral equals (e − 1) / 2.'}</p>
        </details>
      </section>
      <Workshop />
    </main>
  );
}
