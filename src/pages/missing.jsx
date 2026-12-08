import { useState } from 'react';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './missing.css';

export default function MissingPage() {
  const { language, siteHref } = useLanguage();
  const fr = language === 'fr';
  const [answer, setAnswer] = useState(null);
  const solved = answer === 30;

  return <main id="contenu" className="crossing-content">
    <div className="detour-panel terrain-shell">
      <header className="detour-copy">
        <p><MapPin size={17} aria-hidden="true" />{fr ? '404 · Adresse introuvable' : '404 · Address not found'}</p>
        <h1>{fr ? 'Un détour.' : 'A detour.'}</h1>
        <p>{fr ? 'Cette adresse ne mène à aucune page du portfolio.' : 'This address does not lead to a page in the portfolio.'}</p>
        <div className="detour-links">
          <a className="cross-button cross-button--primary" href={siteHref('/')}>{fr ? 'Revenir à l’accueil' : 'Back to the home page'} <ArrowRight size={17} aria-hidden="true" /></a>
          <a className="cross-link" href={siteHref('/projets/')}>{fr ? 'Voir les projets' : 'Browse the projects'} <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </header>
      <section className="detour-puzzle" aria-labelledby="detour-puzzle-title">
        <h2 id="detour-puzzle-title">{fr ? 'Quel est le prochain arrêt ?' : 'What is the next stop?'}</h2>
        <ol className="detour-stops" aria-label={fr ? 'Suite à compléter' : 'Number sequence to complete'}>
          {[2, 6, 12, 20].map(stop => <li key={stop}>{stop}</li>)}
          <li>{solved ? '30' : <>
            <span aria-hidden="true">?</span>
            <span className="sr-only">{fr ? 'Nombre à trouver' : 'Missing number'}</span>
          </>}</li>
        </ol>
        <div className="detour-choices" role="group" aria-labelledby="detour-puzzle-title">
          {[26, 30, 32].map(choice => <button key={choice} type="button" onClick={() => setAnswer(choice)} aria-pressed={answer === choice}>{choice}</button>)}
        </div>
        <p className="detour-feedback" role="status">
          {solved ? (fr ? 'Les écarts augmentent de deux à chaque arrêt. Après 4, 6 et 8, on ajoute 10.' : 'The gaps grow by two at each stop. After 4, 6 and 8, add 10.')
            : answer !== null && (fr ? 'Regarde la différence entre les nombres à chaque arrêt.' : 'Look at the difference between the numbers at each stop.')}
        </p>
        {solved && <a className="cross-link" href={siteHref('/laboratoire/#enigme')}>{fr ? 'Essayer l’énigme du Lab' : 'Try the Lab puzzle'} <ArrowUpRight size={16} aria-hidden="true" /></a>}
      </section>
    </div>
  </main>;
}
