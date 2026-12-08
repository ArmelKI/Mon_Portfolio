import { Activity, ArrowDownRight, BrainCircuit, GitFork, Network, Server, Terminal } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Workshop from '../components/sections/Workshop';
import Coordination from '../components/experience/Coordination';
import MatchingLab from '../components/experience/MatchingLab';
import GradientLab from '../components/experience/GradientLab';
import ConnectionsLab from '../components/experience/ConnectionsLab';
import NeuralLab from '../components/experience/NeuralLab';
import QuorumLab from '../components/experience/QuorumLab';
import SqlCompilerProof from '../components/experience/SqlCompilerProof';
import '../components/experience/motion-rooms.css';

export default function LabPage() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  return (
    <main id="contenu" className="crossing-content">
      <section className="lab-opening">
        <div>
          <h1>Armel’s <em>Lab</em></h1>
          <p>{fr ? 'Change les paramètres et regarde comment les algorithmes réagissent.' : 'Change the settings and see how the algorithms respond.'}</p>
        </div>
        <nav className="lab-stations" aria-label={fr ? 'Expériences du laboratoire' : 'Lab experiments'}>
          <a href="#reseau"><BrainCircuit aria-hidden="true" /><span>{fr ? 'Entraîner un réseau' : 'Train a network'}</span><ArrowDownRight aria-hidden="true" /></a>
          <a href="#agents"><Network aria-hidden="true" /><span>{fr ? 'Coordonner trois agents' : 'Coordinate three agents'}</span><ArrowDownRight aria-hidden="true" /></a>
          <a href="#quorum"><Server aria-hidden="true" /><span>{fr ? 'Couper un nœud' : 'Take a node offline'}</span><ArrowDownRight aria-hidden="true" /></a>
          <a href="#gradient"><Activity aria-hidden="true" /><span>{fr ? 'Trouver un minimum' : 'Find a minimum'}</span><ArrowDownRight aria-hidden="true" /></a>
          <a href="#connexions"><Network aria-hidden="true" /><span>{fr ? 'Relier dix stations' : 'Connect ten stations'}</span><ArrowDownRight aria-hidden="true" /></a>
          <a href="#execution"><Terminal aria-hidden="true" /><span>{fr ? 'Inspecter la compilation' : 'Inspect compilation'}</span><ArrowDownRight aria-hidden="true" /></a>
          <a href="#rapprochement"><GitFork aria-hidden="true" /><span>{fr ? 'Comparer des scores' : 'Compare scores'}</span><ArrowDownRight aria-hidden="true" /></a>
          <a href="#atelier-civilisation"><GitFork aria-hidden="true" /><span>{fr ? 'Comparer BFS et A*' : 'Compare BFS and A*'}</span><ArrowDownRight aria-hidden="true" /></a>
        </nav>
      </section>
      <NeuralLab />
      <Coordination />
      <QuorumLab />
      <GradientLab />
      <ConnectionsLab />
      <div className="terrain-shell"><SqlCompilerProof /></div>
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
