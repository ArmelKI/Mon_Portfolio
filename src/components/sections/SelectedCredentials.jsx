import { useRef, useState } from 'react';
import { ArrowUpRight, FileText, Search, ShieldCheck } from 'lucide-react';
import { certifications } from '../../data/certifications';
import { formatCredentialDate } from '../../data/credential-date';
import { credentialProviders, credentialSkills, credentialYears, findCredentials, initialCredentialFilters } from '../../data/credential-catalogue';
import { credentialShelves } from '../../data/credential-shelves';
import { credentialNotes, selectedCredentialIds } from '../../data/portfolio';
import { getText } from '../../data/projects';
import { useLanguage } from '../../context/LanguageContext';
import SectionHeading from '../ui/SectionHeading';

const categories = ['all', ...credentialShelves.map(shelf => shelf.id)];
export default function SelectedCredentials({ catalogue, onPreview }) {
  const { language, t, siteHref } = useLanguage();
  const fr = language === 'fr';
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [localFilters, setLocalFilters] = useState(initialCredentialFilters);
  const searchInput = useRef(null);
  const showAll = Boolean(catalogue);
  const filters = catalogue?.filters ?? localFilters;
  const { q: query, annee: year, organisme: provider, rayon: category } = filters;
  const changeFilters = catalogue?.onFiltersChange ?? (next => setLocalFilters(previous => ({ ...previous, ...next })));
  const filtersActive = Boolean(query || year !== 'all' || provider !== 'all' || category !== 'all');
  const selected = selectedCredentialIds.map((id) => certifications.find((item) => item.id === id)).filter(Boolean);
  const labels = language === 'fr'
    ? { all: 'Toutes', library: `Explorer les ${certifications.length} certifications`, close: 'Replier la bibliothèque', search: 'Rechercher une certification', count: 'résultat' }
    : { all: 'All', library: `Explore all ${certifications.length} credentials`, close: 'Close the library', search: 'Search credentials', count: 'result' };
  const filtered = catalogue?.items ?? (libraryOpen ? findCredentials(filters) : []);

  return (
    <section id="certifications" className="section-shell credentials-section">
      {!showAll && <SectionHeading eyebrow={t.credentials.eyebrow} title={t.credentials.title} intro={t.credentials.intro} />}
      {!showAll && <div className="selected-credentials">
        {selected.map((item) => {
          return <article key={item.id}><div><h3>{item.title}</h3><p>{item.provider} · {formatCredentialDate(item.date, language)}</p><small>{getText(credentialNotes[item.id], language)}</small></div><div className="credential-actions">{item.verifyUrl && <a href={item.verifyUrl} target="_blank" rel="noreferrer"><ShieldCheck />{t.credentials.verify}</a>}{item.pdf && <a href={item.pdf} target="_blank" rel="noreferrer"><FileText />PDF</a>}</div></article>;
        })}
      </div>}
      {!showAll && <a className="cross-link" href={siteHref('/bibliotheque/')}>{language === 'fr' ? 'Entrer dans la bibliothèque' : 'Enter the library'}<ArrowUpRight aria-hidden="true" /></a>}
      {!showAll && <button className="library-toggle" type="button" onClick={() => setLibraryOpen((value) => !value)} aria-expanded={libraryOpen} aria-controls="credential-library">
        {libraryOpen ? labels.close : labels.library}<span aria-hidden="true">{libraryOpen ? '−' : '+'}</span>
      </button>}
      {(showAll || libraryOpen) && (
        <div id="credential-library" className="credential-library">
          {showAll && <div className="library-year-index" role="group" aria-label={language === 'fr' ? 'Année de formation' : 'Training year'}>
            <h2>Catalogue</h2>
            <button type="button" aria-pressed={year === 'all'} onClick={() => changeFilters({ annee: 'all' })}>{fr ? 'Toutes les années' : 'All years'}</button>
            {credentialYears.map(item => <button key={item} type="button" aria-pressed={year === item} onClick={() => changeFilters({ annee: item })}>{item}</button>)}
          </div>}
          <div className="library-tools">
            <label><Search aria-hidden="true" /><span className="sr-only">{labels.search}</span><input ref={searchInput} type="search" value={query} maxLength={100}
              onChange={event => changeFilters({ q: event.target.value })} placeholder={labels.search} /></label>
            {showAll && <label className="library-provider">
              <span className="sr-only">{fr ? 'Organisme de formation' : 'Training provider'}</span>
              <select value={provider} onChange={event => changeFilters({ organisme: event.target.value })}>
                <option value="all">{fr ? 'Tous les organismes' : 'All providers'}</option>
                {credentialProviders.map(item => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>}
            <div className="filter-row" role="group" aria-label={fr ? 'Filtrer les certifications' : 'Filter credentials'}>
              {categories.map(item => <button type="button" key={item} aria-pressed={category === item} onClick={() => changeFilters({ rayon: item })}>
                {item === 'all' ? labels.all : credentialShelves.find(shelf => shelf.id === item).label[language]}
              </button>)}
            </div>
          </div>
          <div className="credential-filter-footer">
            <p className="result-count" aria-live="polite">{filtered.length} {labels.count}{filtered.length !== 1 ? 's' : ''}</p>
            {filtersActive && <button className="credential-filter-reset" type="button" onClick={() => {
              changeFilters(initialCredentialFilters);
              searchInput.current.focus();
            }}>{fr ? 'Effacer les filtres' : 'Clear filters'}</button>}
          </div>
          <div className="credential-table" role="list">
            {filtered.map((item) => <article role="listitem" key={item.id} id={`attestation-${item.id}`}>
              <div className="credential-entry">
                {showAll && <img className="credential-miniature" src={`/assets/images/credentials/${item.id}.webp`} alt="" loading="lazy" decoding="async" />}
                <div>
                  <h3>{onPreview ? <button className="credential-entry-title" type="button" aria-haspopup="dialog" onClick={() => onPreview(item)}>{item.title}</button> : item.title}</h3>
                  <p>{item.provider} · {formatCredentialDate(item.date, language)}</p>
                  {showAll && <p className="credential-skills">{credentialSkills(item, language).join(' · ')}</p>}
                </div>
              </div>
              <div className="credential-actions">
                {item.verifyUrl && <a href={item.verifyUrl} target="_blank" rel="noreferrer" aria-label={`${t.credentials.verify} — ${item.title}`}><ShieldCheck />{t.credentials.verify}<ArrowUpRight /></a>}
                {item.pdf && <a href={item.pdf} target="_blank" rel="noreferrer" aria-label={`${t.credentials.pdf} — ${item.title}`}><FileText />PDF</a>}
              </div>
            </article>)}
          </div>
        </div>
      )}
    </section>
  );
}
