import { useState } from 'react';
import { ArrowDownRight, ArrowLeft, ArrowUpRight, CirclePlay, FileText, Github, Mail, Search } from 'lucide-react';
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
import { CampusStage } from './ArmelWorld';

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

function ProjectThumbnail({ project, language }) {
  return project.media ? (
    <img src={project.media.src} alt={getText(project.media.alt, language)} width={project.media.width} height={project.media.height} loading="lazy" decoding="async" />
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
  const groups = { ...editorial, ...themes };
  const cleanSearch = normalize(search.trim());
  const matches = orderedProjects.filter(project => (chapter === 'all' || groups[chapter].slugs.includes(project.slug))
    && (chapter !== 'all' || cleanSearch || !editorial.archives.slugs.includes(project.slug))
    && normalize([getText(project.title, language), getText(project.summary ?? project.description, language), ...project.stack].join(' ')).includes(cleanSearch));
  const groupsToShow = chapter !== 'all'
    ? [[chapter, groups[chapter]]]
    : Object.entries(editorial);

  return (
    <main id="contenu" className="crossing-content">
      <CampusStage area="showroom">
        <div className="campus-intro">
          <p className="scene-kicker">Showroom</p>
          <h1>{fr ? 'Mes' : 'My'} <em>{fr ? 'projets' : 'projects'}</em></h1>
          <p>{fr ? 'Des logiciels métier, des services de proximité et des systèmes d’aide à la décision.' : 'Business software, local services and decision-support systems.'}</p>
          <a className="scene-button scene-button--violet" href="#dossiers">{fr ? 'Ouvrir l’index des projets' : 'Open the project index'}<ArrowDownRight size={16} aria-hidden="true" /></a>
        </div>
      </CampusStage>
      <div id="dossiers" className="terrain-shell dossier-index">
        <div className="dossier-tools">
          <div className="dossier-filters" role="group" aria-label={fr ? 'Filtrer les projets' : 'Filter projects'}>
            <button type="button" aria-pressed={chapter === 'all'} onClick={() => setChapter('all')}>{fr ? 'Tous' : 'All'}</button>
            {Object.entries(groups).map(([id, group]) => <button key={id} type="button" aria-pressed={chapter === id} onClick={() => setChapter(id)}>{group.title[language]}</button>)}
          </div>
          <label className="dossier-search"><Search aria-hidden="true" /><span className="sr-only">{fr ? 'Rechercher un projet' : 'Search projects'}</span><input type="search" value={search} placeholder={fr ? 'Nom, sujet ou technologie' : 'Name, topic or technology'} onChange={event => setSearch(event.target.value)} /></label>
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
                      <figure className="dossier-cover"><ProjectThumbnail project={project} language={language} /></figure>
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

function CaseActions({ project, language, copy }) {
  const fr = language === 'fr';
  const code = project.repoUrl ?? project.url;
  const visit = encodeURIComponent((fr ? 'Démonstration — ' : 'Walkthrough — ') + projectName(project, language));
  return (
    <div className="case-actions">
      {project.slug === 'fasopport' && <a className="cross-button cross-button--primary" href="/laboratoire/#rapprochement">{fr ? 'Comparer des profils fictifs' : 'Compare sample profiles'} <ArrowUpRight aria-hidden="true" /></a>}
      {project.demoUrl && <a className="cross-button cross-button--primary" href={project.demoUrl} target="_blank" rel="noreferrer">{getText(project.demoLabel, language) || copy.demo}<ArrowUpRight aria-hidden="true" /></a>}
      {project.video && <a className="cross-button cross-button--paper" href="#video"><CirclePlay aria-hidden="true" />{fr ? 'Voir le parcours' : 'Watch the walkthrough'}</a>}
      {project.sampleExport && <a className="cross-button cross-button--paper" href={project.sampleExport.href} download><FileText aria-hidden="true" />{getText(project.sampleExport.label, language)}</a>}
      {code && <a className="cross-button cross-button--paper" href={code} target="_blank" rel="noreferrer"><Github aria-hidden="true" />{copy.code}</a>}
      {project.privateDemo && <a className="cross-link" href={`mailto:${profile.email}?subject=${visit}`}><Mail aria-hidden="true" />{fr ? 'Demander une visite' : 'Request a walkthrough'}</a>}
    </div>
  );
}

export function CasePage({ project }) {
  const { language, t } = useLanguage();
  const fr = language === 'fr';
  const notes = [[t.projects.problem, project.problem], [t.projects.built, project.built], [t.projects.challenge, project.challenge], [t.projects.result, project.result], [t.projects.state, project.limitations]].filter(([, value]) => value);
  return (
    <main id="contenu" className="crossing-content case-page">
      <div className="case-top terrain-shell"><a className="cross-link" href="/projets/"><ArrowLeft aria-hidden="true" />{fr ? 'Tous les projets' : 'All projects'}</a></div>
      <PageIntro label={getText(project.status, language)} title={projectName(project, language)}
        description={getText(project.summary ?? project.description, language)}>
        <CaseActions project={project} language={language} copy={t.projects} />
      </PageIntro>
      <div className="terrain-shell case-file">
        {project.media && <figure className={`case-image case-image--${project.slug}`}><ProjectThumbnail project={project} language={language} />{project.media.caption && <figcaption>{getText(project.media.caption, language)}</figcaption>}</figure>}
        <div className="case-file-body">
          {notes.length > 0 && <section aria-label={fr ? 'Étude de cas' : 'Case study'}>
            {notes.map(([heading, content]) => <div className="case-section" key={heading}><h2>{heading}</h2><p>{getText(content, language)}</p></div>)}
          </section>}
          {project.highlights && <section className="case-section"><h2>{fr ? 'Ce que le projet montre' : 'What the project demonstrates'}</h2>
            <ul>{getText(project.highlights, language).map(item => <li key={item}>{item}</li>)}</ul>
          </section>}
          <aside className="case-system">
            <h2>{fr ? 'Architecture & outils' : 'Architecture & tools'}</h2>
            {project.architecture?.length && <ol>{project.architecture.map((item, index) => <li key={getText(item, 'fr')}>{getText(item, language)}{index < project.architecture.length - 1 && <ArrowDownRight aria-hidden="true" />}</li>)}</ol>}
            <ul className="tech-list">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
          </aside>
        </div>
        {project.video && <section className="case-screen" id="video" aria-labelledby="video-title">
          <h2 id="video-title">{fr ? 'Parcours filmé' : 'Recorded walkthrough'}</h2>
          <p>{getText(project.video.summary, language)}</p>
          <video controls playsInline preload="none" aria-labelledby="video-title"><source src={project.video.src} type="video/mp4" /><a href={project.video.src}>{fr ? 'Ouvrir la vidéo' : 'Open the video'}</a></video>
        </section>}
        {project.gallery?.length > 0 && <section className="case-gallery" aria-labelledby="gallery-title">
          <h2 id="gallery-title">{fr ? 'Autres vues du parcours' : 'More views of the journey'}</h2>
          <div>{project.gallery.map(item => <figure key={item.src}>
            <img src={item.src} alt={getText(item.alt, language)} width={item.width} height={item.height} loading="lazy" decoding="async" />
            <figcaption>{getText(item.alt, language)}</figcaption>
          </figure>)}</div>
        </section>}
      </div>
    </main>
  );
}

export function JourneyPage() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const [filter, setFilter] = useState('all');
  const milestones = filter === 'all' ? journeyTimeline : journeyTimeline.filter(step => step.tags.includes(filter));
  return (
    <main id="contenu" className="crossing-content living-journal">
      <div className="universe-journey-header">
        <CampusStage home>
          <div className="campus-intro campus-intro--home">
            <p className="scene-kicker">{fr ? 'Ce qui m’a formé' : 'What shaped me'}</p>
            <h1>{fr ? 'Mon' : 'My'} <em>{fr ? 'parcours' : 'journey'}</em></h1>
            <p>{fr ? 'De l’internat de Toussiana en 2016 aux olympiades de Chiba, puis à l’ingénierie, à l’IA et à l’entrepreneuriat.' : 'From boarding school in Toussiana in 2016 to the Olympiad in Chiba, then on to engineering, AI and entrepreneurship.'}</p>
            <a className="scene-button scene-button--warm" href="#recits">{fr ? 'Découvrir les récits' : 'Read the chapters'}<ArrowDownRight size={17} aria-hidden="true" /></a>
          </div>
        </CampusStage>
        <div id="chapitres" className="terrain-shell universe-journal-grid">
          {journal.map((entry, index) => <a href={'#' + entry.id} key={entry.id}>
            <span aria-hidden="true">{['🇧🇫', '🇯🇵', '🇫🇷', '🇫🇷'][index]}</span>
            <span><strong>{entry.title}</strong><small>{entry.region[language]}</small></span><ArrowDownRight size={17} aria-hidden="true" />
          </a>)}
        </div>
      </div>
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
            <a className="cross-link" href="#chapitres">{fr ? 'Parcourir les quatre lieux' : 'Browse the four places'} <ArrowUpRight size={14} aria-hidden="true" /></a>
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
      <CampusStage area="lab">
        <div className="campus-intro">
          <h1>Armel’s <em>Lab</em></h1>
          <p>{fr ? 'Explore des expériences d’IA, de modélisation et d’algorithmique.' : 'Explore experiments in AI, modelling and algorithms.'}</p>
          <a className="scene-button scene-button--warm" href="#agents">{fr ? 'Coordonner des agents' : 'Coordinate agents'}<ArrowDownRight size={16} aria-hidden="true" /></a>
        </div>
      </CampusStage>
      <Coordination />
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
    <CampusStage area="contact">
      <div className="campus-intro">
        <p className="scene-kicker">Contact</p>
        <h1>{fr ? 'Restons en' : 'Let’s stay in'} <em>{fr ? 'contact' : 'touch'}</em></h1>
        <p>{t.contact.body}</p>
        <a href={'mailto:' + profile.email} className="scene-button scene-button--warm"><Mail size={17} aria-hidden="true" />{t.contact.email}<ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
    </CampusStage>
    <Contact />
  </main>;
}

export function MissingPage() {
  const { language } = useLanguage();
  return <main id="contenu" className="crossing-content"><PageIntro label="404" title={language === 'fr' ? 'Un détour.' : 'A detour.'}>
    <a className="cross-link" href="/projets/"><FileText aria-hidden="true" />{language === 'fr' ? 'Rejoindre l’index des projets' : 'Go to the project index'}</a>
  </PageIntro></main>;
}
