import { useState } from 'react';
import { Terminal } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import runs from '../../data/sql67-examples.json';

const labels = {
  classement: { fr: 'Trier et limiter', en: 'Sort and limit' },
  villes: { fr: 'Dédupliquer', en: 'Remove duplicates' },
  page: { fr: 'Paginer', en: 'Paginate' },
};

export default function SqlCompilerProof() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const [picked, setPicked] = useState('classement');
  const current = runs.examples[picked];
  return <section className="sql-proof" id="execution" aria-labelledby="sql-proof-title">
    <h2 id="sql-proof-title"><Terminal aria-hidden="true" />{fr ? 'Trois exécutions du compilateur' : 'Three compiler runs'}</h2>
    <p>{fr ? 'Pour chaque exemple, le compilateur a produit du C. Le programme C a ensuite été compilé et exécuté sur le même CSV fictif. Voici ses sorties.' : 'For each example, the compiler emitted C. That program was compiled and run against the same fictional CSV. These are its recorded outputs.'}</p>
    <div role="group" className="reel-tabs" aria-label={fr ? 'Choisir une requête' : 'Choose a query'}>
      {Object.keys(labels).map(id => <button key={id} type="button" aria-pressed={id === picked} onClick={() => setPicked(id)}>{labels[id][language]}</button>)}
    </div>
    <div className="sql-proof-columns" aria-live="polite">
      <div><h3>{fr ? 'Requête SQL' : 'SQL query'}</h3><pre><code>{current.query}</code></pre></div>
      <div><h3>{fr ? 'Sortie du programme C' : 'C program output'}</h3><pre><code>{current.output}</code></pre></div>
    </div>
    <details><summary>{fr ? 'Lire les données d’exemple' : 'Read the sample data'}</summary><pre><code>{runs.sample}</code></pre></details>
    <noscript>
      {Object.keys(labels).filter(id => id !== picked).map(id => <details key={id}>
        <summary>{labels[id][language]}</summary>
        <pre><code>{runs.examples[id].query}</code></pre>
        <pre><code>{runs.examples[id].output}</code></pre>
      </details>)}
    </noscript>
  </section>;
}
