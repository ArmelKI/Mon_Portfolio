import { useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { editorial, orderedProjects, projectHref, projectName, themes } from '../data/traversees';
import { getText } from '../data/projects';
import { useLanguage } from '../context/LanguageContext';
import { useLocationSearch } from '../useBrowserState';
import ProjectReel from '../components/experience/ProjectReel';
import ProjectThumbnail from '../components/experience/ProjectThumbnail';
import '../components/experience/motion-rooms.css';

const normalize = (value) => value.toLocaleLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');

export default function ProjectsPage() {
  const { language, siteHref } = useLanguage();
  const fr = language === 'fr';
  const params = new URLSearchParams(useLocationSearch());
  const filter = params.get('filtre');
  const [selectedChapter, setChapter] = useState(null);
  const chapter = selectedChapter ?? (Object.hasOwn(editorial, filter) || Object.hasOwn(themes, filter) ? filter : 'all');
  const [search, setSearch] = useState('');
  const [selectedDemo, setWithDemo] = useState(null);
  const withDemo = selectedDemo ?? (params.get('demo') === '1');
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
                    <a href={siteHref(projectHref(project.slug))}>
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
