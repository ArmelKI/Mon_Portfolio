import { localizeHref } from '../../data/language-routes';
import { ArrowDown, ArrowUpRight, FileSearch, FolderDown, Gamepad2, Play, WifiOff } from 'lucide-react';
import { repairGuideUrl } from '../../data/case-stories';
import { getText } from '../../data/projects';
import { MatchingEvidence } from './MatchingLab';
import matchingProof from '../../data/fasopport-sample.json';
import './project-proof-opening.css';

export function OpportunityOpening({ language }) {
  const fr = language === 'fr';
  return <section id="rapprochement" className="case-opening opportunity-opening" aria-labelledby="opportunity-title">
    <div className="opportunity-lead">
      <p className="case-opening-label"><FileSearch size={17} aria-hidden="true" />{fr ? 'Recherche d’opportunités · Avis fictifs' : 'Opportunity search · Fictional tenders'}</p>
      <h1 id="opportunity-title">Fas’Opport</h1>
      <p>{fr ? 'Un atelier de formation et un marché de maintenance arrivent dans la même veille. Lequel est pertinent pour ton entreprise ?' : 'A training workshop and a maintenance contract appear in the same feed. Which one fits your business?'}</p>
      <a className="cross-link" href="#opportunity-evidence">{fr ? 'Comparer des profils fictifs' : 'Compare sample profiles'} <ArrowDown size={16} aria-hidden="true" /></a>
    </div>
    <div className="opportunity-evidence" id="opportunity-evidence">
      <h2>{fr ? 'L’avis correspond-il au profil ?' : 'Does the tender match the profile?'}</h2>
      <MatchingEvidence chart />
      <p>{fr ? 'Six résultats calculés à l’avance par le moteur PHP. Change l’avis ou le profil pour comparer.' : 'Six results computed in advance by the PHP engine. Change the tender or profile to compare.'}</p>
      <noscript><p>{fr
        ? `Sur l’avis réseau, le profil maintenance obtient ${matchingProof.maintenance.network.score} points et celui de formation ${matchingProof.training.network.score}.`
        : `For the network tender, the maintenance profile scores ${matchingProof.maintenance.network.score}, and the training profile scores ${matchingProof.training.network.score}.`}</p></noscript>
    </div>
  </section>;
}

export function DirectoryOpening({ project, language }) {
  const fr = language === 'fr';
  const mobile = project.gallery[1];
  return <section className="case-opening directory-opening" aria-labelledby="directory-title">
    <div className="directory-intro">
      <p className="case-opening-label"><WifiOff size={17} aria-hidden="true" />{fr ? 'Annuaire de proximité · Bobo-Dioulasso' : 'Local directory · Bobo-Dioulasso'}</p>
      <h1 id="directory-title">Faso Pratique</h1>
      <p>{fr ? 'Tu as trouvé un atelier pour réparer ton téléphone. Qu’est-ce que tu peux garder sous la main pour préparer la visite, même si le réseau se coupe ?' : 'You found a shop to repair your phone. What can you keep on hand for the visit if you lose your connection?'}</p>
      <a className="case-opening-action" href={repairGuideUrl} target="_blank" rel="noreferrer"><FolderDown size={18} aria-hidden="true" />{fr ? 'Ouvrir le guide à enregistrer' : 'Open the guide you can save'}<ArrowUpRight size={17} aria-hidden="true" /></a>
      <p className="directory-steps"><span>{fr ? 'Lire' : 'Read'}</span><span>{fr ? 'Enregistrer' : 'Save'}</span><span>{fr ? 'Relire hors ligne' : 'Read offline'}</span></p>
    </div>
    <figure className="directory-screen">
      <img src={mobile.src} alt={getText(mobile.alt, language)} width={mobile.width} height={mobile.height} decoding="async" />
      <figcaption>{fr ? 'Le guide et sa commande de sauvegarde sur téléphone.' : 'The guide and its offline save action on a phone.'}</figcaption>
    </figure>
  </section>;
}

export function GameOpening({ project, language }) {
  const fr = language === 'fr';
  const screen = project.media;
  return <section className="case-opening game-opening" aria-labelledby="game-title">
    <header>
      <div>
        <p className="case-opening-label"><Gamepad2 size={17} aria-hidden="true" />{fr ? 'Stratégie au tour par tour · Projet d’équipe' : 'Turn-based strategy · Team project'}</p>
        <h1 id="game-title">{fr ? 'Les Incivilisés' : 'The Uncivilized'}</h1>
      </div>
      <p>{fr ? 'Lance une partie et passe un tour. Le navigateur exécute le même moteur de jeu C que la version SDL2.' : 'Start a game and advance a turn. Your browser runs the C game engine used by the SDL2 version.'}</p>
    </header>
    <figure className="game-screen">
      <img src={screen.src} alt={getText(screen.alt, language)} width={screen.width} height={screen.height} decoding="async" />
      <figcaption>
        <a className="case-opening-action" href={localizeHref(project.demoUrl, language)} target="_blank" rel="noreferrer"><Play size={18} aria-hidden="true" />{getText(project.demoLabel, language)}<ArrowUpRight size={17} aria-hidden="true" /></a>
        <span>{getText(screen.caption, language)}</span>
      </figcaption>
    </figure>
  </section>;
}
