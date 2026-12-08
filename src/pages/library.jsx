import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, FileText, Pause, Play, ShieldCheck } from 'lucide-react';
import SelectedCredentials from '../components/sections/SelectedCredentials';
import { certifications } from '../data/certifications';
import { formatCredentialDate } from '../data/credential-date';
import { credentialShelves, matchesCredentialShelf } from '../data/credential-shelves';
import { useLanguage } from '../context/LanguageContext';
import { useLocationSearch, useReducedMotion } from '../useBrowserState';
import CredentialReader from '../components/experience/CredentialReader';
import '../components/experience/library-orbit.css';

function CredentialOrbit({ shelf, language, onPreview, readerOpen }) {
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
  const spinning = running && inView && !readerOpen;
  const autoAdvance = spinning && !hasFocus && !hovered;

  useEffect(() => {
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

  function step(direction) {
    setRunning(false);
    setIndex(value => (value + direction + items.length) % items.length);
  }

  return <section className="credential-orbit" ref={frame} data-spin={spinning} style={{ '--shelf-color': shelf.color }}
    aria-label={shelf.label[language]}>
    <div className="orbit-card">
      <div className="orbit-card-content" key={active.id} aria-live={autoAdvance ? 'off' : 'polite'}
        onFocus={() => setHasFocus(true)} onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false);
        }} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
        <button className="credential-preview" type="button" onClick={() => onPreview(active)} aria-haspopup="dialog"
          aria-label={fr ? `Ouvrir l’attestation de ${active.title}` : `Open the certificate for ${active.title}`}>
          <img src={`/assets/images/credentials/${active.id}.webp`} alt="" decoding="async" />
        </button>
        <div className="credential-bookplate">
          <p><BookOpen size={16} aria-hidden="true" />{active.provider}<span className="credential-date">{formatCredentialDate(active.date, language)}</span></p>
          <h2>{active.title}</h2>
          <p className="orbit-skills">{active.skills.join(' · ')}</p>
          <div className="orbit-actions">
            <a href={active.pdf} target="_blank" rel="noreferrer"><FileText size={17} aria-hidden="true" />{fr ? 'Attestation PDF' : 'Certificate PDF'}</a>
            {active.verifyUrl && <a href={active.verifyUrl} target="_blank" rel="noreferrer"><ShieldCheck size={17} aria-hidden="true" />{fr ? 'Vérifier' : 'Verify'}</a>}
          </div>
        </div>
      </div>
      <div className="orbit-controls" role="group" aria-label={fr ? 'Commandes du rayon' : 'Shelf controls'}>
        <button type="button" onClick={() => step(-1)} aria-label={fr ? 'Attestation précédente' : 'Previous credential'}><ArrowLeft size={17} aria-hidden="true" /></button>
        <span>{index + 1} / {items.length}</span>
        <button type="button" onClick={() => step(1)} aria-label={fr ? 'Attestation suivante' : 'Next credential'}><ArrowRight size={17} aria-hidden="true" /></button>
        <button type="button" onClick={() => setRunning(!running)} aria-pressed={running}
          aria-label={fr ? 'Défilement automatique' : 'Automatic slideshow'}>{running ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}</button>
      </div>
    </div>
  </section>;
}

export default function LibraryRoom() {
  const { language, siteHref } = useLanguage();
  const fr = language === 'fr';
  const [orbitShelf, setOrbitShelf] = useState(credentialShelves[0].id);
  const [catalogShelf, setCatalogShelf] = useState('all');
  const id = new URLSearchParams(useLocationSearch()).get('attestation');
  const [selection, setCredential] = useState(undefined);
  const credential = selection === undefined ? certifications.find(item => String(item.id) === id) ?? null : selection;
  const chosen = credentialShelves.find(item => item.id === orbitShelf);

  function closeReader() {
    const url = new URL(location.href);
    if (url.searchParams.has('attestation')) {
      url.searchParams.delete('attestation');
      history.replaceState(history.state, '', url);
      window.dispatchEvent(new PopStateEvent('popstate', { state: history.state }));
    }
    setCredential(null);
  }

  return <main id="contenu" className="crossing-content library-page">
    <section className="library-observatory" aria-labelledby="library-title">
      <header className="observatory-intro">
        <p className="observatory-kicker">{fr ? 'Formation continue' : 'Continuing education'}</p>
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
          {chosen.related && <a href={siteHref(chosen.related)}>{fr ? 'Voir ces compétences en pratique' : 'See these skills in practice'}<ArrowUpRight size={16} aria-hidden="true" /></a>}
        </div>
      </header>
      <CredentialOrbit key={chosen.id} shelf={chosen} language={language} onPreview={setCredential} readerOpen={Boolean(credential)} />
    </section>
    <SelectedCredentials showAll shelf={catalogShelf} onShelfChange={setCatalogShelf} onPreview={setCredential} />
    <CredentialReader item={credential} language={language} onClose={closeReader} />
  </main>;
}
