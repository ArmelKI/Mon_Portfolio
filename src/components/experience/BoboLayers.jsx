import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Box, BookOpen, Compass, MapPin, Moon, Plus, Store, Sun, Volume2, VolumeX } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { chapterHref } from '../../data/chapters';
import { boboVisitHref } from '../../data/traversees';
import { playNote } from '../../world/terrainAudio';

const scenes = [
  {
    id: 'histoire', icon: BookOpen, x: '55%', y: '55%', mobileX: '43%', mobileY: '54%',
    title: { fr: 'Carnet des racines', en: 'Roots notebook' },
    text: { fr: 'Le récit commence en 2016, à l’internat de Toussiana. Au fil des pages, il passe par les campagnes de prévention à Houndé, puis mes études à Bobo.', en: 'The story starts in 2016 at boarding school in Toussiana. Its pages lead through prevention campaigns in Houndé and my studies in Bobo.' },
    action: { fr: 'Toussiana · 2016', en: 'Toussiana · 2016' }, href: chapterHref('toussiana'),
    related: { fr: 'Houndé · 2019', en: 'Houndé · 2019', href: chapterHref('hounde-prevention') },
    image: 'carnet.webp',
  },
  {
    id: 'annuaire', icon: Store, x: '65%', y: '78%', mobileX: '57%', mobileY: '76%',
    title: { fr: 'Faso Pratique', en: 'Faso Pratique' },
    text: { fr: 'Un annuaire de proximité et des guides qu’on peut enregistrer pour les lire hors connexion.', en: 'A local directory and practical guides you can save and read offline.' },
    action: { fr: 'Découvrir le projet', en: 'See the project' }, href: '/projets/faso-pratique/',
  },
  {
    id: 'ville', icon: Compass, x: '89%', y: '63%', mobileX: '83%', mobileY: '56%',
    title: { fr: 'Le belvédère', en: 'The overlook' },
    text: { fr: 'Depuis le belvédère, passe en 3D pour faire le tour de la mosquée et descendre vers le marché.', en: 'From the overlook, switch to 3D to circle the mosque and walk down to the market.' },
    action: { fr: 'Explorer la scène 3D', en: 'Explore the 3D scene' }, href: '/world/bobo/?vue=3d',
  },
];

const art = '/assets/images/universe/bobo/';
const dust = [[37,70],[48,31],[60,38],[73,22],[86,42],[90,53],[51,76],[67,66],[64,27],[79,31]];
const props = {
  baobab: [160, 145], maison: [152, 141], etal: [154, 146],
  moto: [143, 139], lanterne: [91, 152], cascade: [160, 148],
};

function LayerImage({ name, eager = false, ...props }) {
  return <picture {...props} aria-hidden="true">
    <source media="(max-width: 700px)" srcSet={art + name + '-mobile.webp'} />
    <img alt="" src={art + name + '.webp'} draggable="false" loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" />
  </picture>;
}

function VillageProp({ name }) {
  const [width, height] = props[name];
  return <img className={'bobo-prop bobo-prop--' + name} src={art + name + '.webp'}
    alt="" width={width} height={height} decoding="async" draggable="false" />;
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
  const activeMarker = useRef(null);
  const entryHeading = useRef(null);
  const selected = scenes.find(entry => entry.id === picked);

  useEffect(() => () => { cancelAnimationFrame(frame.current); audio.current?.close(); }, []);
  useEffect(() => {
    if (selected) entryHeading.current?.focus({ preventScroll: true });
  }, [selected]);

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

  function dismiss() {
    pick(null);
    activeMarker.current?.focus({ preventScroll: true });
  }

  function discover(entry, marker) {
    activeMarker.current = marker;
    if (picked === entry.id) { dismiss(); return; }
    pick(entry.id);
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
      onKeyDown={event => { if (event.key === 'Escape' && selected) dismiss(); }}>
      {!classic && <div className="bobo-depth" aria-hidden="true">
        <LayerImage className="bobo-far" name="horizon" eager />
        <div className="bobo-haze" />
        <LayerImage className="bobo-monument" name="monument" eager />
        <div className="bobo-grounding" />
        <div className="bobo-village bobo-village--rear">
          <VillageProp name="baobab" />
          <VillageProp name="maison" />
          <VillageProp name="cascade" />
        </div>
        <LayerImage className="bobo-foreground" name="premier-plan" eager />
        <div className="bobo-village bobo-village--front">
          <VillageProp name="etal" />
          <VillageProp name="moto" />
          <VillageProp name="lanterne" />
          <i className="bobo-lantern-light" />
        </div>
        <div className="bobo-dust">{dust.map(([x, y], i) => <span key={x} style={{ '--spark-x': x + '%', '--spark-y': y + '%', '--spark-lag': (-.81*i) + 's', '--spark-speed': (4.4+i*.61) + 's' }} />)}</div>
      </div>}
      <div className="bobo-layer-copy">
        <p className="scene-kicker"><MapPin size={14} aria-hidden="true" /> Burkina Faso</p>
        <h1 id="bobo-title">Bobo-<em>Dioulasso</em></h1>
        <p>{fr ? 'Mes racines, les études scientifiques et mes premiers projets à Bobo.' : 'My roots, science studies and first projects in Bobo.'}</p>
        <div className="universe-buttons">
          <a className="scene-button scene-button--warm" href={boboVisitHref}><Box size={17} aria-hidden="true" />{fr ? 'Entrer au marché' : 'Enter the market'}<ArrowRight size={16} aria-hidden="true" /></a>
          <a className="scene-button scene-button--outline" href="/parcours/#bobo">{fr ? 'Lire mon histoire' : 'Read my story'} <ArrowDownRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
      {!classic && <div className="bobo-layer-pins">
        {scenes.map(({ icon: Icon, ...entry }) => <button key={entry.id} type="button" className="bobo-layer-pin"
          style={{ '--pin-x': entry.x, '--pin-y': entry.y, '--mobile-pin-x': entry.mobileX, '--mobile-pin-y': entry.mobileY }}
          onClick={event => discover(entry, event.currentTarget)} aria-expanded={picked === entry.id}
          aria-controls={picked === entry.id ? 'bobo-stop' : undefined}>
          <Icon size={16} aria-hidden="true" /><span>{entry.title[language]}</span>
        </button>)}
      </div>}
      {selected && <article className="bobo-layer-entry glass-scene" id="bobo-stop" aria-labelledby="bobo-stop-title">
        {selected.image && <img className="bobo-entry-object" src={art + selected.image} alt="" width="166" height="151" />}
        <h2 ref={entryHeading} tabIndex={-1} id="bobo-stop-title">{selected.title[language]}</h2>
        <button type="button" className="campus-info-close" onClick={dismiss} aria-label={fr ? 'Fermer le dossier' : 'Close entry'}>×</button>
        <p>{selected.text[language]}</p>
        <a href={selected.href}>{selected.action[language]}<ArrowUpRight size={15} aria-hidden="true" /></a>
        {selected.related && <a href={selected.related.href}>{selected.related[language]}<ArrowUpRight size={15} aria-hidden="true" /></a>}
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
        <a href={chapterHref('hounde-prevention')}>Houndé</a>
      </nav>
      <button className="campus-classic" type="button" onClick={() => { pick(null); setClassic(!classic); }} aria-pressed={classic}>{classic ? (fr ? 'Vue cinématique' : 'Cinematic view') : (fr ? 'Vue classique' : 'Classic view')}</button>
    </div>
  </main>;
}
