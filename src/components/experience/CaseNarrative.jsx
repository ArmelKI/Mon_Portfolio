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

const layouts = { ankata: TripNarrative, 'tns-prospector': KanbanNarrative, 'axinafa-ai': SalesNarrative, 'axiane-cabinets': CareNarrative };

export default function CaseNarrative(props) {
  const { project } = props;
  const Layout = layouts[project.slug];
  return <Layout {...props} story={caseStoryFor(project.slug)} />;
}
