import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, FileText, Pause, Play, ShieldCheck } from 'lucide-react';
import SelectedCredentials from '../sections/SelectedCredentials';
import { certifications } from '../../data/certifications';
import { credentialShelves, matchesCredentialShelf } from '../../data/credential-shelves';
import { useLanguage } from '../../context/LanguageContext';
import './library-orbit.css';

function CredentialOrbit({ shelf, language }) {
  const fr = language === 'fr';
  const items = certifications.filter(item => matchesCredentialShelf(item, shelf.id));
  const [index, setIndex] = useState(0);
  const [running, setRunning] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [inView, setInView] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [hovered, setHovered] = useState(false);
  const frame = useRef(null);
  const active = items[index];
  const providers = [...new Set(items.map(item => item.provider))].slice(0, 4);
  const spinning = running && inView;
  const autoAdvance = spinning && !hasFocus && !hovered;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: .22 });
    observer.observe(frame.current);
    const setting = matchMedia('(prefers-reduced-motion: reduce)');
    function onMotionChange(event) { setRunning(!event.matches); }
    setting.addEventListener('change', onMotionChange);
    return () => { observer.disconnect(); setting.removeEventListener('change', onMotionChange); };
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
    <div className="orbital-graphic" aria-hidden="true">
      <svg viewBox="0 0 640 580" fill="none">
        <circle cx="320" cy="290" r="248" className="orbit-guide" />
        <circle cx="320" cy="290" r="175" className="orbit-guide" />
        <path d="M320 28v524M58 290h524" className="orbit-cross" />
        <g className="orbit-outer">
          <circle cx="320" cy="290" r="224" pathLength="100" />
          <circle cx="320" cy="66" r="7" className="orbit-light" />
          <circle cx="320" cy="514" r="4" className="orbit-light" />
          {providers.map((provider, position) => {
            const angle = position * 2 * Math.PI / providers.length - .86;
            const label = provider.split(' (')[0].replace('Université numérique Cheikh Hamidou KANE', 'UN-CHK');
            return <g className="orbit-provider" key={provider} transform={`translate(${320 + Math.cos(angle) * 224} ${290 + Math.sin(angle) * 224})`}>
              <text textAnchor="middle" dominantBaseline="middle">{label}</text>
            </g>;
          })}
        </g>
        <g className="orbit-inner">
          <circle cx="320" cy="290" r="193" pathLength="100" />
          {items.map((item, position) => {
            const angle = position * 2 * Math.PI / items.length - Math.PI / 2;
            return <circle key={item.id} cx={320 + Math.cos(angle) * 193} cy={290 + Math.sin(angle) * 193}
              r={position === index ? 6.5 : 3.2} className={position === index ? 'orbit-light' : 'orbit-node'} />;
          })}
        </g>
      </svg>
    </div>
    <div className="orbit-card">
      <div className="orbit-card-content" key={active.id} aria-live={autoAdvance ? 'off' : 'polite'}
        onFocus={() => setHasFocus(true)} onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false);
        }} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
        <p><BookOpen size={16} aria-hidden="true" />{active.provider}</p>
        <h2>{active.title}</h2>
        <p className="orbit-skills">{active.skills.join(' · ')}</p>
        <div className="orbit-actions">
          <a href={active.pdf} target="_blank" rel="noreferrer"><FileText size={17} aria-hidden="true" />{fr ? 'Attestation PDF' : 'Certificate PDF'}</a>
          {active.verifyUrl && <a href={active.verifyUrl} target="_blank" rel="noreferrer"><ShieldCheck size={17} aria-hidden="true" />{fr ? 'Vérifier' : 'Verify'}</a>}
        </div>
      </div>
      <div className="orbit-controls" role="group" aria-label={fr ? 'Commandes du rayon' : 'Shelf controls'}>
        <button type="button" onClick={() => step(-1)} aria-label={fr ? 'Attestation précédente' : 'Previous credential'}><ArrowLeft size={17} aria-hidden="true" /></button>
        <span>{index + 1} / {items.length}</span>
        <button type="button" onClick={() => step(1)} aria-label={fr ? 'Attestation suivante' : 'Next credential'}><ArrowRight size={17} aria-hidden="true" /></button>
        <button type="button" onClick={() => setRunning(value => !value)} aria-pressed={running}
          aria-label={fr ? 'Défilement automatique' : 'Automatic slideshow'}>{running ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}</button>
      </div>
    </div>
  </section>;
}

export default function LibraryRoom() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const [orbitShelf, setOrbitShelf] = useState(credentialShelves[0].id);
  const [catalogShelf, setCatalogShelf] = useState('all');
  const chosen = credentialShelves.find(item => item.id === orbitShelf);

  return <main id="contenu" className="crossing-content library-page">
    <section className="library-observatory" aria-labelledby="library-title">
      <header className="observatory-intro">
        <p className="observatory-kicker">{fr ? 'Formation continue' : 'Continuing education'}</p>
        <h1 id="library-title">{fr ? <>Ma <em>bibliothèque</em></> : <>My <em>library</em></>}</h1>
        <p>{fr ? `${certifications.length} attestations de formation, classées par domaine.` : `${certifications.length} credentials, organised by subject.`}</p>
        <div className="observatory-shelves" role="group" aria-label={fr ? 'Rayons de la bibliothèque' : 'Library shelves'}>
          {credentialShelves.map(item => <button key={item.id} type="button" aria-pressed={orbitShelf === item.id}
            style={{ '--shelf-color': item.color }} onClick={() => { setOrbitShelf(item.id); setCatalogShelf(item.id); }}>
            <span>{item.label[language]}</span><span>{certifications.filter(credential => matchesCredentialShelf(credential, item.id)).length}</span>
          </button>)}
        </div>
        <div className="observatory-links">
          <a href="#certifications" onClick={() => setCatalogShelf('all')}>{fr ? 'Toutes les attestations' : 'All credentials'}<ArrowDown size={16} aria-hidden="true" /></a>
          {chosen.related && <a href={chosen.related}>{fr ? 'Voir les applications' : 'See related work'}<ArrowUpRight size={16} aria-hidden="true" /></a>}
        </div>
      </header>
      <CredentialOrbit key={chosen.id} shelf={chosen} language={language} />
    </section>
    <SelectedCredentials showAll shelf={catalogShelf} onShelfChange={setCatalogShelf} />
  </main>;
}
