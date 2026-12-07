import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { classifyOperation } from '../../world/axinafa-classifier';
import { useLanguage } from '../../context/LanguageContext';

const captions = {
  sale: ['Vente', 'Sale'], stock: ['Achat de stock', 'Stock purchase'], transport: ['Transport', 'Transport'],
  debt: ['Dette client', 'Customer debt'], other: ['Autre', 'Other'], income: ['Entrée', 'Income'],
  expense: ['Sortie', 'Expense'], potential: ['Entrée potentielle', 'Potential income'],
};
const examples = [
  { entry: 'Vente de jus', en: 'Juice sale', amount: 5000 },
  { entry: 'Achat de stock', en: 'Stock purchase', amount: 3500 },
  { entry: 'Livraison à moto', en: 'Motorbike delivery', amount: 1000 },
];

export default function AxinafaTrial() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const offset = fr ? 0 : 1;
  const [result, setResult] = useState(null);
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const formattedAmount = new Intl.NumberFormat(fr ? 'fr-FR' : 'en-GB');

  function analyze(entry, value) {
    setResult({ ...classifyOperation(entry), amount: Number(value) });
  }

  return <section id="operation" className="axinafa-trial" aria-labelledby="axinafa-trial-title">
    <div className="axinafa-trial-intro">
      <p className="display-kicker">AxiNafa · {fr ? 'Données fictives' : 'Fictional data'}</p>
      <h2 id="axinafa-trial-title">{fr ? 'Ce que raconte une vente.' : 'What a sale tells us.'}</h2>
      <p>{fr ? 'Essaie une opération fictive. Le moteur d’AxiNafa reconnaît des mots-clés en français pour suggérer une catégorie.' : 'Try a sample operation. AxiNafa uses French keywords to suggest a category.'}</p>
    </div>
    <div className="axinafa-trial-tools">
      <form onSubmit={event => {
        event.preventDefault();
        if (!description.trim()) return;
        analyze(description, amount);
      }}>
        <label>{fr ? 'Description de l’opération' : 'Description in French'}
          <input required value={description} onChange={event => setDescription(event.target.value)} maxLength={140} lang="fr" placeholder="Vente de jus" />
        </label>
        <div className="axinafa-presets" role="group" aria-label={fr ? 'Exemples d’opérations' : 'Sample operations'}>
          {examples.map(example => <button key={example.entry} type="button" onClick={() => {
            setDescription(example.entry);
            setAmount(String(example.amount));
            analyze(example.entry, example.amount);
          }}>{fr ? example.entry : example.en}</button>)}
        </div>
        <div className="axinafa-submit">
          <label>{fr ? 'Montant en FCFA' : 'Amount in CFA francs'}
            <input required type="number" min="1" max="1000000000" inputMode="numeric" value={amount} onChange={event => setAmount(event.target.value)} />
          </label>
          <button type="submit" className="axinafa-analyze">{fr ? 'Analyser l’opération' : 'Analyse operation'}<ArrowRight size={17} aria-hidden="true" /></button>
        </div>
      </form>
      <div className="axinafa-result" role="status">{result && <>
        <strong>{captions[result.id][offset]} · {captions[result.flow][offset]} · {formattedAmount.format(result.amount)} FCFA</strong>
        <p>{result.matched.length
          ? <>{fr ? 'Indices : ' : 'Keywords: '}<span lang="fr">{result.matched.join(', ')}</span></>
          : (fr ? 'Aucun mot-clé reconnu. Le moteur suggère une vente par défaut.' : 'No keyword matched. The default suggestion is a sale.')}</p>
      </>}</div>
    </div>
  </section>;
}
