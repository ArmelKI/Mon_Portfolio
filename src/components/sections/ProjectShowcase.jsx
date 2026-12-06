import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, ChevronDown, Github, Mail, MonitorPlay, Search } from 'lucide-react';
import { collectionOrder, labObjects, projectFamilies } from '../../data/atelier';
import { explorations, getText, notableProjects, projects } from '../../data/projects';
import { profile } from '../../data/profile';
import { useLanguage } from '../../context/LanguageContext';

const allProjects = [...projects, ...notableProjects, ...explorations];
const collection = collectionOrder.map((slug) => allProjects.find((project) => project.slug === slug));
const featuredCount = 6;
const filters = {
  all: { fr: 'Tous', en: 'All' },
  products: { fr: 'Logiciels métier', en: 'Business software' },
  local: { fr: 'Commerce & services', en: 'Commerce & services' },
  data: { fr: 'Données & IA', en: 'Data & AI' },
  tools: { fr: 'Jeux & outils', en: 'Games & tools' },
};

const normalize = (value) => value.toLocaleLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');

function getLinkedProject() {
  const slug = window.location.hash.slice(1);
  return collectionOrder.includes(slug) ? slug : '';
}

function ProjectVideo({ project, language, label }) {
  return (
    <details className="project-video">
      <summary><MonitorPlay aria-hidden="true" />{label}<ChevronDown aria-hidden="true" /></summary>
      <video controls playsInline preload="none" aria-label={`${label} — ${getText(project.title, language)}`}>
        <source src={project.video.src} type="video/mp4" />
        <a href={project.video.src}>{label}</a>
      </video>
      <p>{getText(project.video.summary, language)}</p>
    </details>
  );
}

function ProjectCard({ project, language, linkedProject, t }) {
  const fr = language === 'fr';
  const displayTitle = getText(project.title, language).split(' — ')[0];
  const caseTitle = getText(project.title, language).split(' — ')[1];
  const github = project.notebookUrl ?? project.repoUrl ?? project.url;
  const subject = fr ? `Demande de démonstration — ${displayTitle}` : `Demo request — ${displayTitle}`;
  const email = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}`;
  const hasCase = Boolean(project.problem);
  const hasExperiment = labObjects.some((item) => item.slug === project.slug);
  const family = Object.keys(projectFamilies).find((key) => projectFamilies[key].includes(project.slug));
  const [detailOpen, setDetailOpen] = useState(false);
  const open = linkedProject === project.slug || detailOpen;
  return (
    <article id={project.slug} className={`collection-card collection-card--${family}`} aria-labelledby={`title-${project.slug}`}>
      {project.media ? (
        <figure className="collection-cover" title={getText(project.media.caption, language) || undefined}>
          <img src={project.media.src} alt={getText(project.media.alt, language)} width={project.media.width} height={project.media.height} loading="lazy" decoding="async" />
        </figure>
      ) : (
        <div className="collection-cover collection-cover--text" aria-hidden="true"><span>{displayTitle}</span></div>
      )}
      <div className="collection-body">
        <p className="collection-status">{getText(project.status, language)}</p>
        <h3 id={`title-${project.slug}`}>{displayTitle}</h3>
        <p className="collection-description">{getText(project.summary ?? project.description, language)}</p>
        <div className="collection-actions">
          {project.demoUrl && <a className="project-link project-link--primary" href={project.demoUrl} target="_blank" rel="noreferrer">{getText(project.demoLabel, language) || t.demo}<ArrowUpRight aria-hidden="true" /></a>}
          {hasExperiment && <a className="project-link" href={`#atelier-${project.slug}`}>{fr ? 'Essayer dans l’atelier' : 'Try in the workshop'}<ArrowUpRight aria-hidden="true" /></a>}
          {github && <a className="project-link" href={github} target="_blank" rel="noreferrer"><Github aria-hidden="true" />{project.notebookUrl ? t.notebook : t.code}<ArrowUpRight aria-hidden="true" /></a>}
          {project.privateDemo && <a className="project-link" href={email}><Mail aria-hidden="true" />{fr ? 'Demander une visite' : 'Request a walkthrough'}</a>}
        </div>
        {project.video && <ProjectVideo project={project} language={language} label={t.video} />}
        <details className="collection-details" open={open || undefined} onToggle={(event) => {
          if (linkedProject !== project.slug) setDetailOpen(event.currentTarget.open);
        }}>
          <summary>{hasCase ? (fr ? 'Lire l’étude de cas' : 'Read the case study') : (fr ? 'Voir les détails' : 'See details')}<ChevronDown aria-hidden="true" /></summary>
          {caseTitle && <h4>{caseTitle}</h4>}
          {hasCase && <dl className="case-notes">
            {[[t.problem, project.problem], [t.built, project.built], [t.challenge, project.challenge], [t.result, project.result], [t.state, project.limitations]].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{getText(value, language)}</dd></div>)}
          </dl>}
          {project.highlights && <ul className="case-highlights">{getText(project.highlights, language).map((value) => <li key={value}>{value}</li>)}</ul>}
          <ul className="tech-list" aria-label={fr ? 'Technologies' : 'Technologies'}>{project.stack.map((tech) => <li key={tech}>{tech}</li>)}</ul>
          {project.media?.caption && <p className="collection-caption">{getText(project.media.caption, language)}</p>}
        </details>
      </div>
    </article>
  );
}

export default function ProjectShowcase() {
  const { language, t } = useLanguage();
  const fr = language === 'fr';
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [showAll, setShowAll] = useState(() => collectionOrder.indexOf(getLinkedProject()) >= featuredCount);
  const [linkedProject, setLinkedProject] = useState(getLinkedProject);

  useEffect(() => {
    const onHashChange = () => {
      const slug = getLinkedProject();
      setLinkedProject(slug);
      if (slug) {
        setFilter('all');
        setQuery('');
        if (collectionOrder.indexOf(slug) >= featuredCount) setShowAll(true);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (!linkedProject) return;
    const frame = window.requestAnimationFrame(() => document.getElementById(linkedProject)?.scrollIntoView());
    return () => window.cancelAnimationFrame(frame);
  }, [linkedProject]);

  const needle = normalize(query.trim());
  const filtered = collection.filter((project) => (filter === 'all' || projectFamilies[filter].includes(project.slug))
    && normalize([getText(project.title, language), getText(project.summary ?? project.description, language), ...project.stack].join(' ')).includes(needle));
  const isDefault = filter === 'all' && !needle;
  const displayed = isDefault && !showAll ? filtered.slice(0, featuredCount) : filtered;
  return (
    <section id="projets" className="section-shell collection" aria-labelledby="collection-title">
      <header className="section-heading">
        <div><p className="eyebrow">{fr ? 'Réalisations' : 'Selected work'}</p><h2 id="collection-title">{fr ? 'Les projets en détail.' : 'The work in detail.'}</h2></div>
        <p>{fr ? 'Des logiciels métier, des services de proximité et des outils d’aide à la décision.' : 'Business software, local services and tools for making decisions.'}</p>
      </header>
      <div className="collection-toolbar">
        <div className="filter-row" role="group" aria-label={fr ? 'Filtrer les projets' : 'Filter projects'}>
          {Object.entries(filters).map(([id, label]) => <button key={id} type="button" aria-pressed={id === filter} onClick={() => { setFilter(id); setLinkedProject(''); }}>{label[language]}</button>)}
        </div>
        <label className="collection-search">
          <Search aria-hidden="true" />
          <span className="sr-only">{fr ? 'Rechercher un projet' : 'Search projects'}</span>
          <input type="search" value={query} onChange={(event) => { setQuery(event.target.value); setLinkedProject(''); }} placeholder={fr ? 'Nom, sujet ou technologie' : 'Name, topic or technology'} />
        </label>
      </div>
      <p className="collection-count" aria-live="polite">{fr ? `${displayed.length} sur ${filtered.length} projets` : `${displayed.length} of ${filtered.length} projects`}</p>
      <div className="collection-grid">
        {displayed.map((project) => <ProjectCard key={project.slug} project={project} language={language} linkedProject={linkedProject} t={t.projects} />)}
      </div>
      {!displayed.length && <p>{fr ? 'Aucun projet ne correspond à la recherche.' : 'No projects match your search.'}</p>}
      {isDefault && !showAll && <button className="button button--ghost collection-more" type="button" onClick={() => setShowAll(true)}>{fr ? `Voir les ${filtered.length} projets` : `Show all ${filtered.length} projects`}<ArrowDown aria-hidden="true" /></button>}
    </section>
  );
}
