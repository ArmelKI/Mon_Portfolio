import { localizeHref } from '../../data/language-routes';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { caseStoryFor } from '../../data/case-stories';
import { getText } from '../../data/projects';
import './case-narrative.css';

function StorySteps({ story, language }) {
  return <ol className="story-steps">
    {story.steps.map(([title, detail], index) => <li key={title.en}>
      <span className="story-step-number" aria-hidden="true">{index + 1}</span>
      <div><h3>{getText(title, language)}</h3><p>{getText(detail, language)}</p></div>
    </li>)}
  </ol>;
}

function Contribution({ story, language }) {
  return <p className="story-contribution"><strong>{language === 'fr' ? 'Mon rôle' : 'My role'}</strong>{getText(story.contribution, language)}</p>;
}

function TripNarrative({ story, project, language, gallery, actions }) {
  const fr = language === 'fr';
  return <>
    <section className="case-narrative trip-narrative" aria-labelledby="narrative-title">
      <header>
        <h2 id="narrative-title">{getText(story.title, language)}</h2>
        <Contribution story={story} language={language} />
      </header>
      <StorySteps story={story} language={language} />
      <p className="story-evidence-note">{getText(project.limitations, language)}</p>
      <a className="cross-link" href="#captures">{fr ? 'Revoir les écrans du trajet' : 'See the trip screens again'} <ArrowDown size={16} aria-hidden="true" /></a>
    </section>
    {gallery}
    {actions}
  </>;
}

function KanbanNarrative({ story, project, language, gallery, video, actions }) {
  return <>
    <section className="case-narrative kanban-narrative" aria-labelledby="narrative-title">
      <div>
        <h2 id="narrative-title">{getText(story.title, language)}</h2>
        <Contribution story={story} language={language} />
        <StorySteps story={story} language={language} />
      </div>
      <div>{video}<p className="story-evidence-note">{getText(project.limitations, language)}</p></div>
    </section>
    {actions}
    {gallery}
  </>;
}

function SalesNarrative({ story, project, language, gallery, video, actions }) {
  const fr = language === 'fr';
  return <>
    <section className="case-narrative sales-narrative" aria-labelledby="narrative-title">
      <h2 id="narrative-title">{getText(story.title, language)}</h2>
      <p>{fr ? 'Une saisie alimente l’historique. Le prototype calcule ensuite un pré-score indicatif à partir de trois notes pondérées.' : 'An entry becomes part of the sales history. The prototype then calculates an indicative preliminary score from three weighted factors.'}</p>
      <ul className="sales-factors">
        {story.factors.map(({ weight, label, detail }) => <li key={label.en}>
          <strong>{getText(label, language)}</strong><span>{weight} %</span>
          <div className="factor-track" aria-hidden="true"><div style={{ width: `${weight}%` }} /></div>
          <p>{getText(detail, language)}</p>
        </li>)}
      </ul>
      <p className="story-evidence-note">{fr ? 'Ce chiffre sert à expliquer le calcul dans le prototype. Il ne représente ni une décision de crédit ni un score validé.' : 'The figure explains the calculation in the prototype. It is not a lending decision or a validated credit score.'}</p>
      <Contribution story={story} language={language} />
      <a className="cross-link" href="#video">{fr ? 'Voir l’export du dossier en vidéo' : 'Watch the report export'} <ArrowDown size={16} aria-hidden="true" /></a>
    </section>
    {video}
    {actions}
    {gallery}
    <p className="story-evidence-note">{getText(project.limitations, language)}</p>
  </>;
}

function CareNarrative({ story, project, language, gallery, video, actions }) {
  const fr = language === 'fr';
  return <>
    <section className="case-narrative care-narrative" aria-labelledby="narrative-title">
      <h2 id="narrative-title">{getText(story.title, language)}</h2>
      <StorySteps story={story} language={language} />
      <div className="care-narrative-note">
        <Contribution story={story} language={language} />
        <div>
          <p>{getText(project.challenge, language)}</p>
          <a className="cross-link" href={project.demoUrl} target="_blank" rel="noreferrer">{getText(project.demoLabel, language)} <ArrowUpRight size={17} aria-hidden="true" /></a>
          <a className="cross-link" href="#video">{fr ? 'Voir le parcours' : 'Watch the walkthrough'} <ArrowDown size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
    {video}
    <p className="story-evidence-note">{getText(project.limitations, language)}</p>
    {actions}
    <details className="case-source-gallery">
      <summary>{fr ? 'Revoir les captures en grand' : 'See the screenshots at full size'} <ArrowRight size={17} aria-hidden="true" /></summary>
      {gallery}
    </details>
  </>;
}

function AcademyNarrative({ story, project, language, gallery, actions }) {
  return <>
    <section className="case-narrative academy-narrative" aria-labelledby="narrative-title">
      <div>
        <h2 id="narrative-title">{getText(story.title, language)}</h2>
        <Contribution story={story} language={language} />
      </div>
      <div>
        <StorySteps story={story} language={language} />
        <p className="story-evidence-note">{getText(project.limitations, language)}</p>
      </div>
    </section>
    {gallery}
    {actions}
  </>;
}

function ImexNarrative({ story, project, language, gallery, video, actions }) {
  const fr = language === 'fr';
  return <>
    <section className="case-narrative imex-narrative" aria-labelledby="narrative-title">
      <header>
        <h2 id="narrative-title">{getText(story.title, language)}</h2>
        <Contribution story={story} language={language} />
      </header>
      <div>
        <StorySteps story={story} language={language} />
        <p className="story-evidence-note">{getText(project.limitations, language)}</p>
        <div className="imex-evidence-links">
          <a className="cross-link" href="#video">{fr ? 'Voir le parcours filmé' : 'Watch the walkthrough'} <ArrowDown size={16} aria-hidden="true" /></a>
          <a className="cross-link" href="#captures">{fr ? 'Voir le panier et le formulaire dans IM-EX' : 'See the basket and form in IM-EX'} <ArrowDown size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
    {video}
    {gallery}
    {actions}
  </>;
}

function ReportingNarrative({ story, project, language, gallery, video, actions }) {
  const fr = language === 'fr';
  return <>
    <section className="case-narrative reporting-narrative" aria-labelledby="narrative-title">
      <header>
        <h2 id="narrative-title">{getText(story.title, language)}</h2>
        <Contribution story={story} language={language} />
      </header>
      <StorySteps story={story} language={language} />
      <p className="story-evidence-note">{getText(project.limitations, language)}</p>
      <a className="cross-link" href="#video">{fr ? 'Voir la relecture et l’export dans Django' : 'Watch the review and export in Django'} <ArrowDown size={16} aria-hidden="true" /></a>
    </section>
    {video}
    {gallery}
    {actions}
  </>;
}

function RentwiseNarrative({ story, project, language, gallery, video, actions }) {
  const fr = language === 'fr';
  return <>
    <section className="case-narrative rentwise-narrative" aria-labelledby="narrative-title">
      <header>
        <h2 id="narrative-title">{getText(story.title, language)}</h2>
        <Contribution story={story} language={language} />
      </header>
      <div>
        <StorySteps story={story} language={language} />
        <p className="story-evidence-note">{getText(project.limitations, language)}</p>
        <a className="cross-link" href="#captures">{fr ? 'Voir les deux graphiques dans Rentwise' : 'See both charts in Rentwise'} <ArrowDown size={16} aria-hidden="true" /></a>
      </div>
    </section>
    {gallery}
    {video}
    {actions}
  </>;
}

function TondtengaNarrative({ story, project, language, gallery, actions }) {
  const fr = language === 'fr';
  return <>
    {gallery}
    <section className="case-narrative tondtenga-narrative" aria-labelledby="narrative-title">
      <header>
        <h2 id="narrative-title">{getText(story.title, language)}</h2>
        <Contribution story={story} language={language} />
        <p className="story-evidence-note">{getText(project.limitations, language)}</p>
      </header>
      <StorySteps story={story} language={language} />
      <a className="cross-link" href="#reprise">{fr ? 'Rejouer les deux envois' : 'Replay both submissions'}</a>
    </section>
    {actions}
  </>;
}

function OpportunityNarrative({ story, project, language, gallery, actions }) {
  const fr = language === 'fr';
  return <>
    <section className="case-narrative opportunity-narrative" aria-labelledby="narrative-title">
      <header>
        <h2 id="narrative-title">{getText(story.title, language)}</h2>
        <Contribution story={story} language={language} />
      </header>
      <StorySteps story={story} language={language} />
      <p className="story-evidence-note">{fr ? 'L’essai couvre le rapprochement. L’ingestion et la gestion des comptes restent dans la version de développement.' : 'The exercise covers matching. Ingestion and account management remain in the development version.'}</p>
      <a className="cross-link" href={localizeHref('/laboratoire/#rapprochement', language)}>{fr ? 'Retrouver l’expérience dans le Lab' : 'Find this experiment in the Lab'} <ArrowUpRight size={17} aria-hidden="true" /></a>
    </section>
    {gallery}
    <p className="story-evidence-note">{getText(project.limitations, language)}</p>
    {actions}
  </>;
}

function DirectoryNarrative({ story, project, language, gallery, video, actions }) {
  const fr = language === 'fr';
  return <>
    <section className="case-narrative directory-narrative" aria-labelledby="narrative-title">
      <aside className="directory-note">
        <h2 id="narrative-title">{getText(story.title, language)}</h2>
        <Contribution story={story} language={language} />
        <a className="cross-link" href={project.demoUrl} target="_blank" rel="noreferrer">{getText(project.demoLabel, language)} <ArrowUpRight size={17} aria-hidden="true" /></a>
      </aside>
      <StorySteps story={story} language={language} />
    </section>
    {video}
    <p className="story-evidence-note">{getText(project.limitations, language)}</p>
    {actions}
    {gallery}
    <p className="story-evidence-note">{fr ? 'La sauvegarde peut se faire depuis le guide ouvert plus haut. La copie se retrouve dans la rubrique « Hors ligne » du même navigateur.' : 'Save from the guide linked above. The copy appears in the Offline section in the same browser.'}</p>
  </>;
}

function GameNarrative({ story, project, language, gallery, actions }) {
  const fr = language === 'fr';
  return <>
    <section className="case-narrative game-narrative" aria-labelledby="narrative-title">
      <h2 id="narrative-title">{getText(story.title, language)}</h2>
      <div className="game-narrative-body">
        <StorySteps story={story} language={language} />
        <div>
          <Contribution story={story} language={language} />
          <a className="cross-link" href={localizeHref('/laboratoire/#atelier-civilisation', language)}>{fr ? 'Comparer deux recherches de chemin' : 'Compare two pathfinding searches'} <ArrowUpRight size={17} aria-hidden="true" /></a>
          <p className="story-evidence-note">{getText(project.limitations, language)}</p>
        </div>
      </div>
    </section>
    {actions}
    {gallery}
  </>;
}

function WaliparkNarrative({ story, project, language, gallery }) {
  return (
    <section className="case-narrative walipark-narrative" aria-labelledby="narrative-title">
      <div>
        <h2 id="narrative-title">{getText(story.title, language)}</h2>
        <Contribution story={story} language={language} />
        <StorySteps story={story} language={language} />
        <p className="story-evidence-note">{getText(project.limitations, language)}</p>
      </div>
      {gallery}
    </section>
  );
}

function CompressionNarrative({ story, project, language, gallery, actions }) {
  const fr = language === 'fr';
  return <>
    <section className="case-narrative compression-narrative" aria-labelledby="narrative-title">
      <header>
        <h2 id="narrative-title">{getText(story.title, language)}</h2>
        <Contribution story={story} language={language} />
      </header>
      <div>
        <StorySteps story={story} language={language} />
        <p className="story-evidence-note">{getText(project.result, language)}</p>
        <a className="cross-link" href="#captures">{fr ? 'Ouvrir les captures de la recette' : 'Open the test run screenshots'} <ArrowDown size={16} aria-hidden="true" /></a>
      </div>
    </section>
    {gallery}
    {actions}
  </>;
}

function TierisNarrative({ story, language, gallery }) {
  return <>
    <section className="case-narrative tieris-context" aria-labelledby="narrative-title">
      <header>
        <h2 id="narrative-title">{getText(story.title, language)}</h2>
        <Contribution story={story} language={language} />
      </header>
      <StorySteps story={story} language={language} />
    </section>
    {gallery}
  </>;
}

function TieksonNarrative({ story, language, gallery, video }) {
  return <>
    <section className="case-narrative tiekson-narrative" aria-labelledby="narrative-title">
      <header>
        <h2 id="narrative-title">{getText(story.title, language)}</h2>
        <Contribution story={story} language={language} />
      </header>
      <StorySteps story={story} language={language} />
    </section>
    {video}
    {gallery}
  </>;
}

function CompilerNarrative({ story, language }) {
  return <section className="case-narrative sql-story" aria-labelledby="narrative-title">
    <header>
      <h2 id="narrative-title">{getText(story.title, language)}</h2>
      <Contribution story={story} language={language} />
    </header>
    <StorySteps story={story} language={language} />
  </section>;
}

function CatalogueNarrative({ story, project, language, gallery }) {
  return <>
    <section className="case-narrative catalogue-story" aria-labelledby="narrative-title">
      <div>
        <h2 id="narrative-title">{getText(story.title, language)}</h2>
        <Contribution story={story} language={language} />
        <p className="story-evidence-note">{getText(project.limitations, language)}</p>
        <a className="cross-link" href={story.notebook}>{language === 'fr' ? 'Ouvrir le notebook' : 'Open the notebook'} <ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
      <StorySteps story={story} language={language} />
    </section>
    {gallery}
  </>;
}

function RegisterNarrative({ story, project, language, gallery, video, actions }) {
  const fr = language === 'fr';
  return <>
    <section className="case-narrative register-narrative" aria-labelledby="narrative-title">
      <header>
        <h2 id="narrative-title">{getText(story.title, language)}</h2>
        <p>{getText(story.contribution, language)}</p>
        <p className="story-evidence-note">{getText(project.limitations, language)}</p>
      </header>
      <StorySteps story={story} language={language} />
    </section>
    {video}
    {actions}
    <details className="case-source-gallery">
      <summary>{fr ? 'Voir les captures en grand' : 'See the screenshots at full size'}<ArrowRight size={16} aria-hidden="true" /></summary>
      {gallery}
    </details>
  </>;
}

function GlowNarrative({ story, project, language, gallery, video }) {
  const fr = language === 'fr';
  return <>
    <section className="case-narrative glow-story" aria-labelledby="narrative-title">
      <header>
        <h2 id="narrative-title">{getText(story.title, language)}</h2>
        <Contribution story={story} language={language} />
        <p className="story-evidence-note">{getText(project.limitations, language)}</p>
      </header>
      <StorySteps story={story} language={language} />
    </section>
    {video}
    {gallery}
    <a className="cross-link" href={project.demoUrl} target="_blank" rel="noreferrer">
      {fr ? 'Ouvrir le catalogue complet' : 'Open the full catalogue'} <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  </>;
}

function SalonNarrative({ story, project, language, gallery, video, actions }) {
  return <>
    <section className="case-narrative salon-story" aria-labelledby="narrative-title">
      <header>
        <h2 id="narrative-title">{getText(story.title, language)}</h2>
        <Contribution story={story} language={language} />
        <p className="story-evidence-note">{getText(project.limitations, language)}</p>
      </header>
      <StorySteps story={story} language={language} />
    </section>
    {video}
    {actions}
    {gallery}
  </>;
}

function MiraNarrative({ story, project, language, gallery, video }) {
  return <>
    <section className="case-narrative mira-story" aria-labelledby="narrative-title">
      <header>
        <h2 id="narrative-title">{getText(story.title, language)}</h2>
        <Contribution story={story} language={language} />
        <p className="story-evidence-note">{getText(project.limitations, language)}</p>
      </header>
      <StorySteps story={story} language={language} />
    </section>
    {video}
    {gallery}
  </>;
}

function AdventNarrative({ story, project, language, gallery, video }) {
  const fr = language === 'fr';
  const format = new Intl.NumberFormat(fr ? 'fr-FR' : 'en-GB');
  return <>
    <section className="case-narrative advent-story" aria-labelledby="narrative-title">
      <header>
        <h2 id="narrative-title">{getText(story.title, language)}</h2>
        <Contribution story={story} language={language} />
        <p className="story-evidence-note">{getText(project.limitations, language)}</p>
      </header>
      <StorySteps story={story} language={language} />
    </section>
    <section className="advent-runs" aria-labelledby="advent-runs-title">
      <h2 id="advent-runs-title">{fr ? 'Sorties sur les six stations' : 'Output for the six stations'}</h2>
      <ul>
        {story.results.map(({ value, label }) => <li key={label.en}><span>{getText(label, language)}</span><strong>{format.format(value)}</strong></li>)}
      </ul>
      <div className="advent-source-links">
        <a className="cross-link" href="/assets/documents/advent-circuits-exemple.csv" download>{fr ? 'Télécharger les coordonnées fictives' : 'Download the fictional coordinates'}</a>
        <a className="cross-link" href="https://adventofcode.com/2025/day/8" target="_blank" rel="noreferrer">
          {fr ? 'Lire le problème d’origine' : 'Read the original puzzle'} <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
    {video}
    {gallery}
  </>;
}

function MotoNarrative({ story, project, language, gallery, video, actions }) {
  const fr = language === 'fr';
  return <>
    <section className="case-narrative moto-narrative" aria-labelledby="narrative-title">
      <header>
        <h2 id="narrative-title">{getText(story.title, language)}</h2>
        <Contribution story={story} language={language} />
        <p className="story-evidence-note">{getText(project.limitations, language)}</p>
        <a className="cross-link" href="#architecture">{fr ? 'Suivre les données jusqu’à PostgreSQL' : 'Follow the data through to PostgreSQL'} <ArrowDown size={16} aria-hidden="true" /></a>
      </header>
      <StorySteps story={story} language={language} />
    </section>
    {video}
    {gallery}
    {actions}
  </>;
}

const layouts = {
  mototigui: MotoNarrative,
  'advent-of-code': AdventNarrative,
  'delices-de-mira': MiraNarrative,
  'salon-shine': SalonNarrative,
  'glow-soft': GlowNarrative,
  'quick-menu-africa': RegisterNarrative,
  'netflix-catalogue': CatalogueNarrative,
  sql67: CompilerNarrative,
  ankata: TripNarrative,
  'tns-prospector': KanbanNarrative,
  'axinafa-ai': SalesNarrative,
  'axiane-cabinets': CareNarrative,
  'axiane-academy': AcademyNarrative,
  'school-reporting': ReportingNarrative,
  'imex-horizon': ImexNarrative,
  'rentwise-africa': RentwiseNarrative,
  tondtenga: TondtengaNarrative,
  walipark: WaliparkNarrative,
  pycompressor: CompressionNarrative,
  'tieris-fashion': TierisNarrative,
  'le-tiekson': TieksonNarrative,
  fasopport: OpportunityNarrative,
  'faso-pratique': DirectoryNarrative,
  civilisation: GameNarrative,
};

export default function CaseNarrative(props) {
  const { project } = props;
  const Layout = layouts[project.slug];
  return <Layout {...props} story={caseStoryFor(project.slug)} />;
}
