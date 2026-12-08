import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useLocationSearch } from '../../useBrowserState';
import { loopStations, stations } from '../../world/connections';
import ConnectionsBoard from './ConnectionsBoard';

const scenarioPoints = { stations, boucle: loopStations };

export default function ConnectionsLab() {
  const { language, siteHref } = useLanguage();
  const fr = language === 'fr';
  const search = useLocationSearch();
  const scenario = new URLSearchParams(search).get('connexions') === 'boucle' ? 'boucle' : 'stations';

  function choose(id) {
    const url = new URL(location.href);
    if (id === 'stations') url.searchParams.delete('connexions');
    else url.searchParams.set('connexions', id);
    url.hash = 'connexions';
    if (url.href === location.href) return;
    history.replaceState(history.state, '', url);
    window.dispatchEvent(new PopStateEvent('popstate', { state: history.state }));
  }

  return <section className="gradient-lab terrain-shell" id="connexions" aria-labelledby="connections-title">
    <div className="gradient-copy">
      <h2 id="connections-title">{fr ? 'Relie les stations.' : 'Connect the stations.'}</h2>
      <p>{fr ? 'Examine les paires par distance croissante. Si deux stations sont déjà reliées, la paire compte dans le parcours et le groupe reste le même. Déplace ensuite une station pour changer l’ordre.' : 'Check pairs in order of increasing distance. If two stations are already connected, the pair still counts as checked and the group stays the same. Move a station to change the order.'}</p>
      <div className="connection-scenarios" role="group" aria-label={fr ? 'Disposition des stations' : 'Station layout'}>
        <button type="button" aria-pressed={scenario === 'stations'} onClick={() => choose('stations')}>{fr ? 'Dix stations' : 'Ten stations'}</button>
        <button type="button" aria-pressed={scenario === 'boucle'} onClick={() => choose('boucle')}>{fr ? 'Boucle à éviter' : 'A cycle to avoid'}</button>
      </div>
      <a className="cross-link" href={siteHref('/projets/advent-of-code/')}>{fr ? 'Voir l’exercice et les sorties Python' : 'See the exercise and the Python output'}<ArrowUpRight size={16} aria-hidden="true" /></a>
    </div>
    <ConnectionsBoard key={scenario} initialPoints={scenarioPoints[scenario]} language={language} editable />
  </section>;
}
