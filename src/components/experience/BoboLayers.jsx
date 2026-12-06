import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Box, BookOpen, Compass, MapPin, Moon, Plus, Store, Sun, Volume2, VolumeX } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { playNote } from '../../world/terrainAudio';

const scenes = [
  {
    id: 'histoire', icon: BookOpen, left: 55, top: 52,
    title: { fr: 'Mes racines', en: 'My roots' },
    text: { fr: 'Mes études scientifiques et le club de génie logiciel m’ont donné le goût de construire en équipe.', en: 'Science studies and the software engineering club sparked my interest in building things as a team.' },
    action: { fr: 'Lire mon parcours', en: 'Read my journey' }, href: '/parcours/#bobo',
  },
  {
    id: 'annuaire', icon: Store, left: 82, top: 72,
    title: { fr: 'Faso Pratique', en: 'Faso Pratique' },
    text: { fr: 'Un annuaire de proximité et des guides qu’on peut enregistrer pour les lire hors connexion.', en: 'A local directory and practical guides you can save and read offline.' },
    action: { fr: 'Essayer la démo', en: 'Try the demo' }, href: '/projets/faso-pratique/',
  },
  {
    id: 'ville', icon: Compass, left: 69, top: 38,
    title: { fr: 'Tourner autour du décor', en: 'Orbit the scene' },
    text: { fr: 'Contemple la mosquée depuis un autre angle, ou parcours l’îlot à pied dans la version 3D.', en: 'See the mosque from another angle or navigate the island on foot in the 3D view.' },
    action: { fr: 'Explorer la scène 3D', en: 'Explore the 3D scene' }, href: '/world/bobo/?vue=3d',
  },
];

const art = '/assets/images/universe/bobo/';
const dust = [[37,70],[48,31],[60,38],[73,22],[86,42],[90,53],[51,76],[67,66],[64,27],[79,31]];

function LayerImage({ name, eager = false, ...props }) {
  return <picture {...props} aria-hidden="true">
    <source media="(max-width: 700px)" srcSet={art + name + '-mobile.webp'} />
    <img alt="" src={art + name + '.webp'} draggable="false" loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" />
  </picture>;
}

export default function BoboLayers() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const [picked, pick] = useState(null);
  const [closeView, setClose] = useState(false);
  const [night, setNight] = useState(false);
  const [sound, setSound] = useState(false);
  const [classic, setClassic] = useState(() => navigator.connection?.saveData === true);
  const stage = useRef(null);
  const audio = useRef(null);
  const frame = useRef(0);
  const selected = scenes.find(entry => entry.id === picked);

  useEffect(() => () => { cancelAnimationFrame(frame.current); audio.current?.close(); }, []);

  function parallax(event, reset = false) {
    if (event.pointerType === 'touch' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (frame.current) cancelAnimationFrame(frame.current);
    const rect = event.currentTarget.getBoundingClientRect();
    const x = reset ? 0 : (event.clientX - rect.left) / rect.width * 2 - 1;
    const y = reset ? 0 : (event.clientY - rect.top) / rect.height * 2 - 1;
    frame.current = requestAnimationFrame(() => {
      stage.current?.style.setProperty('--sway-x', x.toFixed(3));
      stage.current?.style.setProperty('--sway-y', y.toFixed(3));
      frame.current = 0;
    });
  }

  function discover(entry) {
    pick(picked === entry.id ? null : entry.id);
    playNote(audio.current, scenes.indexOf(entry));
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

  return <main className="universe-world" id="contenu">
    <section ref={stage} className="bobo-layered" aria-labelledby="bobo-title"
      data-close={closeView} data-night={night} data-classic={classic}
      onPointerMove={parallax} onPointerLeave={event => parallax(event,true)}
      onKeyDown={event => { if (event.key === 'Escape') pick(null); }}>
      {!classic && <div className="bobo-depth" aria-hidden="true">
        <LayerImage className="bobo-far" name="horizon" eager />
        <div className="bobo-haze" />
        <LayerImage className="bobo-monument" name="monument" eager />
        <div className="bobo-grounding" />
        <LayerImage className="bobo-foreground" name="premier-plan" eager />
        <div className="bobo-dust">{dust.map(([x, y], i) => <span key={x} style={{ '--spark-x': x + '%', '--spark-y': y + '%', '--spark-lag': (-.81*i) + 's', '--spark-speed': (4.4+i*.61) + 's' }} />)}</div>
      </div>}
      {!classic && <div className="bobo-layer-pins">
        {scenes.map(({ icon: Icon, ...entry }) => <button key={entry.id} type="button" className="bobo-layer-pin"
          style={{ '--pin-x': entry.left + '%', '--pin-y': entry.top + '%' }} onClick={() => discover(entry)} aria-pressed={picked === entry.id}>
          <Icon size={16} aria-hidden="true" /><span>{entry.title[language]}</span>
        </button>)}
      </div>}
      <div className="bobo-layer-copy">
        <p className="scene-kicker"><MapPin size={14} aria-hidden="true" /> Burkina Faso</p>
        <h1 id="bobo-title">Bobo-<em>Dioulasso</em></h1>
        <p>{fr ? 'Mes racines, les études scientifiques et mes premiers projets à Bobo.' : 'My roots, science studies and first projects in Bobo.'}</p>
        <div className="universe-buttons">
          <a className="scene-button scene-button--warm" href="/world/bobo/?vue=3d"><Box size={17} aria-hidden="true" />{fr ? 'Explorer en 3D' : 'Explore in 3D'}<ArrowRight size={16} aria-hidden="true" /></a>
          <a className="scene-button scene-button--outline" href="/parcours/#bobo">{fr ? 'Lire mon histoire' : 'Read my story'} <ArrowDownRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
      {selected && <article className="bobo-layer-entry glass-scene" aria-live="polite">
        <button type="button" className="campus-info-close" onClick={() => pick(null)} aria-label={fr ? 'Fermer le dossier' : 'Close entry'}>×</button>
        <h2>{selected.title[language]}</h2>
        <p>{selected.text[language]}</p>
        <a href={selected.href}>{selected.action[language]}<ArrowUpRight size={15} aria-hidden="true" /></a>
      </article>}
      {!classic && <div className="bobo-layer-tools campus-controls glass-scene" role="group" aria-label={fr ? 'Point de vue et ambiance' : 'Viewpoint and atmosphere'}>
        <button type="button" onClick={() => setClose(!closeView)} aria-pressed={closeView}><Plus size={18} aria-hidden="true" />{closeView ? (fr ? 'Plan large' : 'Wide view') : (fr ? 'Se rapprocher' : 'Move closer')}</button>
        <button type="button" aria-label={fr ? 'Ambiance nocturne' : 'Night atmosphere'} onClick={() => setNight(!night)} aria-pressed={night}>{night ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}</button>
        <button type="button" onClick={toggleSound} aria-label={fr ? 'Son' : 'Sound'} aria-pressed={sound}>{sound ? <Volume2 size={18} aria-hidden="true" /> : <VolumeX size={18} aria-hidden="true" />}</button>
      </div>}
    </section>
    <div className="campus-direct">
      <nav aria-label={fr ? 'Explorer Bobo-Dioulasso' : 'Explore Bobo-Dioulasso'}>
        <a href="/world/"><ArrowLeft size={16} aria-hidden="true" />{fr ? 'Revenir aux îlots' : 'Back to the islands'}</a>
        {scenes.map(entry => <a key={entry.id} href={entry.href}>{entry.title[language]}</a>)}
      </nav>
      <button className="campus-classic" type="button" onClick={() => setClassic(!classic)} aria-pressed={classic}>{classic ? (fr ? 'Vue cinématique' : 'Cinematic view') : (fr ? 'Vue classique' : 'Classic view')}</button>
    </div>
  </main>;
}
