import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, BookOpen, Compass, MapPin, Moon, Sparkles, Sun, Volume2, VolumeX } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { journeyTimeline } from '../../data/chapters';
import { playNote } from '../../world/terrainAudio';
import './bobo-arrival.css';

const tou = journeyTimeline.find(step => step.id === 'toussiana');
const controls = [
  ['forward', ArrowUp, 'Avancer', 'Forward'], ['left', ArrowLeft, 'Gauche', 'Left'],
  ['back', ArrowDown, 'Reculer', 'Back'], ['right', ArrowRight, 'Droite', 'Right'],
];
const direct = [
  ['/world/', 'Les quatre îlots', 'The four islands'], ['/projets/', 'Projets', 'Projects'],
  ['/parcours/#toussiana', 'Toussiana · 2016', 'Toussiana · 2016'], ['/laboratoire/', 'Armel’s Lab', 'Armel’s Lab'],
  ['/bibliotheque/', 'Bibliothèque', 'Library'],
];

export default function BoboArrival() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const [enabled, enable] = useState(() => navigator.connection?.saveData !== true);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [journey, setJourney] = useState({ zone: 'allee', nearby: null, discovered: [] });
  const [opened, open] = useState(null);
  const [day, setDay] = useState(false);
  const [sound, setSound] = useState(false);
  const [guide, setGuide] = useState(false);
  const scene = useRef(null);
  const engine = useRef(null);
  const reading = useRef(null);
  const ambient = useRef(null);
  const soundEnabled = useRef(false);
  const restore = useRef(null);
  const inside = journey.zone === 'marche';
  const notebook = opened === 'carnet';

  useEffect(() => {
    if (!enabled) return;
    const controller = new AbortController();
    const task = import('../../world/campus').then(({ createCampus }) => {
      if (controller.signal.aborted) return null;
      return createCampus(scene.current, 'bobo', {
        signal: controller.signal,
        visit: true,
        reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
        canvasLabel: 'Marché de Bobo-Dioulasso / Bobo-Dioulasso market',
        onReady: () => {},
        onVisitChange: setJourney,
        onGuide: () => setGuide(active => !active),
        onSelect(id) {
          restore.current = document.activeElement;
          open(id);
          if (soundEnabled.current) playNote(ambient.current, id === 'carnet' ? 2 : 1);
        },
      });
    });
    let hidePoster = 0;
    task.then(session => {
      if (!session) return;
      if (controller.signal.aborted) { session.dispose(); return; }
      engine.current = session;
      // Keep navigation focus if the visitor moved it while the scene loaded.
      if (document.activeElement === document.body) session.focusWalk();
      hidePoster = requestAnimationFrame(() => { if (!controller.signal.aborted) setReady(true); });
    }).catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => {
      controller.abort();
      cancelAnimationFrame(hidePoster);
      engine.current?.dispose();
      engine.current = null;
    };
  }, [enabled]);

  useEffect(() => () => { ambient.current?.close(); }, []);
  useEffect(() => { if (opened && !reading.current.open) reading.current.showModal(); }, [opened]);

  async function toggleSound() {
    try {
      ambient.current ??= new AudioContext();
      if (soundEnabled.current) await ambient.current.suspend();
      else await ambient.current.resume();
      soundEnabled.current = ambient.current.state === 'running';
      setSound(soundEnabled.current);
      if (soundEnabled.current) playNote(ambient.current, 0);
    } catch { setSound(false); }
  }

  function closeReading() {
    open(null);
    restore.current?.focus({ preventScroll: true });
  }

  return (
    <main id="contenu" className="bobo-arrival">
      <section className="bobo-trail" data-ready={ready} aria-labelledby="bobo-trail-title">
        <div className="bobo-trail-view">
          <picture className="bobo-trail-poster" aria-hidden="true">
            <source media="(max-width: 700px)" srcSet="/assets/images/universe/bobo/horizon-mobile.webp" />
            <img src="/assets/images/universe/bobo/horizon.webp" alt="" decoding="async" fetchPriority="high" />
          </picture>
          <div className="bobo-trail-canvas" ref={scene} />
          <div className="bobo-trail-frame" aria-hidden="true" />
          <header className="bobo-trail-title">
            <span><MapPin size={13} aria-hidden="true" /> Burkina Faso</span>
            <h1 id="bobo-trail-title">Bobo-Dioulasso</h1>
          </header>
          {ready && <button className="bobo-trail-guide" type="button" aria-pressed={guide} onClick={() => setGuide(!guide)}>
            <Sparkles size={16} aria-hidden="true" />{fr ? 'Guide' : 'Guide'}
          </button>}
          {ready && guide && <p className="bobo-trail-tip" role="status">{inside
            ? (fr ? 'Le carnet de l’internat est sur la table. À gauche, le marché mène à Faso Pratique.' : 'The boarding-school notebook is on the table. On the left, the market leads to Faso Pratique.')
            : (fr ? 'Avance sous l’auvent. Je te montre où j’ai laissé le carnet.' : 'Walk under the canopy. I’ll show you where I left the notebook.')}</p>}
          {ready && journey.nearby && <button className="bobo-trail-action" type="button" onClick={() => engine.current?.closest()}>
            <BookOpen size={17} aria-hidden="true" />{journey.nearby === 'carnet' ? (fr ? 'Ouvrir le carnet' : 'Open the notebook') : (fr ? 'Découvrir le comptoir' : 'Explore the stall')}<kbd aria-hidden="true">E</kbd>
          </button>}
          {!ready && <div className="bobo-trail-wait" role="status">
            {failed ? (fr ? 'La balade 3D est indisponible sur cet appareil.' : 'The 3D walk is unavailable on this device.')
              : enabled ? (fr ? 'Le marché se prépare…' : 'Getting the market ready…')
                : <button type="button" onClick={() => enable(true)}>{fr ? 'Charger la balade' : 'Load the walk'}</button>}
            {failed && <a href="/world/bobo/">{fr ? 'Visiter Bobo en vue illustrée' : 'Visit the illustrated Bobo'}</a>}
          </div>}
        </div>
        <aside className="bobo-trail-controls" aria-label={fr ? 'Commandes de la visite' : 'Visit controls'}>
          <div className="bobo-trail-location" aria-live="polite">
            <Compass size={18} aria-hidden="true" />
            <span>{inside ? (fr ? 'Sous l’auvent' : 'Under the canopy') : (fr ? 'Allée du marché' : 'Market lane')}</span>
            {journey.discovered.length > 0 && <span className="bobo-trail-count">{journey.discovered.length}/2</span>}
          </div>
          {ready && <>
            <p className="bobo-trail-keyboard">{fr ? 'ZQSD ou flèches · Glisser pour regarder' : 'WASD or arrows · Drag to look'}</p>
            <div className="bobo-trail-directions" role="group" aria-label={fr ? 'Se déplacer' : 'Movement'}>
              {controls.map(([id, Icon, title, english]) => <button key={id} type="button" aria-label={fr ? title : english}
                onPointerDown={event => {
                  event.currentTarget.setPointerCapture(event.pointerId);
                  engine.current?.direction(id, true);
                }} onPointerUp={() => engine.current?.direction(id, false)}
                onPointerCancel={() => engine.current?.direction(id, false)}
                onLostPointerCapture={() => engine.current?.direction(id, false)}>
                <Icon size={20} aria-hidden="true" />
              </button>)}
              <button type="button" className="bobo-trail-interact" onClick={() => engine.current?.closest()} disabled={!journey.nearby}>
                <BookOpen size={18} aria-hidden="true" /><span>{fr ? 'Interagir' : 'Interact'}</span>
              </button>
            </div>
            <div className="bobo-trail-settings">
              <button type="button" aria-pressed={day} aria-label={fr ? 'Lumière du jour' : 'Daylight'} onClick={() => { engine.current?.switchLighting(!day); setDay(!day); }}>
                {day ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
              </button>
              <button type="button" aria-pressed={sound} aria-label={fr ? 'Son' : 'Sound'} onClick={toggleSound}>
                {sound ? <Volume2 size={18} aria-hidden="true" /> : <VolumeX size={18} aria-hidden="true" />}
              </button>
            </div>
          </>}
        </aside>
      </section>
      <nav className="bobo-trail-direct" aria-label={fr ? 'Accès direct' : 'Quick navigation'}>
        {direct.map(([href, title, english], index) => <a key={href} href={href}>{index === 0 && <ArrowLeft size={15} aria-hidden="true" />}{fr ? title : english}</a>)}
        <a href="/world/bobo/">{fr ? 'Bobo en vue illustrée' : 'Illustrated Bobo'}</a>
      </nav>
      <dialog className="bobo-trail-reading" ref={reading} onClose={closeReading} aria-labelledby="bobo-trail-note-title">
        {opened && <>
          <button type="button" className="bobo-trail-close" aria-label={fr ? 'Fermer et revenir au marché' : 'Close and return to the market'} onClick={() => reading.current.close()}>×</button>
          <p className="bobo-trail-reading-label">{notebook ? 'Toussiana · 2016' : 'Bobo-Dioulasso'}</p>
          <h2 id="bobo-trail-note-title">{notebook ? (fr ? 'Le carnet de l’internat' : 'The boarding-school notebook') : 'Faso Pratique'}</h2>
          <p>{notebook ? tou.detail[language] : (fr ? 'Faso Pratique rassemble des commerces et des services de proximité. Ses guides peuvent se lire hors connexion.' : 'Faso Pratique helps people find local shops and services. Its guides can be read offline.')}</p>
          <a href={notebook ? '/parcours/#toussiana' : '/projets/faso-pratique/'}>{notebook ? (fr ? 'Retrouver cette étape' : 'Read this milestone') : (fr ? 'Découvrir le projet Faso Pratique' : 'Discover the Faso Pratique project')} <ArrowUpRight size={16} aria-hidden="true" /></a>
        </>}
      </dialog>
    </main>
  );
}
