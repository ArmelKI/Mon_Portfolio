import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, CircleStop, Compass, Volume2, VolumeX } from 'lucide-react';
import { journal } from '../../data/traversees';
import { useLanguage } from '../../context/LanguageContext';

const pitches = [130.81, 146.83, 164.81, 196.0];

function playNote(audio, index) {
  if (audio?.state !== 'running') return;
  const instant = audio.currentTime;
  const oscillator = audio.createOscillator();
  oscillator.frequency.value = pitches[Math.max(0, index)];
  const envelope = audio.createGain();
  envelope.gain.setValueAtTime(.001, instant);
  envelope.gain.exponentialRampToValueAtTime(.075, instant + .045);
  envelope.gain.exponentialRampToValueAtTime(.001, instant + .6);
  oscillator.connect(envelope);
  envelope.connect(audio.destination);
  oscillator.start();
  oscillator.stop(instant + .66);
}

const getChapter = () => journal.findIndex(item => '#' + item.id === window.location.hash);

export default function WorldHome() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const [chapter, setChapter] = useState(getChapter);
  const [visited, setVisited] = useState(() => new Set());
  const [sound, setSound] = useState(false);
  const [scene, activate] = useState(() => !(navigator.connection?.saveData || matchMedia('(prefers-reduced-motion: reduce)').matches));
  const [status, setStatus] = useState('idle');
  const audio = useRef(null);
  const container = useRef(null);
  const engine = useRef(null);
  const picked = useRef(chapter);
  const labels = useRef([]);
  const current = journal[chapter];
  const discover = useCallback((index) => {
    setChapter(index);
    if (index >= 0) setVisited(previous => previous.has(index) ? previous : new Set([...previous, index]));
    playNote(audio.current, index);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const cursor = getChapter();
      setChapter(cursor);
      engine.current?.focus(cursor);
    };
    addEventListener('hashchange', onHashChange);
    return () => removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    picked.current = chapter;
    engine.current?.focus(chapter);
  }, [chapter]);

  useEffect(() => {
    if (!scene) return;
    let cancelled = false;
    let view;
    function loadViewport() {
      import('../../world/viewport').then(({ createViewport }) => {
        if (cancelled) return;
        view = createViewport(container.current, (index) => {
          history.replaceState(null, '', '#' + journal[index].id);
          discover(index);
        }, {
          reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
          onFrame(positions) {
            positions.forEach(({ x, y, visible }, index) => {
              const node = labels.current[index];
              if (!node) return;
              node.style.setProperty('--pos-x', x * 100 + '%');
              node.style.setProperty('--pos-y', y * 100 + '%');
              node.dataset.visible = String(visible && x > .42 && x < .96 && y > .14 && y < .78);
            });
          },
        });
        engine.current = view;
        view.show('traversees');
        view.focus(picked.current);
        setStatus('ready');
      }).catch(() => { if (!cancelled) setStatus('unavailable'); });
    }
    const idle = typeof requestIdleCallback === 'function';
    const requested = idle ? requestIdleCallback(loadViewport, { timeout: 650 }) : setTimeout(loadViewport, 80);
    return () => {
      cancelled = true;
      if (idle) cancelIdleCallback(requested);
      else clearTimeout(requested);
      view?.dispose();
      engine.current = null;
    };
  }, [discover, scene]);

  useEffect(() => () => { audio.current?.close(); }, []);

  function select(index) {
    history.replaceState(null, '', index < 0 ? '/' : '#' + journal[index].id);
    discover(index);
  }

  async function toggleAudio() {
    try {
      if (!audio.current) audio.current = new AudioContext();
      if (sound) await audio.current.suspend();
      else await audio.current.resume();
      setSound(audio.current.state === 'running');
      playNote(audio.current, chapter);
    } catch {
      setSound(false);
    }
  }

  return (
    <main id="contenu" className="crossing-home">
      <section className="terrain-stage" aria-labelledby="traversees-title" data-scene={status}>
        <div className="terrain-canvas" ref={container} aria-hidden="true" />
        <div className="terrain-labels" aria-hidden="true">
          {journal.map((entry, index) => <span key={entry.id} ref={node => { labels.current[index] = node; }} className={index === chapter ? 'is-selected' : undefined}>{entry.title}</span>)}
        </div>
        <div className="terrain-story">
          <div className="terrain-chapter" key={current?.id ?? 'intro'}>
            <p className="display-kicker">{current ? current.region[language] : 'Burkina Faso ↔ France'}</p>
            <h1 id="traversees-title">{current?.title ?? (fr ? 'Traversées' : 'Crossings')}</h1>
            {current && <h2>{current.chapter[language]}</h2>}
            <p>{current?.description[language] ?? (fr ? 'Des lieux qui m’ont formé aux systèmes que je construis.' : 'From the places that shaped me to the systems I build.')}</p>
          </div>
          <div className="terrain-actions">
            <button type="button" className="cross-button cross-button--primary" onClick={() => select((chapter + 1) % journal.length)}>
              {current ? (fr ? 'Étape suivante' : 'Next stop') : (fr ? 'Commencer la traversée' : 'Begin the journey')} <ArrowUpRight aria-hidden="true" />
            </button>
            <a className="cross-link" href={current?.proof.href ?? '/projets/'}>{current?.proof.label[language] ?? (fr ? 'Accès direct aux projets' : 'Go straight to the projects')} <ArrowUpRight aria-hidden="true" /></a>
          </div>
        </div>
        <nav className="terrain-stops" aria-label={fr ? 'Étapes de la traversée' : 'Journey stops'}>
          {journal.map((entry, index) => <button key={entry.id} type="button" aria-pressed={chapter === index} onClick={() => select(index)}><span aria-hidden="true" />{entry.title}</button>)}
        </nav>
        <div className="terrain-options">
          {status === 'ready' && <p><Compass aria-hidden="true" />{fr ? 'Glisser pour tourner' : 'Drag to rotate'}</p>}
          <button type="button" title={fr ? 'Ambiance sonore' : 'Soundscape'} aria-pressed={sound} onClick={toggleAudio}>{sound ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}{fr ? 'Son' : 'Sound'}</button>
          {chapter >= 0 && <button type="button" onClick={() => select(-1)}><CircleStop aria-hidden="true" />{fr ? 'Vue d’ensemble' : 'Overview'}</button>}
          {!scene && <button type="button" onClick={() => activate(true)}><Compass aria-hidden="true" />{fr ? 'Activer la 3D' : 'Enable 3D'}</button>}
          {status === 'ready' && <button type="button" onClick={() => { activate(false); setStatus('idle'); }}>{fr ? 'Vue statique' : 'Static view'}</button>}
          {visited.size === journal.length && <a className="cross-link terrain-signal" href="/laboratoire/#agents">{fr ? 'Signal reçu' : 'Signal received'} <ArrowUpRight aria-hidden="true" /></a>}
        </div>
      </section>
      <section className="terrain-footer">
        <p>{fr ? 'Élève-ingénieur à Télécom Nancy · Apprenti IA & Smart Ops chez Sopra Steria Next' : 'Engineering student at Télécom Nancy · AI & Smart Ops apprentice at Sopra Steria Next'}</p>
        <a href="/parcours/" className="cross-link">{fr ? 'Lire mon parcours' : 'Read my journey'}<ArrowDown aria-hidden="true" /></a>
      </section>
    </main>
  );
}
