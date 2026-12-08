import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Laptop, ListChecks, Timer } from 'lucide-react';
import { academyComparisonUrl } from '../../data/case-stories';
import './academy-opening.css';

const criteria = [
  {
    label: { fr: 'Matériel', en: 'Equipment' },
    Icon: Laptop,
    chatgpt: { fr: 'Téléphone ou ordinateur connecté.', en: 'Phone or computer with internet access.' },
    python: { fr: 'Ordinateur recommandé pour coder et préparer le ZIP.', en: 'Computer recommended to write code and prepare the ZIP.' },
  },
  {
    label: { fr: 'Durée', en: 'Time' },
    Icon: Timer,
    chatgpt: { fr: '30 min de cours + 30 min de projet.', en: '30 min of lessons + 30 min of project work.' },
    python: { fr: 'Environ 25 h 20 de travail, correction à part.', en: 'About 25 h 20 of work, excluding grading.' },
  },
  {
    label: { fr: 'À rendre', en: 'What you submit' },
    Icon: ListChecks,
    chatgpt: { fr: 'Des consignes testées, un message révisé et une liste de vérification.', en: 'Tested prompts, a revised message and a checklist.' },
    python: { fr: 'Un outil de suivi des commandes, un rapport, un CSV de relances et des tests.', en: 'An order tracker, a report, a follow-up CSV file and tests.' },
  },
];

export default function AcademyOpening({ language }) {
  const fr = language === 'fr';
  const [selected, setSelected] = useState(0);
  const criterion = criteria[selected];

  return <section className="case-opening academy-opening" aria-labelledby="academy-title">
    <header className="academy-opening-copy">
      <p className="case-opening-label">AXIANE Academy</p>
      <h1 id="academy-title">{fr ? 'Avant de choisir une formation' : 'Before you choose a course'}</h1>
      <p>{fr ? 'Est-ce que je peux suivre depuis mon téléphone ? Combien de temps dois-je prévoir ? Le catalogue aide à décider avant de s’inscrire.' : 'Can I follow along on my phone? How much time should I set aside? The catalogue helps you decide before enrolling.'}</p>
      <a className="academy-jump" href="#comparateur">{fr ? 'Comparer deux cours' : 'Compare two courses'}<ArrowDown size={17} aria-hidden="true" /></a>
    </header>
    <div className="academy-comparison" id="comparateur">
      <h2>{fr ? 'Deux cours pour débuter' : 'Two courses for beginners'}</h2>
      <div className="academy-criteria" role="group" aria-label={fr ? 'Critère de comparaison' : 'Comparison criterion'}>
        {criteria.map(({ label, Icon }, index) => <button key={label.en} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>
          <Icon size={16} aria-hidden="true" />{label[language]}
        </button>)}
      </div>
      <div className="academy-comparison-result" aria-live="polite" aria-atomic="true">
        <p className="sr-only">{criterion.label[language]}</p>
        <dl key={criterion.label.en}>
          <div><dt>{fr ? 'Découvrir ChatGPT' : 'Getting started with ChatGPT'}</dt><dd>{criterion.chatgpt[language]}</dd></div>
          <div><dt>{fr ? 'Python débutant' : 'Python for beginners'}</dt><dd>{criterion.python[language]}</dd></div>
        </dl>
      </div>
      <a className="case-opening-action" href={academyComparisonUrl} target="_blank" rel="noreferrer">
        {fr ? 'Ouvrir le comparateur d’Academy' : 'Open the Academy comparison'} <ArrowUpRight size={17} aria-hidden="true" />
      </a>
    </div>
  </section>;
}
