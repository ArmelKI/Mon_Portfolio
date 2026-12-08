import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, FileText, Pause, Play, ShieldCheck } from 'lucide-react';
import SelectedCredentials from '../components/sections/SelectedCredentials';
import { certifications } from '../data/certifications';
import { formatCredentialDate } from '../data/credential-date';
import { credentialFilters, credentialSkills, findCredentials, initialCredentialFilters } from '../data/credential-catalogue';
import { credentialPractice, credentialShelves, matchesCredentialShelf } from '../data/credential-shelves';
import { imoDelegationPhoto, imoRecord, journeyPosts } from '../data/journey-evidence';
import { useLanguage } from '../context/LanguageContext';
import { useLocationSearch, useReducedMotion } from '../useBrowserState';
import CredentialReader from '../components/experience/CredentialReader';
import '../components/experience/library-orbit.css';

function CredentialOrbit({ shelf, language, onPreview, readerOpen }) {
  const { siteHref } = useLanguage();
  const fr = language === 'fr';
  const items = certifications.filter(item => matchesCredentialShelf(item, shelf.id));
  const [index, setIndex] = useState(() => Math.max(0, items.findIndex(item => item.featured)));
  const reducedMotion = useReducedMotion();
  const [playSetting, setRunning] = useState(null);
  const running = playSetting ?? !reducedMotion;
  const [inView, setInView] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [hovered, setHovered] = useState(false);
  const frame = useRef(null);
  const gesture = useRef({ start: null, swiped: false });
  const active = items[index];
  const applied = credentialPractice[active.id];
  const adjacent = direction => (index + direction + items.length) % items.length;
  const spinning = running && inView && !readerOpen;
  const autoAdvance = spinning && !hasFocus && !hovered;

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: .22 });
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!autoAdvance) return;
    const timer = setInterval(() => {
      if (!document.hidden) setIndex(current => (current + 1) % items.length);
    }, 7500);
    return () => clearInterval(timer);
  }, [autoAdvance, items.length]);

  function choose(next) {
    gesture.current.swiped = false;
    setRunning(false);
    setIndex(next);
  }

  function startSwipe(event) {
    const touch = event.touches.length === 1 ? event.touches[0] : null;
    gesture.current = { start: touch && [touch.clientX, touch.clientY], swiped: false };
  }

  function finishSwipe(event) {
    const start = gesture.current.start;
    gesture.current.start = null;
    const touch = event.changedTouches[0];
    if (!start || !touch || event.touches.length) return;
    const x = touch.clientX - start[0];
    const y = touch.clientY - start[1];
    if (Math.abs(x) < 44 || Math.abs(x) < 1.3 * Math.abs(y)) return;
    choose(adjacent(x < 0 ? 1 : -1));
    gesture.current.swiped = true;
  }

  return <section className="credential-orbit" ref={frame} data-spin={spinning} style={{ '--shelf-color': shelf.color }}
    aria-label={shelf.label[language]} onFocusCapture={event => {
      if (event.target.matches(':focus-visible') && !event.target.matches('[data-orbit-rotation]')) setRunning(false);
    }}>
    <div className="orbit-card">
      <div className="orbit-card-content"
        onFocus={() => setHasFocus(true)} onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false);
        }} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
        <div className="orbit-desk">
          {[-1, 0, 1].map(offset => {
            const position = adjacent(offset);
            const item = items[position];
            const label = offset
              ? (fr ? `Sélectionner ${item.title}` : `Select ${item.title}`)
              : (fr ? `Ouvrir l’attestation de ${item.title}` : `Open the certificate for ${item.title}`);
            return <button key={offset} className={offset ? 'credential-neighbour' : 'credential-preview'} data-slot={offset}
              type="button" onClick={event => {
                if (offset) choose(position);
                else {
                  if (!gesture.current.swiped || event.detail === 0) onPreview(item);
                  gesture.current.swiped = false;
                }
              }} onPointerDown={offset ? undefined : event => {
                if (event.pointerType !== 'touch') gesture.current.swiped = false;
              }} onTouchStart={offset ? undefined : startSwipe} onTouchEnd={offset ? undefined : finishSwipe}
              onTouchCancel={offset ? undefined : () => { gesture.current.start = null; }}
              aria-label={label} aria-haspopup={offset ? undefined : 'dialog'}>
              <img key={item.id} src={`/assets/images/credentials/${item.id}.webp`} alt="" decoding="async" loading={offset ? 'lazy' : undefined} />
            </button>;
          })}
        </div>
        <div className="credential-bookplate">
          <p><BookOpen size={16} aria-hidden="true" />{active.provider}<span className="credential-date">{formatCredentialDate(active.date, language)}</span></p>
          <h2 aria-live={autoAdvance ? 'off' : 'polite'}>{active.title}</h2>
          <p className="orbit-skills">{credentialSkills(active, language).join(' · ')}</p>
          <div className="orbit-actions">
            <a href={active.pdf} target="_blank" rel="noreferrer"><FileText size={17} aria-hidden="true" />{fr ? 'Attestation PDF' : 'Certificate PDF'}</a>
            {active.verifyUrl && <a href={active.verifyUrl} target="_blank" rel="noreferrer"><ShieldCheck size={17} aria-hidden="true" />{fr ? 'Vérifier' : 'Verify'}</a>}
            {applied && <a href={siteHref(applied.href)}><ArrowUpRight size={17} aria-hidden="true" />
              {applied.href.startsWith('/laboratoire/') ? (fr ? 'Essayer' : 'Try') : (fr ? 'Voir le projet' : 'See the project')} · {applied.name}
            </a>}
          </div>
        </div>
      </div>
      <div className="orbit-controls" role="group" aria-label={fr ? 'Commandes du rayon' : 'Shelf controls'}>
        <button type="button" onClick={() => choose(adjacent(-1))} aria-label={fr ? 'Attestation précédente' : 'Previous credential'}><ArrowLeft size={17} aria-hidden="true" /></button>
        <span>{index + 1} / {items.length}</span>
        <button type="button" onClick={() => choose(adjacent(1))} aria-label={fr ? 'Attestation suivante' : 'Next credential'}><ArrowRight size={17} aria-hidden="true" /></button>
        <button type="button" data-orbit-rotation="" onClick={() => setRunning(!running)} aria-pressed={running}
          aria-label={fr ? 'Défilement automatique' : 'Automatic slideshow'}>{running ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}</button>
      </div>
    </div>
  </section>;
}

function JourneyArchive() {
  const { language, siteHref } = useLanguage();
  const fr = language === 'fr';
  return <section className="terrain-shell library-archive" id="archives-parcours" aria-labelledby="archive-title">
    <header>
      <h2 id="archive-title">{fr ? 'Archives du parcours' : 'Journey archives'}</h2>
      <a className="cross-link" href={siteHref('/parcours/#mathematiques')}>{fr ? 'Lire le récit des olympiades' : 'Read about the Olympiads'}<ArrowUpRight size={15} aria-hidden="true" /></a>
    </header>
    <div className="library-documents">
      <article id="archive-admission-2020">
        <p>Bobo-Dioulasso · 2020</p>
        <h3>{fr ? 'Entrer au lycée scientifique' : 'Admission to the science high school'}</h3>
        <figure className="library-source-extract">
          <a href="/assets/images/journey/admission-2020.webp">
            <img src="/assets/images/journey/admission-2020.webp" width="1296" height="131" loading="lazy"
              alt={fr ? 'Extrait du classement de la DGEC pour Armel Ki, note 17,00, 25e rang.' : 'Extract from the DGEC ranking for Armel Ki, score 17.00, 25th place.'} />
          </a>
          <figcaption>{fr ? 'DGEC · Extrait recadré autour du nom, de la note et du rang.' : 'DGEC · Cropped around the name, score and rank.'}</figcaption>
        </figure>
        <div><a className="cross-link" href={siteHref('/parcours/#escale-lycee-scientifique')}>{fr ? 'Lire l’étape de Bobo' : 'Read about Bobo'}<ArrowUpRight size={15} aria-hidden="true" /></a></div>
      </article>
      <article>
        <p>Chiba · 2023</p>
        <h3>{fr ? 'Représenter le Burkina Faso à l’IMO' : 'Representing Burkina Faso at the IMO'}</h3>
        <div>
          <a className="cross-link" href={imoRecord.href}>{imoRecord.label[language]}<ArrowUpRight size={15} aria-hidden="true" /></a>
          <a className="cross-link" href={imoDelegationPhoto.href}>{imoDelegationPhoto.label[language]}<ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </article>
      <article>
        <p>Bobo-Dioulasso · 2025</p>
        <h3>{fr ? 'Premier prix aux olympiades du MJRA' : 'First prize at the MJRA Olympiad'}</h3>
        <p className="library-archive-note">{fr ? 'Raconté par Armel dans son parcours.' : 'Recounted by Armel in his journey.'}</p>
        <div><a className="cross-link" href={journeyPosts.href}>{journeyPosts.label[language]}<ArrowUpRight size={15} aria-hidden="true" /></a></div>
      </article>
    </div>
  </section>;
}

export default function LibraryRoom() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const search = useLocationSearch();
  const params = new URLSearchParams(search);
  const filters = credentialFilters(search);
  const catalogueItems = findCredentials(filters);
  const id = params.get('attestation');
  const credential = certifications.find(item => String(item.id) === id) ?? null;
  const readerFromShelf = params.get('lecteur') === 'rayon';
  const chosen = credentialShelves.find(item => item.id === filters.rayon) ?? credentialShelves[0];
  const shelfForReader = credential && credentialShelves.find(shelf => matchesCredentialShelf(credential, shelf.id));
  const readerItems = readerFromShelf && shelfForReader
    ? certifications.filter(item => matchesCredentialShelf(item, shelfForReader.id))
    : catalogueItems.some(item => item.id === credential?.id) ? catalogueItems : certifications;

  function changeAddress(update) {
    const url = new URL(location.href);
    update(url);
    if (location.href === url.href) return;
    history.replaceState(history.state, '', url);
    window.dispatchEvent(new PopStateEvent('popstate', { state: history.state }));
  }

  function changeFilters(next, target = 'certifications') {
    changeAddress(url => {
      for (const [key, value] of Object.entries(next)) {
        if (value === initialCredentialFilters[key]) url.searchParams.delete(key);
        else url.searchParams.set(key, value);
      }
      url.hash = target;
    });
  }

  function changeCredential(item, source) {
    changeAddress(url => {
      if (item) {
        url.searchParams.set('attestation', item.id);
        if (/^#attestation-\d+$/.test(url.hash)) url.hash = `attestation-${item.id}`;
      } else url.searchParams.delete('attestation');
      if (source === 'rayon') url.searchParams.set('lecteur', 'rayon');
      else if (source !== undefined || !item) url.searchParams.delete('lecteur');
    });
  }

  return <main id="contenu" className="crossing-content library-page">
    <section className="library-observatory" id="rayons" aria-labelledby="library-title">
      <header className="observatory-intro">
        <h1 id="library-title">{fr ? <>Ma <em>bibliothèque</em></> : <>My <em>library</em></>}</h1>
        <p>{fr ? `${certifications.length} attestations de formation, classées par domaine.` : `${certifications.length} credentials, organised by subject.`}</p>
        <div className="observatory-shelves" role="group" aria-label={fr ? 'Rayons de la bibliothèque' : 'Library shelves'}>
          {credentialShelves.map(item => <button key={item.id} type="button" aria-pressed={chosen.id === item.id}
            style={{ '--shelf-color': item.color }} onClick={() => changeFilters({ rayon: item.id }, 'rayons')}>
            <span><BookOpen size={16} aria-hidden="true" />{item.label[language]}</span><span>{certifications.filter(credential => matchesCredentialShelf(credential, item.id)).length}</span>
          </button>)}
        </div>
        <div className="observatory-links">
          <a href="#certifications" onClick={() => changeFilters(initialCredentialFilters, 'rayons')}>{fr ? 'Toutes les attestations' : 'All credentials'}<ArrowDown size={16} aria-hidden="true" /></a>
          <a href="#archives-parcours" aria-label={fr ? 'Archives du parcours' : 'Journey archives'}>
            <span className="archive-link-full">{fr ? 'Archives du parcours' : 'Journey archives'}</span>
            <span className="archive-link-short" aria-hidden="true">Archives</span>
            <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
      </header>
      <CredentialOrbit key={chosen.id} shelf={chosen} language={language} onPreview={item => changeCredential(item, 'rayon')} readerOpen={Boolean(credential)} />
    </section>
    <JourneyArchive />
    <SelectedCredentials catalogue={{ filters, items: catalogueItems, onFiltersChange: changeFilters }} onPreview={item => changeCredential(item, 'catalogue')} />
    <CredentialReader item={credential} items={readerItems} language={language} onSelect={changeCredential} onClose={() => changeCredential(null)} />
  </main>;
}
