import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Compass, Footprints, Gamepad2, Globe2, Layers3, LibraryBig, LocateFixed, MapPin, Minus, Moon, Plus, Sun, Volume2, VolumeX } from 'lucide-react';
import { boboVisitHref, journal, orderedProjects, projectHref, projectName } from '../../data/traversees';
import { chapterHref, journeyChapters, journeyProfile } from '../../data/chapters';
import { profile } from '../../data/profile';
import { getText } from '../../data/projects';
import { boboMarkers, podiums, scenicPlates, workstations } from '../../world/campusData';
import { useLanguage } from '../../context/LanguageContext';
import { playNote } from '../../world/terrainAudio';
import ScenicPlate from './ScenicPlate';

const sites = journal.map((item, index) => ({
  ...item, label: { fr: item.title, en: item.title },
  flag: ['🇧🇫', '🇯🇵', '🇫🇷', '🇫🇷'][index],
  tint: ['#ffcc7c', '#9cbdff', '#c4a4ff', '#e3b1fa'][index],
}));
const featured = podiums.map(slug => orderedProjects.find(item => item.slug === slug));
const projectImages = Object.fromEntries(featured.map(item => [item.slug, (item.cover ?? item.media).src]));
const rooms = {
  lab: workstations,
  bobo: [
    { ...sites[0], tint: boboMarkers[0].tint, label: { fr: 'Mes racines', en: 'My roots' } },
    {
      id: 'marche', tint: boboMarkers[1].tint, label: { fr: 'Au marché', en: 'The market' },
      description: { fr: 'Faso Pratique réunit des commerces, des services de proximité et des guides qu’on peut enregistrer pour les lire hors connexion.', en: 'Faso Pratique brings together shops, local services and practical guides you can save and read offline.' },
      proof: { href: '/projets/faso-pratique/', label: { fr: 'Découvrir Faso Pratique', en: 'See Faso Pratique' } },
    },
  ],
  contact: [{ id: 'email', label: { fr: 'Correspondance', en: 'Correspondence' }, target: 'mailto:' + profile.email }],
  showroom: featured.map(project => ({ id: project.slug, label: { fr: projectName(project, 'fr'), en: projectName(project, 'en') }, target: projectHref(project.slug) })),
};
const localHash = () => location.hash.slice(1);
const discoveredKey = 'armel-world-discovered-v1';

function previouslyDiscovered() {
  try {
    const ids = JSON.parse(sessionStorage.getItem(discoveredKey) || '[]');
    return Array.isArray(ids) ? ids.filter(id => sites.some(site => site.id === id)) : [];
  } catch { return []; }
}

const movement = [['forward', ArrowUp, 'Avancer', 'Forward'], ['left', ArrowLeft, 'Gauche', 'Left'], ['back', ArrowDown, 'Reculer', 'Back'], ['right', ArrowRight, 'Droite', 'Right']];

export function CampusStage({ area = 'world', home = false, children }) {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const entries = rooms[area] ?? sites;
  const illustrated = Boolean(scenicPlates[area]);
  const [picked, setPicked] = useState(() => entries.some(item => item.id === localHash()) ? localHash() : null);
  const [seen, setSeen] = useState(() => new Set(area === 'world' ? [...previouslyDiscovered(), ...(picked ? [picked] : [])] : []));
  const [status, setStatus] = useState('idle');
  const [classic, setClassic] = useState(false);
  const [requested, request] = useState(() => !illustrated && !navigator.connection?.saveData);
  const [mode, setMode] = useState('orbit');
  const [preparingWalk, setPreparingWalk] = useState(false);
  const [walkError, setWalkError] = useState(false);
  const [day, setDay] = useState(false);
  const [sound, setSound] = useState(false);
  const scene = useRef(null);
  const engine = useRef(null);
  const pins = useRef({});
  const audio = useRef(null);
  const initialSelection = useRef(picked);
  const interaction = useRef(null);
  const selection = entries.find(item => item.id === picked);
  const placeChapter = area === 'world' ? journeyChapters.find(chapter => chapter.places.includes(selection?.id)) : null;
  const rootsStop = area === 'bobo' && selection?.id === 'bobo';

  function discover(id) {
    if (home) {
      location.assign('/world/#' + id);
      return;
    }
    const match = entries.find(item => item.id === id);
    if (!match) return;
    setPicked(id);
    setSeen(previous => new Set([...previous, id]));
    if (area === 'world') history.replaceState(null, '', '#' + id);
    playNote(audio.current, entries.indexOf(match) % 4);
    if (mode === 'orbit') engine.current?.focus(id);
  }

  useEffect(() => { interaction.current = discover; });
  useEffect(() => {
    if (area !== 'world' || home) return;
    try { sessionStorage.setItem(discoveredKey, JSON.stringify([...seen])); } catch { /* Optional visit progress. */ }
  }, [area, home, seen]);
  useEffect(() => {
    if (!requested || classic) return;
    const abort = new AbortController();
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setStatus('loading');
    import('../../world/campus').then(({ createCampus }) => {
      if (abort.signal.aborted) return null;
      return createCampus(scene.current, area, {
        signal: abort.signal, reducedMotion, projectImages, canvasLabel: 'Scène 3D / 3D scene',
        onReady: () => setStatus('ready'),
        onSelect: id => interaction.current?.(id),
        onProject(point) {
          const pin = pins.current[point.id];
          if (!pin) return;
          pin.style.setProperty('--pin-x', point.x * 100 + '%');
          pin.style.setProperty('--pin-y', point.y * 100 + '%');
          pin.dataset.visible = String(point.visible);
        },
      });
    }).then(result => {
      if (!result) return;
      if (abort.signal.aborted) { result.dispose(); return; }
      engine.current = result;
      if (initialSelection.current) result.focus(initialSelection.current);
    }).catch(() => { if (!abort.signal.aborted) setStatus('unavailable'); });
    return () => { abort.abort(); engine.current?.dispose(); engine.current = null; };
  }, [area, classic, requested]);
  useEffect(() => () => { audio.current?.close(); }, []);
  useEffect(() => {
    if (home || area !== 'world') return;
    function openHash() {
      const id = localHash();
      if (journal.some(item => item.id === id)) interaction.current?.(id);
    }
    window.addEventListener('hashchange', openHash);
    return () => window.removeEventListener('hashchange', openHash);
  }, [area, home]);

  async function switchMode() {
    const next = mode === 'orbit' ? 'walk' : 'orbit';
    setPreparingWalk(true);
    setWalkError(false);
    try {
      if (await engine.current?.setMode(next)) setMode(next);
    } catch { setWalkError(true); }
    finally { setPreparingWalk(false); }
  }
  function toggleLighting() {
    engine.current?.switchLighting(!day);
    setDay(!day);
  }
  async function toggleSound() {
    try {
      if (!audio.current) audio.current = new AudioContext();
      if (sound) await audio.current.suspend();
      else await audio.current.resume();
      setSound(audio.current.state === 'running');
      playNote(audio.current, 0);
    } catch { setSound(false); }
  }
  function toggleClassic() {
    setStatus('idle');
    setMode('orbit');
    setDay(false);
    request(classic && !illustrated);
    setClassic(!classic);
  }
  function showIllustration() {
    setMode('orbit');
    setDay(false);
    setStatus('idle');
    request(false);
  }
  function reset() {
    setPicked(null);
    if (area === 'world') history.replaceState(null, '', home ? '/' : '/world/');
    engine.current?.focus(null);
  }
  const label = area === 'world' ? (fr ? 'Les quatre îlots' : 'The four islands') :
    area === 'bobo' ? 'Bobo-Dioulasso' : area === 'lab' ? (fr ? 'Postes du laboratoire' : 'Lab workstations') :
      area === 'contact' ? (fr ? 'Pavillon de contact' : 'Contact pavilion') : (fr ? 'Projets exposés' : 'Projects on display');

  return <>
    <section className={`campus-stage campus-stage--${area}${home ? ' campus-stage--home' : ''}`} data-rendering={status} data-classic={classic}
      data-illustrated={illustrated && !classic && status !== 'ready'} data-motion={mode} aria-label={label}>
      {illustrated && !classic && status !== 'ready' && <ScenicPlate area={area} home={home} entries={entries} language={language} picked={picked} onPick={discover} images={projectImages} />}
      <div className="campus-window" ref={scene} />
      <div className="campus-grading" aria-hidden="true" />
      {children}
      {(area === 'world' || area === 'bobo') && status === 'ready' && mode === 'orbit' && <div className="campus-pins">{entries.map(item => <button
        key={item.id} type="button" className="campus-pin" ref={node => { pins.current[item.id] = node; }}
        style={{ '--pin-accent': item.tint }} onClick={() => discover(item.id)} aria-pressed={picked === item.id} data-visible="false">
        <MapPin size={14} aria-hidden="true" />{item.label[language]}{item.flag && <span aria-hidden="true">{item.flag}</span>}</button>)}</div>}
      {!classic && status !== 'ready' && <div className="campus-status glass-scene" role="status">
          {status === 'idle' ? <button type="button" onClick={() => { initialSelection.current = picked; request(true); }}><Footprints size={15} aria-hidden="true" />{fr ? 'Explorer en 3D' : 'Explore in 3D'}</button> :
          status === 'loading' ? <><span className="campus-loading" />{fr ? 'Chargement des décors 3D…' : 'Loading the 3D environments…'}</> :
            <>{fr ? 'Accède aux étapes avec les liens sous la scène.' : 'Use the links below the scene to explore.'}</>}
      </div>}
      {!classic && status === 'ready' && <div className="campus-panel">
        {walkError && <p className="campus-walk glass-scene" role="status">{fr ? 'Les déplacements sont indisponibles. Tu peux toujours tourner la caméra.' : 'Walking is unavailable. You can still orbit the camera.'}</p>}
        {mode === 'walk' && <div className="campus-walk glass-scene">
          <p className="campus-keyboard-hint">{fr ? 'Flèches ou ZQSD pour marcher. Glisse pour regarder. E pour interagir.' : 'Arrow keys or WASD to walk. Drag to look. E to interact.'}</p>
          {area === 'bobo' && <p className="campus-touch-hint">{fr ? 'Maintiens une flèche. Glisse sur le décor pour regarder.' : 'Hold an arrow. Drag the scene to look around.'}</p>}
          <div className="campus-directions">{movement.map(([id, Icon, a, b]) => <button key={id} type="button"
            onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); engine.current?.direction(id, true); }}
            onPointerUp={() => engine.current?.direction(id, false)} onPointerCancel={() => engine.current?.direction(id, false)}
            onLostPointerCapture={() => engine.current?.direction(id, false)} aria-label={fr ? a : b}><Icon size={20} aria-hidden="true" /></button>)}
            <button type="button" onClick={() => engine.current?.closest()}>{fr ? 'Interagir' : 'Interact'}</button>
          </div>
        </div>}
        <div className="campus-controls glass-scene" role="group" aria-label={fr ? 'Commandes de la scène' : 'Scene controls'}>
          <button type="button" className="campus-walk-button" disabled={preparingWalk} onClick={switchMode} aria-pressed={mode === 'walk'}><Footprints size={17} aria-hidden="true" />{preparingWalk ? (fr ? 'Préparation…' : 'Preparing…') : mode === 'walk' ? (fr ? 'Vue d’ensemble' : 'Overview') : (fr ? 'Se déplacer' : 'Walk')}</button>
          {mode === 'orbit' && <>
            <button type="button" aria-label={fr ? 'Agrandir' : 'Zoom in'} onClick={() => engine.current?.zoom(.83)}><Plus size={19} aria-hidden="true" /></button>
            <button type="button" aria-label={fr ? 'Réduire' : 'Zoom out'} onClick={() => engine.current?.zoom(1.2)}><Minus size={19} aria-hidden="true" /></button>
            <button type="button" aria-label={fr ? 'Recentrer' : 'Recenter'} onClick={reset}><LocateFixed size={18} aria-hidden="true" /></button>
          </>}
          <button type="button" aria-label={fr ? 'Lumière du jour' : 'Daylight'} aria-pressed={day} onClick={toggleLighting}>{day ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}</button>
          <button type="button" aria-label={fr ? 'Son' : 'Sound'} aria-pressed={sound} onClick={toggleSound}>{sound ? <Volume2 size={18} aria-hidden="true" /> : <VolumeX size={18} aria-hidden="true" />}</button>
          {illustrated && <button type="button" aria-label={fr ? 'Revenir à la vue illustrée' : 'Return to the illustrated view'} onClick={showIllustration}><ArrowLeft size={17} aria-hidden="true" /></button>}
        </div>
      </div>}
      {selection && !home && <article className="campus-info glass-scene" aria-live="polite">
        {selection.region && <p className="scene-kicker">{selection.region[language]}</p>}
        <button type="button" className="campus-info-close" onClick={reset} aria-label={fr ? 'Fermer le dossier' : 'Close entry'}>×</button>
        <h2>{selection.label[language]}</h2>
        {selection.description && <p>{selection.description[language]}</p>}
        {area === 'world' && selection.id === 'bobo' && <a className="campus-entry-action" href={boboVisitHref}>{fr ? 'Entrer à Bobo-Dioulasso' : 'Enter Bobo-Dioulasso'}<ArrowRight size={17} aria-hidden="true" /></a>}
        {placeChapter && <a className="campus-entry-action" href={chapterHref(placeChapter.id)}>{placeChapter.title[language]}<ArrowUpRight size={16} aria-hidden="true" /></a>}
        {rootsStop && <a className="campus-entry-action" href={chapterHref('toussiana')}>{fr ? 'Ouvrir le carnet de Toussiana' : 'Open the Toussiana notebook'}<ArrowUpRight size={16} aria-hidden="true" /></a>}
        <a href={selection.target ?? selection.proof.href}>{selection.proof?.label[language] ?? (fr ? 'Ouvrir' : 'Open')}<ArrowUpRight size={16} aria-hidden="true" /></a>
      </article>}
      {area === 'world' && !home && <div className="campus-progress glass-scene"><span style={{ '--progress': seen.size * 25 + '%' }} aria-hidden="true">{seen.size}/4</span><strong>{fr ? 'Explore les quatre îlots' : 'Explore all four islands'}</strong></div>}
    </section>
    <div className="campus-direct">
      <nav aria-label={label}>{entries.map(item => home || illustrated && area !== 'world' ?
        <a href={home ? '/world/#' + item.id : item.target} key={item.id}>{home && <MapPin size={15} aria-hidden="true" />}{item.label[language]}</a>
        : <button type="button" key={item.id} aria-pressed={picked === item.id} onClick={() => discover(item.id)}>{item.label[language]}</button>)}</nav>
      <button className="campus-classic" type="button" onClick={toggleClassic} aria-pressed={classic}>{classic ? (fr ? 'Vue immersive' : 'Immersive view') : (fr ? 'Vue classique' : 'Classic view')}</button>
      {area === 'world' && !home && seen.size === sites.length && <a href="/laboratoire/#agents"><Compass size={17} aria-hidden="true" />{fr ? 'Signal reçu' : 'Signal received'}</a>}
    </div>
  </>;
}

function RecentProjects() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const recent = ['school-reporting', 'faso-pratique', 'axinafa-ai', 'ankata'].map(slug => orderedProjects.find(item => item.slug === slug));
  return <section className="universe-recent" aria-labelledby="recent-title">
    <div><h2 id="recent-title">{fr ? 'Projets récents' : 'Recent projects'}</h2><p>{fr ? 'Des logiciels métier, des services de proximité et des prototypes d’IA.' : 'Business software, local services and AI prototypes.'}</p></div>
    <div className="recent-cards">{recent.map(item => {
      const media = item.cover ?? item.media;
      return <a key={item.slug} href={projectHref(item.slug)} aria-label={projectName(item, language)}>
      <img src={media.src} alt={getText(media.alt, language)} width={media.width} height={media.height} loading="lazy" decoding="async" />
      <span>{projectName(item, language)} <ArrowUpRight size={14} aria-hidden="true" /></span>
    </a>;
    })}</div>
    <a className="scene-icon-link" href="/projets/" aria-label={fr ? 'Tous les projets' : 'All projects'}><ArrowRight aria-hidden="true" /></a>
  </section>;
}

export function CinematicHome() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  return <main className="universe-home" id="contenu">
    <CampusStage home>
      <div className="campus-intro campus-intro--home">
        <p className="scene-kicker">{fr ? 'Ingénierie · IA · logiciel' : 'Engineering · AI · software'}</p>
        <h1>{fr ? 'Bonjour, je suis' : 'Hi, I’m'} <em>Armel KI</em></h1>
        <p>{journeyProfile.role[language]}</p>
        <div className="universe-buttons">
          <a className="scene-button scene-button--warm" href={boboVisitHref}>{fr ? 'Entrer à Bobo' : 'Enter Bobo'} <ArrowRight size={16} aria-hidden="true" /></a>
          <a className="scene-button scene-button--outline" href="/projets/#dossiers"><Layers3 size={15} aria-hidden="true" />{fr ? 'Voir les projets' : 'See my projects'}</a>
        </div>
      </div>
    </CampusStage>
    <RecentProjects />
  </main>;
}

export function CinematicWorld() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  return <main className="universe-world" id="contenu">
    <CampusStage>
      <div className="campus-intro">
        <p className="scene-kicker">{fr ? 'Explorer mon univers' : 'Explore my universe'}</p>
        <h1>Armel’s <em>World</em></h1>
        <p>{fr ? 'Quatre îlots pour découvrir mes origines, mon parcours et les systèmes que je construis.' : 'Four islands to discover my roots, my journey and the systems I build.'}</p>
        <a className="scene-button scene-button--violet" href={boboVisitHref}><Gamepad2 size={17} aria-hidden="true" />{fr ? 'Commencer à Bobo' : 'Start in Bobo'}<ArrowRight size={16} aria-hidden="true" /></a>
      </div>
      <div className="campus-related glass-scene">
        <a href="/laboratoire/"><Globe2 size={17} aria-hidden="true" />Armel’s Lab<ArrowDownRight size={15} aria-hidden="true" /></a>
        <a href="/projets/"><Layers3 size={17} aria-hidden="true" />Showroom<ArrowDownRight size={15} aria-hidden="true" /></a>
        <a href="/bibliotheque/"><LibraryBig size={17} aria-hidden="true" />{fr ? 'Bibliothèque' : 'Library'}<ArrowDownRight size={15} aria-hidden="true" /></a>
      </div>
    </CampusStage>
  </main>;
}

export function BoboDiorama() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  return <main className="universe-world" id="contenu">
    <CampusStage area="bobo">
      <div className="campus-intro campus-intro--bobo">
        <p className="scene-kicker"><span aria-hidden="true">🇧🇫</span> Burkina Faso</p>
        <h1>Bobo-<em>Dioulasso</em></h1>
        <p>{fr ? 'Mes racines, les études scientifiques et les premiers projets à Bobo.' : 'My roots, science studies and first projects in Bobo.'}</p>
        <div className="universe-buttons">
          <a className="scene-button scene-button--warm" href="/parcours/#bobo">{fr ? 'Lire mon histoire' : 'Read my story'} <ArrowUpRight size={16} aria-hidden="true" /></a>
          <a className="scene-button scene-button--outline" href="/world/bobo/"><ArrowLeft size={16} aria-hidden="true" />{fr ? 'Vue cinématique' : 'Cinematic view'}</a>
        </div>
      </div>
    </CampusStage>
  </main>;
}
