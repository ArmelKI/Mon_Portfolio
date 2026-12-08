import { useState } from 'react';
import { ArrowDown, ArrowRight, Binary, CircleAlert } from 'lucide-react';
import { useClientReady } from '../../useBrowserState';
import runs from '../../data/sql67-examples.json';
import './sql-opening.css';

const cases = {
  page: {
    fr: 'Page suivante', en: 'Next page',
    steps: [{ fr: 'Trier', en: 'Sort' }, { fr: 'Sauter deux lignes', en: 'Skip two rows' }, { fr: 'Garder deux lignes', en: 'Keep two rows' }],
  },
  classement: {
    fr: 'Top 3', en: 'Top 3',
    steps: [{ fr: 'Lire', en: 'Read' }, { fr: 'Trier', en: 'Sort' }, { fr: 'Garder trois lignes', en: 'Keep three rows' }],
  },
  villes: {
    fr: 'Villes uniques', en: 'Unique cities',
    steps: [{ fr: 'Lire', en: 'Read' }, { fr: 'Dédoublonner', en: 'Deduplicate' }, { fr: 'Trier', en: 'Sort' }],
  },
  erreur: { fr: 'Limite hors plage', en: 'Out-of-range limit', steps: [{ fr: 'Refus', en: 'Rejected' }] },
};
const maxPlaces = Math.max(...runs.sample.split('\n').slice(1).map(row => Number(row.split(',')[2])));

function OutputTable({ output, language }) {
  const fr = language === 'fr';
  const [header, ...body] = output.split('\n').map(line => line.split(','));
  const seats = header.indexOf('places');
  return <table className="sql-result-table">
    <caption className="sr-only">{fr ? 'Sortie enregistrée du programme C' : 'Recorded C program output'}</caption>
    <thead><tr>{header.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
    <tbody>{body.map((row, index) => <tr key={index}>
      {row.map((cell, column) => <td key={header[column]}>
        {column === seats && <span className="sql-count-bar" aria-hidden="true" style={{ width: `${100 * Number(cell) / maxPlaces}%` }} />}
        <span>{cell}</span>
      </td>)}
    </tr>)}</tbody>
  </table>;
}

export default function SqlCompilerProof({ language, embedded = false }) {
  const fr = language === 'fr';
  const Title = embedded ? 'h2' : 'h1';
  const ProofTitle = embedded ? 'h3' : 'h2';
  const PanelTitle = embedded ? 'h4' : 'h3';
  const ready = useClientReady();
  const [picked, setPicked] = useState('page');
  const [step, setStep] = useState(null);
  const example = runs.examples[picked];
  const finalStep = cases[picked].steps.length - 1;
  const shown = step ?? finalStep;
  const current = shown === finalStep ? example : example.steps[shown];
  const stateLabel = current.exit
    ? (fr ? `Code de sortie ${current.exit}` : `Exit code ${current.exit}`)
    : (fr ? 'Sortie CSV' : 'CSV output');

  function choose(id) {
    setPicked(id);
    setStep(null);
  }

  return <section className="case-opening sql-opening" aria-labelledby="sql-opening-title">
    <header className="sql-title">
      <div>
        <p className="case-opening-label"><Binary size={18} aria-hidden="true" />{fr ? 'Compilateur SQL67 · Projet d’équipe' : 'SQL67 compiler · Team project'}</p>
        <Title className="sql-title-heading" id="sql-opening-title">{fr ? 'Du SQL au binaire.' : 'From SQL to binary.'}</Title>
      </div>
      <p>{fr ? 'Cinq ateliers fictifs. Deux lignes par page. Suis leur passage du CSV à la sortie du programme C.' : 'Five fictional workshops. Two rows per page. Follow them from the CSV file to the C program’s output.'}</p>
    </header>
    <section className="sql-proof" id="execution" aria-labelledby="sql-proof-title">
      <div className="sql-proof-head">
        <ProofTitle id="sql-proof-title">{fr ? 'Rejouer les exécutions' : 'Replay the runs'}</ProofTitle>
        <ol className="sql-build" aria-label={fr ? 'Chaîne de compilation' : 'Compilation pipeline'}>
          <li>SQL <ArrowRight size={14} aria-hidden="true" /></li>
          <li>SQL67 <ArrowRight size={14} aria-hidden="true" /></li>
          <li>C99 <ArrowRight size={14} aria-hidden="true" /></li>
          <li>{fr ? 'Binaire GCC' : 'GCC binary'}</li>
        </ol>
      </div>
      <div role="group" className="sql-cases" aria-label={fr ? 'Choisir une requête' : 'Choose a query'}>
        {Object.keys(cases).map(id => <button key={id} type="button" disabled={!ready} aria-pressed={id === picked} onClick={() => choose(id)}>{cases[id][language]}</button>)}
      </div>
      {finalStep > 0 && <div role="group" className="sql-steps" aria-label={fr ? 'Suivre les lignes' : 'Follow the rows'}>
        {cases[picked].steps.map((label, index) => <button key={label.en} type="button" disabled={!ready} aria-pressed={index === shown} onClick={() => setStep(index)}>
          <span aria-hidden="true">{index + 1}</span> {label[language]}
        </button>)}
      </div>}
      <div className="sql-workbench" key={`${picked}-${shown}`}>
        <section>
          <PanelTitle>{shown === finalStep ? (fr ? 'Requête SQL' : 'SQL query') : (fr ? 'Requête intermédiaire' : 'Intermediate query')}</PanelTitle>
          <pre><code>{current.query}</code></pre>
        </section>
        <section className="sql-output">
          <PanelTitle>{stateLabel}</PanelTitle>
          {current.exit ? <p className="sql-error"><CircleAlert size={19} aria-hidden="true" /><code>{current.stderr}</code></p>
            : <OutputTable output={current.output} language={language} />}
          {current.exit !== 0 && <p>{fr ? 'Le binaire affiche ce diagnostic sur stderr et ne produit aucun CSV.' : 'The binary writes this diagnostic to stderr and emits no CSV.'}</p>}
        </section>
      </div>
      <p role="status" className="sr-only">{cases[picked][language]} · {cases[picked].steps[shown][language]} · {stateLabel}</p>
      <p className="sql-proof-note">{fr
        ? 'Chaque vue rejoue la sortie d’un binaire compilé pour la requête affichée. Les étapes intermédiaires sont des requêtes séparées sur le même CSV fictif.'
        : 'Each view replays the output of a binary compiled for the query shown. Intermediate steps are separate queries run on the same fictional CSV.'}</p>
      <details className="sql-sample"><summary>{fr ? 'Lire le CSV de départ' : 'Read the source CSV'}</summary><pre><code>{runs.sample}</code></pre></details>
      <noscript>
        {Object.keys(cases).filter(id => id !== picked).map(id => <details className="sql-sample" key={id}>
          <summary>{cases[id][language]}</summary>
          <pre><code>{runs.examples[id].query}</code></pre>
          <pre><code>{runs.examples[id].output || runs.examples[id].stderr}</code></pre>
        </details>)}
      </noscript>
    </section>
    <a className="cross-link sql-role-link" href="#narrative-title">{fr ? 'Voir ma contribution' : 'See my contribution'} <ArrowDown size={16} aria-hidden="true" /></a>
  </section>;
}
