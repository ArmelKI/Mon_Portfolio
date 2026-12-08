import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { loopStations } from '../../world/connections';
import ConnectionsBoard from './ConnectionsBoard';

export default function AdventOpening({ language }) {
  const { siteHref } = useLanguage();
  const fr = language === 'fr';
  return <section className="case-opening advent-opening" id="circuits" aria-labelledby="advent-title">
    <header className="advent-header">
      <div>
        <p className="case-opening-label">{fr ? 'Décembre 2025 · Jour 8' : 'December 2025 · Day 8'}</p>
        <h1 id="advent-title">Advent <em>of Code</em></h1>
      </div>
      <p>{fr ? 'Deux câbles relient déjà A, B et C. Que se passe-t-il si on examine ensuite la paire A–B ?' : 'Two cables already connect A, B and C. What happens when we check the A–B pair next?'}</p>
    </header>
    <ConnectionsBoard initialPoints={loopStations} initialStep={2} language={language} />
    <a className="cross-link" href={siteHref('/laboratoire/?connexions=boucle#connexions')}>
      {fr ? 'Déplacer les stations dans le Lab' : 'Move the stations in the Lab'} <ArrowUpRight size={17} aria-hidden="true" />
    </a>
  </section>;
}
