import { useMemo, useState } from 'react';
import { ArrowUpRight, FileText, Search, ShieldCheck } from 'lucide-react';
import { certifications } from '../../data/certifications';
import { credentialShelves, matchesCredentialShelf } from '../../data/credential-shelves';
import { credentialOverrides, selectedCredentialIds } from '../../data/portfolio';
import { getText } from '../../data/projects';
import { useLanguage } from '../../context/LanguageContext';
import SectionHeading from '../ui/SectionHeading';

const categories = ['all', ...credentialShelves.map(shelf => shelf.id)];
const credentialYear = (item) => item.date.match(/\b\d{4}\b/)?.[0];
const availableYears = [...new Set(certifications.map(credentialYear).filter(Boolean))].sort().reverse();

export default function SelectedCredentials({ showAll = false, shelf, onShelfChange }) {
  const { language, t } = useLanguage();
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [year, setYear] = useState('all');
  const [localCategory, setCategory] = useState('all');
  const category = shelf ?? localCategory;
  const changeCategory = onShelfChange ?? setCategory;
  const selected = selectedCredentialIds.map((id) => certifications.find((item) => item.id === id)).filter(Boolean);
  const filtered = useMemo(() => {
    const text = query.trim().toLowerCase();
    const matches = certifications.filter(item => matchesCredentialShelf(item, category)
      && (year === 'all' || credentialYear(item) === year)
      && `${item.title} ${item.provider} ${item.skills.join(' ')}`.toLowerCase().includes(text));
    return showAll ? matches.sort((first, second) => Date.parse(second.date) - Date.parse(first.date)) : matches;
  }, [category, query, showAll, year]);
  const labels = language === 'fr'
    ? { all: 'Toutes', 'data-ai': 'Data & IA', 'cyber-cloud': 'Cyber & cloud', dev: 'Développement', management: 'Gestion', library: `Explorer les ${certifications.length} certifications`, close: 'Replier la bibliothèque', search: 'Rechercher une certification', count: 'résultats' }
    : { all: 'All', 'data-ai': 'Data & AI', 'cyber-cloud': 'Cyber & cloud', dev: 'Development', management: 'Management', library: `Explore all ${certifications.length} credentials`, close: 'Close the library', search: 'Search credentials', count: 'results' };

  return (
    <section id="certifications" className="section-shell credentials-section">
      {!showAll && <SectionHeading eyebrow={t.credentials.eyebrow} title={t.credentials.title} intro={t.credentials.intro} />}
      {!showAll && <div className="selected-credentials">
        {selected.map((item) => {
          const override = credentialOverrides[item.id];
          return <article key={item.id}><div><h3>{item.title}</h3><p>{item.provider} · {getText(override.date, language)}</p><small>{getText(override.note, language)}</small></div><div className="credential-actions">{item.verifyUrl && <a href={item.verifyUrl} target="_blank" rel="noreferrer"><ShieldCheck />{t.credentials.verify}</a>}{item.pdf && <a href={item.pdf} target="_blank" rel="noreferrer"><FileText />PDF</a>}</div></article>;
        })}
      </div>}
      {!showAll && <a className="cross-link" href="/bibliotheque/">{language === 'fr' ? 'Entrer dans la bibliothèque' : 'Enter the library'}<ArrowUpRight aria-hidden="true" /></a>}
      {!showAll && <button className="library-toggle" type="button" onClick={() => setLibraryOpen((value) => !value)} aria-expanded={libraryOpen} aria-controls="credential-library">
        {libraryOpen ? labels.close : labels.library}<span aria-hidden="true">{libraryOpen ? '−' : '+'}</span>
      </button>}
      {(showAll || libraryOpen) && (
        <div id="credential-library" className="credential-library">
          {showAll && <div className="library-year-index" role="group" aria-label={language === 'fr' ? 'Année de formation' : 'Training year'}>
            <h2>{language === 'fr' ? 'Chronologie' : 'Timeline'}</h2>
            <button type="button" aria-pressed={year === 'all'} onClick={() => setYear('all')}>{language === 'fr' ? 'Toutes les années' : 'All years'}</button>
            {availableYears.map(item => <button key={item} type="button" aria-pressed={year === item} onClick={() => setYear(item)}>{item}</button>)}
          </div>}
          <div className="library-tools">
            <label><Search aria-hidden="true" /><span className="sr-only">{labels.search}</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={labels.search} /></label>
            <div className="filter-row" role="group" aria-label={language === 'fr' ? 'Filtrer les certifications' : 'Filter credentials'}>{categories.map((item) => <button type="button" key={item} aria-pressed={category === item} onClick={() => changeCategory(item)}>{labels[item]}</button>)}</div>
          </div>
          <p className="result-count" aria-live="polite">{filtered.length} {labels.count}</p>
          <div className="credential-table" role="list">
            {filtered.map((item) => <article role="listitem" key={item.id}><div><h3>{item.title}</h3><p>{item.provider} · {item.date}</p>{showAll && <p className="credential-skills">{item.skills.join(' · ')}</p>}</div><div className="credential-actions">{item.verifyUrl && <a href={item.verifyUrl} target="_blank" rel="noreferrer" aria-label={`${t.credentials.verify} — ${item.title}`}><ShieldCheck />{t.credentials.verify}<ArrowUpRight /></a>}{item.pdf && <a href={item.pdf} target="_blank" rel="noreferrer" aria-label={`${t.credentials.pdf} — ${item.title}`}><FileText />PDF</a>}</div></article>)}
          </div>
        </div>
      )}
    </section>
  );
}
