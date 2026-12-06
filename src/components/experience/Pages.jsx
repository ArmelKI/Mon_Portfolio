import { useState } from 'react';
import { ArrowDownRight, ArrowLeft, ArrowUpRight, CirclePlay, FileText, Github, Mail, Search } from 'lucide-react';
import { editorial, journal, orderedProjects, projectHref, projectName, themes } from '../../data/traversees';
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
  const [chapter, setChapter] = useState('all');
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
      <PageIntro label={fr ? 'Réalisations' : 'Work'} title={fr ? 'Projets' : 'Projects'}
        description={fr ? 'Logiciels métier, services de proximité et systèmes d’aide à la décision.' : 'Business software, local services and decision-support systems.'} />
      <div className="terrain-shell dossier-index">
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
  return (
    <main id="contenu" className="crossing-content living-journal">
      <PageIntro label={fr ? 'Parcours' : 'Journey'} title={fr ? 'Ce qui m’a formé.' : 'What shaped me.'}
        description={fr ? 'Le terrain, les mathématiques et le goût de construire ensemble.' : 'Community work, mathematics and the satisfaction of building together.'} />
      <div className="terrain-shell journal-body">
        <figure className="journal-portrait"><img src="/assets/images/armel-portrait.webp" alt="Armel Stéphane Novak KI" width="1200" height="1200" /><figcaption>Armel Stéphane Novak KI</figcaption></figure>
        <div>
          {journal.map((entry) => <article id={entry.id} className="journal-entry" key={entry.id}>
            <p className="display-kicker">{entry.title} · {entry.region[language]}</p>
            <h2>{entry.chapter[language]}</h2>
            <p>{entry.story[language]}</p>
            <a className="cross-link" href={entry.proof.href}>{entry.proof.label[language]}<ArrowUpRight aria-hidden="true" /></a>
          </article>)}
          <article id="horizon" className="journal-entry">
            <p className="display-kicker">{fr ? 'Ambitions' : 'Ambitions'}</p>
            <h2>{fr ? 'Construire pour le Burkina Faso et l’Afrique.' : 'Building for Burkina Faso and Africa.'}</h2>
            <p>{fr ? 'Je veux approfondir les systèmes de décision et la coordination entre agents, puis éprouver ces idées dans des services utiles, sur le terrain. L’entrepreneuriat m’intéresse comme moyen de faire durer ce travail.' : 'I want to deepen my understanding of decision systems and coordination between agents, then test these ideas in useful services in the field. I see entrepreneurship as a way to sustain that work.'}</p>
            <a className="cross-link" href="/laboratoire/">{fr ? 'Voir les expériences' : 'See the experiments'}<ArrowUpRight aria-hidden="true" /></a>
          </article>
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
      <PageIntro label="Armel KI" title={fr ? 'Laboratoire' : 'Lab'} description={fr ? 'Des expériences pour comprendre comment les systèmes se comportent.' : 'Experiments for understanding how systems behave.'}>
        <a href="#agents" className="cross-link">{fr ? 'Coordonner des agents' : 'Coordinate agents'} <ArrowDownRight aria-hidden="true" /></a>
      </PageIntro>
      <Coordination />
      <MatchingLab />
      <Workshop />
    </main>
  );
}

export function MissingPage() {
  const { language } = useLanguage();
  return <main id="contenu" className="crossing-content"><PageIntro label="404" title={language === 'fr' ? 'Un détour.' : 'A detour.'}>
    <a className="cross-link" href="/projets/"><FileText aria-hidden="true" />{language === 'fr' ? 'Rejoindre l’index des projets' : 'Go to the project index'}</a>
  </PageIntro></main>;
}
