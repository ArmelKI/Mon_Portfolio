import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, FileText, Pause, Play, ShieldCheck } from 'lucide-react';
import SelectedCredentials from '../components/sections/SelectedCredentials';
import { certifications } from '../data/certifications';
import { formatCredentialDate } from '../data/credential-date';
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
    setRunning(false);
    setIndex(next);
  }

  return <section className="credential-orbit" ref={frame} data-spin={spinning} style={{ '--shelf-color': shelf.color }}
    aria-label={shelf.label[language]}>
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
              type="button" onClick={() => offset ? choose(position) : onPreview(item)} aria-label={label} aria-haspopup={offset ? undefined : 'dialog'}>
              <img key={item.id} src={`/assets/images/credentials/${item.id}.webp`} alt="" decoding="async" loading={offset ? 'lazy' : undefined} />
            </button>;
          })}
        </div>
        <div className="credential-bookplate">
          <p><BookOpen size={16} aria-hidden="true" />{active.provider}<span className="credential-date">{formatCredentialDate(active.date, language)}</span></p>
          <h2 aria-live={autoAdvance ? 'off' : 'polite'}>{active.title}</h2>
          <p className="orbit-skills">{active.skills.join(' · ')}</p>
          <div className="orbit-actions">
            <a href={active.pdf} target="_blank" rel="noreferrer"><FileText size={17} aria-hidden="true" />{fr ? 'Attestation PDF' : 'Certificate PDF'}</a>
            {active.verifyUrl && <a href={active.verifyUrl} target="_blank" rel="noreferrer"><ShieldCheck size={17} aria-hidden="true" />{fr ? 'Vérifier' : 'Verify'}</a>}
            {applied && <a href={siteHref(applied.href)}><ArrowUpRight size={17} aria-hidden="true" />{fr ? 'Voir le projet' : 'See the project'} · {applied.name}</a>}
          </div>
        </div>
      </div>
      <div className="orbit-controls" role="group" aria-label={fr ? 'Commandes du rayon' : 'Shelf controls'}>
        <button type="button" onClick={() => choose(adjacent(-1))} aria-label={fr ? 'Attestation précédente' : 'Previous credential'}><ArrowLeft size={17} aria-hidden="true" /></button>
        <span>{index + 1} / {items.length}</span>
        <button type="button" onClick={() => choose(adjacent(1))} aria-label={fr ? 'Attestation suivante' : 'Next credential'}><ArrowRight size={17} aria-hidden="true" /></button>
        <button type="button" onClick={() => setRunning(!running)} aria-pressed={running}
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
        <div><a className="cross-link" href={journeyPosts.href}>{journeyPosts.label[language]}<ArrowUpRight size={15} aria-hidden="true" /></a></div>
      </article>
    </div>
  </section>;
}

export default function LibraryRoom() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const [orbitShelf, setOrbitShelf] = useState(credentialShelves[0].id);
  const [catalogShelf, setCatalogShelf] = useState('all');
  const id = new URLSearchParams(useLocationSearch()).get('attestation');
  const credential = certifications.find(item => String(item.id) === id) ?? null;
  const chosen = credentialShelves.find(item => item.id === orbitShelf);

  function changeCredential(id) {
    const url = new URL(location.href);
    if (id) url.searchParams.set('attestation', id);
    else url.searchParams.delete('attestation');
    if (location.href === url.href) return;
    history.replaceState(history.state, '', url);
    window.dispatchEvent(new PopStateEvent('popstate', { state: history.state }));
  }
  const openCredential = item => changeCredential(item.id);

  return <main id="contenu" className="crossing-content library-page">
    <section className="library-observatory" aria-labelledby="library-title">
      <header className="observatory-intro">
        <h1 id="library-title">{fr ? <>Ma <em>bibliothèque</em></> : <>My <em>library</em></>}</h1>
        <p>{fr ? `${certifications.length} attestations de formation, classées par domaine.` : `${certifications.length} credentials, organised by subject.`}</p>
        <div className="observatory-shelves" role="group" aria-label={fr ? 'Rayons de la bibliothèque' : 'Library shelves'}>
          {credentialShelves.map(item => <button key={item.id} type="button" aria-pressed={orbitShelf === item.id}
            style={{ '--shelf-color': item.color }} onClick={() => { setOrbitShelf(item.id); setCatalogShelf(item.id); }}>
            <span><BookOpen size={16} aria-hidden="true" />{item.label[language]}</span><span>{certifications.filter(credential => matchesCredentialShelf(credential, item.id)).length}</span>
          </button>)}
        </div>
        <div className="observatory-links">
          <a href="#certifications" onClick={() => setCatalogShelf('all')}>{fr ? 'Toutes les attestations' : 'All credentials'}<ArrowDown size={16} aria-hidden="true" /></a>
          <a href="#archives-parcours" aria-label={fr ? 'Archives du parcours' : 'Journey archives'}>
            <span className="archive-link-full">{fr ? 'Archives du parcours' : 'Journey archives'}</span>
            <span className="archive-link-short" aria-hidden="true">Archives</span>
            <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
      </header>
      <CredentialOrbit key={chosen.id} shelf={chosen} language={language} onPreview={openCredential} readerOpen={Boolean(credential)} />
    </section>
    <JourneyArchive />
    <SelectedCredentials showAll shelf={catalogShelf} onShelfChange={setCatalogShelf} onPreview={openCredential} />
    <CredentialReader item={credential} language={language} onClose={() => changeCredential(null)} />
  </main>;
}
