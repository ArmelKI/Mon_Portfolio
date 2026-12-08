import { useState } from 'react';
import { flushSync } from 'react-dom';
import { Activity, ArrowDownRight, ArrowLeft, ArrowUpRight, BrainCircuit, CirclePlay, FileText, Github, GitFork, Mail, Network, Search, Server, Terminal } from 'lucide-react';
import { editorial, journal, orderedProjects, projectHref, projectName, themes } from '../../data/traversees';
import { chapterHref, journeyChapters, journeyFilters, journeyProfile, journeyTimeline } from '../../data/chapters';
import { getText } from '../../data/projects';
import { profile } from '../../data/profile';
import { useLanguage } from '../../context/LanguageContext';
import Capabilities from '../sections/Capabilities';
import ExperienceEducation from '../sections/ExperienceEducation';
import SelectedCredentials from '../sections/SelectedCredentials';
import Contact from '../sections/Contact';
import Workshop from '../sections/Workshop';
import Coordination from './Coordination';
import MatchingLab from './MatchingLab';
import JourneyRoom from './JourneyRoom';
import CaseGallery from './CaseGallery';
import GradientLab from './GradientLab';
import ConnectionsLab from './ConnectionsLab';
import NeuralLab from './NeuralLab';
import QuorumLab from './QuorumLab';
import ProjectReel from './ProjectReel';
import ProjectStage from './ProjectStage';
import { hasProjectStage, openingProjects } from '../../data/project-compositions';
import CaseOpening from './CaseOpening';
import CaseNarrative from './CaseNarrative';
import SqlCompilerProof from './SqlCompilerProof';
import './motion-rooms.css';

const normalize = (value) => value.toLocaleLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');

function PageIntro({ label, title, description, children }) {
  return (
    <header className="page-intro terrain-shell">
      <p className="display-kicker">{label}</p>
      <h1>{title}</h1>
      {description && <p className="page-lede">{description}</p>}
      {children}
    </header>
  );
}

function ProjectThumbnail({ project, language, card = false }) {
  const media = (card && project.cover) || project.media;
  return media ? (
    <img src={media.src} alt={getText(media.alt, language)} width={media.width} height={media.height} loading="lazy" decoding="async" />
  ) : (
    <span className="project-empty-cover" aria-hidden="true">{projectName(project, language)}</span>
  );
}

export function ProjectsPage() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const [chapter, setChapter] = useState(() => {
    const filter = new URLSearchParams(location.search).get('filtre');
    return filter && (Object.hasOwn(editorial, filter) || Object.hasOwn(themes, filter)) ? filter : 'all';
  });
  const [search, setSearch] = useState('');
  const [withDemo, setWithDemo] = useState(() => new URLSearchParams(location.search).get('demo') === '1');
  const groups = { ...editorial, ...themes };
  const cleanSearch = normalize(search.trim());
  const matches = orderedProjects.filter(project => (chapter === 'all' || groups[chapter].slugs.includes(project.slug))
    && (!withDemo || project.demoUrl)
    && normalize([getText(project.title, language), getText(project.summary ?? project.description, language), ...project.stack].join(' ')).includes(cleanSearch));
  const groupsToShow = chapter !== 'all'
    ? [[chapter, groups[chapter]]]
    : Object.entries(editorial);

  return (
    <main id="contenu" className="crossing-content">
      <ProjectReel language={language} />
      <div id="dossiers" className="terrain-shell dossier-index">
        <div className="dossier-tools">
          <label className="dossier-search"><Search aria-hidden="true" /><span className="sr-only">{fr ? 'Rechercher un projet' : 'Search projects'}</span><input type="search" value={search} placeholder={fr ? 'Nom, sujet ou technologie' : 'Name, topic or technology'} onChange={event => setSearch(event.target.value)} /></label>
          <label className="dossier-category">
            <span className="sr-only">{fr ? 'Catégorie de projets' : 'Project category'}</span>
            <select value={chapter} onChange={event => setChapter(event.target.value)}>
              <option value="all">{fr ? 'Toutes les catégories' : 'All categories'}</option>
              <optgroup label={fr ? 'Sélection' : 'Collection'}>{Object.entries(editorial).map(([id, group]) => <option key={id} value={id}>{group.title[language]}</option>)}</optgroup>
              <optgroup label={fr ? 'Domaines' : 'Subjects'}>{Object.entries(themes).map(([id, group]) => <option key={id} value={id}>{group.title[language]}</option>)}</optgroup>
            </select>
          </label>
          <label className="dossier-demo-filter"><input type="checkbox" checked={withDemo} onChange={event => setWithDemo(event.target.checked)} />{fr ? 'Avec une démo' : 'With a demo'}</label>
        </div>
        <p className="dossier-count" aria-live="polite">{matches.length} {fr ? 'projets' : 'projects'}</p>
        {groupsToShow.map(([key, group]) => {
          const cards = matches.filter(item => group.slugs.includes(item.slug));
          if (!cards.length) return null;
          return (
            <section key={key} className={`dossier-group dossier-group--${key}`} aria-labelledby={`group-${key}`}>
              <h2 id={`group-${key}`}>{group.title[language]}</h2>
              <div className="dossier-grid">
                {cards.map(project => (
                  <article key={project.slug} className="dossier-card" data-project={project.slug}>
                    <a href={projectHref(project.slug)}>
                      <figure className="dossier-cover"><ProjectThumbnail project={project} language={language} card /></figure>
                      <div className="dossier-card-body">
                        <p>{getText(project.status, language)}</p>
                        <h3>{projectName(project, language)} <ArrowUpRight aria-hidden="true" /></h3>
                        <p>{getText(project.summary ?? project.description, language)}</p>
                      </div>
                    </a>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
        {!matches.length && <p>{fr ? 'Aucun projet ne correspond à cette recherche.' : 'No projects match this search.'}</p>}
      </div>
    </main>
  );
}

function CaseActions({ project, language, copy, showDemo = true, showVideo = true }) {
  const fr = language === 'fr';
  const code = project.repoUrl ?? project.url;
  const visit = encodeURIComponent((fr ? 'Démonstration — ' : 'Walkthrough — ') + projectName(project, language));
  return (
    <div className="case-actions">
      {project.slug === 'fasopport' && <a className="cross-button cross-button--primary" href="/laboratoire/#rapprochement">{fr ? 'Comparer des profils fictifs' : 'Compare sample profiles'} <ArrowUpRight aria-hidden="true" /></a>}
      {project.slug === 'civilisation' && <a className="cross-link" href="/laboratoire/#atelier-civilisation">{fr ? 'Comparer deux recherches de chemin' : 'Compare two pathfinding searches'} <ArrowUpRight aria-hidden="true" /></a>}
      {showDemo && project.demoUrl && <a className="cross-button cross-button--primary" href={project.demoUrl} target={project.demoUrl.startsWith('/laboratoire/') ? undefined : '_blank'} rel="noreferrer">{getText(project.demoLabel, language) || copy.demo}<ArrowUpRight aria-hidden="true" /></a>}
      {project.recordedProof === 'sql67' && <a className="cross-button cross-button--primary" href="#execution">{fr ? 'Comparer les exécutions' : 'Compare runs'}<ArrowDownRight aria-hidden="true" /></a>}
      {showVideo && project.video && <a className="cross-button cross-button--paper" href="#video"><CirclePlay aria-hidden="true" />{fr ? 'Voir le parcours' : 'Watch the walkthrough'}</a>}
      {project.sampleExport && <a className="cross-button cross-button--paper" href={project.sampleExport.href} download><FileText aria-hidden="true" />{getText(project.sampleExport.label, language)}</a>}
      {code && <a className="cross-button cross-button--paper" href={code} target="_blank" rel="noreferrer"><Github aria-hidden="true" />{copy.code}</a>}
      {project.privateDemo && <a className="cross-link" href={`mailto:${profile.email}?subject=${visit}`}><Mail aria-hidden="true" />{fr ? 'Demander une visite' : 'Request a walkthrough'}</a>}
    </div>
  );
}

function CaseSystem({ project, language }) {
  return <aside className="case-system">
    <h2>{language === 'fr' ? 'Architecture & outils' : 'Architecture & tools'}</h2>
    {project.architecture?.length && <ol>{project.architecture.map((item, index) => <li key={getText(item, 'fr')}>{getText(item, language)}{index < project.architecture.length - 1 && <ArrowDownRight aria-hidden="true" />}</li>)}</ol>}
    <ul className="tech-list">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
  </aside>;
}

export function CasePage({ project }) {
  const { language, t } = useLanguage();
  const fr = language === 'fr';
  const notes = [[t.projects.problem, project.problem], [t.projects.built, project.built], [t.projects.challenge, project.challenge], [t.projects.result, project.result], [t.projects.state, project.limitations]].filter(([, value]) => value);
  const images = [project.media, ...(project.gallery ?? [])].filter(Boolean);
  const hasOpening = openingProjects.includes(project.slug);
  const stage = !hasOpening && hasProjectStage(project);
  const actions = <CaseActions project={project} language={language} copy={t.projects}
    showDemo={!hasOpening || project.slug === 'axinafa-ai'} showVideo={!hasOpening} />;
  const gallery = images.length > 1
    ? <CaseGallery key={project.slug} images={images} label={projectName(project, language)} language={language} />
    : !stage && project.media && <figure className={`case-image case-image--${project.slug}`}><ProjectThumbnail project={project} language={language} />{project.media.caption && <figcaption>{getText(project.media.caption, language)}</figcaption>}</figure>;
  const video = project.video && <section className="case-screen" id="video" aria-labelledby="video-title">
    <h2 id="video-title">{fr ? 'Parcours filmé' : 'Recorded walkthrough'}</h2>
    <p>{getText(project.video.summary, language)}</p>
    <video controls playsInline preload="none" poster={hasOpening ? project.media?.src : undefined} aria-labelledby="video-title"><source src={project.video.src} type="video/mp4" /><a href={project.video.src}>{fr ? 'Ouvrir la vidéo' : 'Open the video'}</a></video>
  </section>;
  const system = <CaseSystem project={project} language={language} />;
  return (
    <main id="contenu" className="crossing-content case-page">
      <div className="case-top terrain-shell"><a className="cross-link" href="/projets/"><ArrowLeft aria-hidden="true" />{fr ? 'Tous les projets' : 'All projects'}</a></div>
      {hasOpening ? <CaseOpening project={project} language={language} />
        : <PageIntro label={getText(project.status, language)} title={projectName(project, language)}
          description={getText(project.summary ?? project.description, language)}>{actions}</PageIntro>}
      <div className="terrain-shell case-file">
        {hasOpening ? <>
          <CaseNarrative project={project} language={language} actions={actions} gallery={gallery} video={video} />
          <details className="case-story-technical" id="architecture" open={location.hash === '#architecture' || undefined}>
            <summary>{fr ? 'Consulter les détails techniques' : 'Read the technical details'}</summary>
            {system}
            {project.challenge && <p className="story-evidence-note">{getText(project.challenge, language)}</p>}
          </details>
        </> : <>
          {stage && <ProjectStage project={project} language={language} />}
          {gallery}
          {project.slug === 'sql67' && <SqlCompilerProof />}
          <div className="case-file-body">
            {notes.length > 0 && <section aria-label={fr ? 'Étude de cas' : 'Case study'}>
              {notes.map(([heading, content]) => <div className="case-section" key={heading}><h2>{heading}</h2><p>{getText(content, language)}</p></div>)}
            </section>}
            {project.highlights && <section className="case-section"><h2>{fr ? 'Ce que le projet montre' : 'What the project demonstrates'}</h2>
              <ul>{getText(project.highlights, language).map(item => <li key={item}>{item}</li>)}</ul>
            </section>}
            {system}
          </div>
          {video}
        </>}
      </div>
    </main>
  );
}

export function JourneyPage() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const [filter, setFilter] = useState('all');
  const milestones = filter === 'all' ? journeyTimeline : journeyTimeline.filter(step => step.tags.includes(filter));

  function readStop(id) {
    if (filter !== 'all') flushSync(() => setFilter('all'));
    const detail = document.getElementById(id)?.querySelector('details');
    if (detail) detail.open = true;
  }

  return (
    <main id="contenu" className="crossing-content living-journal">
      <JourneyRoom onRead={readStop} />
      <section id="recits" className="terrain-shell journey-stories" aria-labelledby="journey-stories-title">
        <div className="journey-stories-index">
          <h2 id="journey-stories-title">{fr ? 'Les chapitres' : 'The chapters'}</h2>
          <nav aria-labelledby="journey-stories-title">
            {journeyChapters.map(chapter => <a href={chapterHref(chapter.id)} key={chapter.id}>
              <span><strong>{chapter.title[language]}</strong><small>{chapter.summary[language]}</small></span>
              <ArrowDownRight size={16} aria-hidden="true" />
            </a>)}
          </nav>
          <div className="journey-story-links">
            <a className="cross-link" href="#chronologie">{fr ? 'Voir la chronologie' : 'See the timeline'} <ArrowDownRight size={14} aria-hidden="true" /></a>
            <a className="cross-link" href="#chapitres">{fr ? 'Revenir à la carte' : 'Back to the map'} <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="journey-stories-narrative">
          {journeyChapters.map(chapter => <article id={chapter.id} className="journey-story" key={chapter.id}>
            <h3>{chapter.title[language]}</h3>
            <p>{chapter.story[language]}</p>
            <div className="journey-story-links">
              {chapter.links.map(link => <a className="cross-link" href={link.href} key={link.href}>{link.label[language]} <ArrowUpRight size={14} aria-hidden="true" /></a>)}
            </div>
          </article>)}
        </div>
      </section>
      <section id="chronologie" className="terrain-shell journey-chronology" aria-labelledby="chronology-title">
        <h2 id="chronology-title">{fr ? 'Les étapes du parcours' : 'Journey timeline'}</h2>
        <div className="journey-filters" role="group" aria-label={fr ? 'Filtrer les étapes' : 'Filter milestones'}>
          {Object.entries(journeyFilters).map(([id, label]) => <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>{label[language]}</button>)}
        </div>
        <p className="journey-filter-count" role="status">{fr ? `${milestones.length} étapes` : `${milestones.length} milestones`}</p>
        <ol>
          {milestones.map(step => <li key={step.id} id={step.id}>
            <p className="journey-step-meta">{step.period[language]}{step.place && <span>{step.place}</span>}</p>
            <div>
              <h3>{step.title[language]}</h3>
              <p>{step.summary[language]}</p>
              <details className="journey-step-detail">
                <summary>{fr ? 'Lire cette étape' : 'Read this milestone'}</summary>
                <p>{step.detail[language]}</p>
                {step.links?.map(link => <a className="cross-link" key={link.href} href={link.href}>{link.label[language]} <ArrowUpRight size={14} aria-hidden="true" /></a>)}
              </details>
              <a className="cross-link" href={chapterHref(step.chapter)}>
                {journeyChapters.find(chapter => chapter.id === step.chapter).title[language]}<ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </li>)}
        </ol>
      </section>
      <div className="terrain-shell journal-body">
        <figure className="journal-portrait"><img src="/assets/images/armel-portrait.webp" alt="Armel Stéphane Novak KI" width="1200" height="1200" loading="lazy" decoding="async" /><figcaption>Armel Stéphane Novak KI</figcaption></figure>
        <div>
          <article id="portrait" className="journal-entry">
            <p className="display-kicker">{fr ? 'À propos' : 'About me'}</p>
            <h2>{journeyProfile.motto[language]}</h2>
            <p>{journeyProfile.long[language]}</p>
          </article>
          {journal.map((entry) => <article id={entry.id} className="journal-entry" key={entry.id}>
            <p className="display-kicker">{entry.title} · {entry.region[language]}</p>
            <h2>{entry.chapter[language]}</h2>
            <p>{entry.story[language]}</p>
            <a className="cross-link" href={entry.proof.href}>{entry.proof.label[language]}<ArrowUpRight aria-hidden="true" /></a>
          </article>)}
        </div>
      </div>
      <ExperienceEducation />
      <Capabilities />
      <SelectedCredentials />
      <Contact />
    </main>
  );
}

export function LabPage() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  return (
    <main id="contenu" className="crossing-content">
      <section className="lab-opening">
        <div>
          <h1>Armel’s <em>Lab</em></h1>
          <p>{fr ? 'Change les paramètres et regarde comment les algorithmes réagissent.' : 'Change the settings and see how the algorithms respond.'}</p>
        </div>
        <nav className="lab-stations" aria-label={fr ? 'Expériences du laboratoire' : 'Lab experiments'}>
          <a href="#reseau"><BrainCircuit aria-hidden="true" /><span>{fr ? 'Entraîner un réseau' : 'Train a network'}</span><ArrowDownRight aria-hidden="true" /></a>
          <a href="#agents"><Network aria-hidden="true" /><span>{fr ? 'Coordonner trois agents' : 'Coordinate three agents'}</span><ArrowDownRight aria-hidden="true" /></a>
          <a href="#quorum"><Server aria-hidden="true" /><span>{fr ? 'Couper un nœud' : 'Take a node offline'}</span><ArrowDownRight aria-hidden="true" /></a>
          <a href="#gradient"><Activity aria-hidden="true" /><span>{fr ? 'Trouver un minimum' : 'Find a minimum'}</span><ArrowDownRight aria-hidden="true" /></a>
          <a href="#connexions"><Network aria-hidden="true" /><span>{fr ? 'Relier dix stations' : 'Connect ten stations'}</span><ArrowDownRight aria-hidden="true" /></a>
          <a href="#execution"><Terminal aria-hidden="true" /><span>{fr ? 'Inspecter la compilation' : 'Inspect compilation'}</span><ArrowDownRight aria-hidden="true" /></a>
          <a href="#rapprochement"><GitFork aria-hidden="true" /><span>{fr ? 'Comparer des scores' : 'Compare scores'}</span><ArrowDownRight aria-hidden="true" /></a>
          <a href="#atelier-civilisation"><GitFork aria-hidden="true" /><span>{fr ? 'Comparer BFS et A*' : 'Compare BFS and A*'}</span><ArrowDownRight aria-hidden="true" /></a>
        </nav>
      </section>
      <NeuralLab />
      <Coordination />
      <QuorumLab />
      <GradientLab />
      <ConnectionsLab />
      <div className="terrain-shell"><SqlCompilerProof /></div>
      <MatchingLab />
      <section id="enigme" className="terrain-shell lab-puzzle" aria-labelledby="math-title">
        <p className="display-kicker">{fr ? 'Mathématiques' : 'Mathematics'}</p>
        <h2 id="math-title">{fr ? 'Une intégrale à résoudre' : 'An integral to solve'}</h2>
        <p className="lab-integral" aria-label={fr ? 'Intégrale de 0 à 1 de x fois e puissance x carré' : 'Integral from 0 to 1 of x times e to the power x squared'}>∫<sub>0</sub><sup>1</sup> x e<sup>x²</sup> dx</p>
        <details><summary>{fr ? 'Voir la solution' : 'Show the solution'}</summary>
          <p>{fr ? 'Avec u = x², on obtient du = 2x dx. Les bornes restent 0 et 1, et l’intégrale vaut (e − 1) / 2.' : 'Set u = x², which gives du = 2x dx. The bounds remain 0 and 1, and the integral equals (e − 1) / 2.'}</p>
        </details>
      </section>
      <Workshop />
    </main>
  );
}

export function ContactPage() {
  const { language, t } = useLanguage();
  const fr = language === 'fr';
  return <main className="crossing-content" id="contenu">
    <PageIntro label="Contact" title={fr ? 'Restons en contact.' : 'Let’s stay in touch.'} description={t.contact.body}>
      <a href={'mailto:' + profile.email} className="cross-button cross-button--primary"><Mail size={17} aria-hidden="true" />{t.contact.email}<ArrowUpRight size={16} aria-hidden="true" /></a>
    </PageIntro>
    <Contact />
  </main>;
}

export function MissingPage() {
  const { language } = useLanguage();
  return <main id="contenu" className="crossing-content"><PageIntro label="404" title={language === 'fr' ? 'Un détour.' : 'A detour.'}>
    <a className="cross-link" href="/projets/"><FileText aria-hidden="true" />{language === 'fr' ? 'Rejoindre l’index des projets' : 'Go to the project index'}</a>
  </PageIntro></main>;
}
