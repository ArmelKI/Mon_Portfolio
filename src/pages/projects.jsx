import { useRef } from 'react';
import { ArrowUpRight, ChevronDown, Search } from 'lucide-react';
import { editorial, orderedProjects, projectHref, projectName, themes } from '../data/traversees';
import { getText } from '../data/projects';
import { collectionProof } from '../data/project-proofs';
import { matchesProjectQuery, projectQuery } from '../data/project-search';
import { useLanguage } from '../context/LanguageContext';
import { useLocationSearch } from '../useBrowserState';
import ProjectReel from '../components/experience/ProjectReel';
import ProjectThumbnail from '../components/experience/ProjectThumbnail';
import '../components/experience/motion-rooms.css';

const groups = { ...editorial, ...themes };

function updateFilters(changes) {
  const url = new URL(location.href);
  for (const [key, value] of Object.entries(changes)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  url.hash = 'dossiers';
  history.replaceState(history.state, '', url.href);
  window.dispatchEvent(new PopStateEvent('popstate', { state: history.state }));
}

function DossierCards({ cards, language, siteHref }) {
  return (
    <div className="dossier-grid">
      {cards.map(project => {
        const name = projectName(project, language);
        const proof = collectionProof(project);
        return <article key={project.slug} className="dossier-card" data-project={project.slug}>
          <a href={siteHref(projectHref(project.slug))}>
            <figure className="dossier-cover"><ProjectThumbnail project={project} language={language} card /></figure>
            <div className="dossier-card-body">
              <p>{getText(project.status, language)}</p>
              <h3>{name} <ArrowUpRight aria-hidden="true" /></h3>
              <p>{getText(project.summary ?? project.description, language)}</p>
            </div>
          </a>
          {proof && <a className="dossier-proof" href={siteHref(proof.href)}
            target={proof.href.startsWith('https://') ? '_blank' : undefined} rel={proof.href.startsWith('https://') ? 'noreferrer' : undefined}>
            {proof.label[language]}<span className="sr-only"> · {name}</span><ArrowUpRight size={15} aria-hidden="true" />
          </a>}
        </article>;
      })}
    </div>
  );
}

export default function ProjectsPage() {
  const { language, siteHref } = useLanguage();
  const fr = language === 'fr';
  const params = new URLSearchParams(useLocationSearch());
  const filter = params.get('filtre');
  const chapter = Object.hasOwn(groups, filter) ? filter : 'all';
  const search = (params.get('q') ?? '').slice(0, 100);
  const withDemo = params.get('demo') === '1';
  const searchInput = useRef(null);
  const terms = projectQuery(search);
  const matches = orderedProjects.filter(project => (chapter === 'all' || groups[chapter].slugs.includes(project.slug))
    && (!withDemo || project.demoUrl)
    && matchesProjectQuery(project, terms));
  const groupsToShow = chapter !== 'all'
    ? [[chapter, groups[chapter]]]
    : Object.entries(editorial);

  return (
    <main id="contenu" className="crossing-content">
      <ProjectReel language={language} />
      <div id="dossiers" className="terrain-shell dossier-index">
        <div className="dossier-tools">
          <label className="dossier-search"><Search aria-hidden="true" /><span className="sr-only">{fr ? 'Rechercher un projet' : 'Search projects'}</span><input ref={searchInput} type="search" value={search} maxLength={100} placeholder={fr ? 'Nom, sujet ou technologie' : 'Name, topic or technology'} onChange={event => updateFilters({ q: event.target.value })} /></label>
          <label className="dossier-category">
            <span className="sr-only">{fr ? 'Catégorie de projets' : 'Project category'}</span>
            <select value={chapter} onChange={event => updateFilters({ filtre: event.target.value === 'all' ? '' : event.target.value })}>
              <option value="all">{fr ? 'Toutes les catégories' : 'All categories'}</option>
              <optgroup label={fr ? 'Sélection' : 'Collection'}>{Object.entries(editorial).map(([id, group]) => <option key={id} value={id}>{group.title[language]}</option>)}</optgroup>
              <optgroup label={fr ? 'Domaines' : 'Subjects'}>{Object.entries(themes).map(([id, group]) => <option key={id} value={id}>{group.title[language]}</option>)}</optgroup>
            </select>
          </label>
          <label className="dossier-demo-filter"><input type="checkbox" checked={withDemo} onChange={event => updateFilters({ demo: event.target.checked ? '1' : '' })} />{fr ? 'Avec une démo' : 'With a demo'}</label>
        </div>
        <div className="dossier-toolbar-footer">
          <p className="dossier-count" aria-live="polite">{matches.length} {fr ? 'projet' : 'project'}{matches.length !== 1 ? 's' : ''}</p>
          {(search || chapter !== 'all' || withDemo) && <button type="button" className="dossier-clear" onClick={() => {
            updateFilters({ q: '', filtre: '', demo: '' });
            searchInput.current.focus();
          }}>
            {fr ? 'Effacer les filtres' : 'Clear filters'}
          </button>}
        </div>
        {groupsToShow.map(([key, group]) => {
          const cards = matches.filter(item => group.slugs.includes(item.slug));
          if (!cards.length) return null;
          const prototypes = cards.filter(project => project.prototypeOrigin);
          const cases = prototypes.length ? cards.filter(project => !project.prototypeOrigin) : cards;
          return (
            <section key={key} className={`dossier-group dossier-group--${key}`} aria-labelledby={`group-${key}`}>
              <h2 id={`group-${key}`}>{group.title[language]}</h2>
              {cases.length > 0 && <DossierCards cards={cases} language={language} siteHref={siteHref} />}
              {prototypes.length > 0 && <details className="dossier-prototypes" open={(chapter !== 'all' || Boolean(terms.length) || withDemo) || undefined}>
                <summary>
                  <span>{fr ? 'Prototypes de boutique et de commande' : 'Shop and ordering prototypes'}</span>
                  <ChevronDown size={18} aria-hidden="true" />
                </summary>
                <DossierCards cards={prototypes} language={language} siteHref={siteHref} />
              </details>}
            </section>
          );
        })}
        {!matches.length && <p>{fr ? 'Aucun projet ne correspond à cette recherche.' : 'No projects match this search.'}</p>}
      </div>
    </main>
  );
}
