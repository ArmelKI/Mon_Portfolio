import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { getText } from '../../data/projects';
import { useClientReady } from '../../useBrowserState';

export default function CaseGallery({ images, label, language }) {
  const fr = language === 'fr';
  const ready = useClientReady();
  const track = useRef(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);

  function show(index) {
    const strip = track.current;
    strip.scrollTo({
      left: strip.children[index].offsetLeft,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (document.visibilityState === 'visible') show((active + 1) % images.length);
      else setPlaying(false);
    }, 4800);
    return () => window.clearTimeout(timer);
  }, [active, images.length, playing]);

  function move(direction) {
    setPlaying(false);
    show(Math.max(0, Math.min(images.length - 1, active + direction)));
  }

  function updateIndex(event) {
    const strip = event.currentTarget;
    setActive(Math.max(0, Math.min(images.length - 1, Math.round(strip.scrollLeft / strip.clientWidth))));
  }

  function moveWithKeyboard(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  }

  const screenshots = fr ? 'Captures de l’application' : 'Application screenshots';
  return <section id="captures" className="case-captures" aria-label={`${screenshots} — ${label}`}>
    <header className="case-captures-tools">
      <h2>{screenshots}</h2>
      <div role="group" aria-label={fr ? 'Commandes des captures' : 'Screenshot controls'}>
        <button type="button" aria-label={fr ? 'Capture précédente' : 'Previous screenshot'} disabled={!ready || active === 0} onClick={() => move(-1)}><ArrowLeft size={17} aria-hidden="true" /></button>
        <span className="case-captures-counter" aria-live={playing ? 'off' : 'polite'}>{active + 1} / {images.length}</span>
        <button type="button" aria-label={fr ? 'Capture suivante' : 'Next screenshot'} disabled={!ready || active === images.length - 1} onClick={() => move(1)}><ArrowRight size={17} aria-hidden="true" /></button>
        <button type="button" aria-label={fr ? 'Défilement automatique' : 'Automatic slideshow'} aria-pressed={playing} disabled={!ready} onClick={() => setPlaying(value => !value)}>
          {playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
        </button>
      </div>
    </header>
    <ol className="case-captures-track" data-interactive={ready || undefined} ref={track} tabIndex={0} aria-label={screenshots}
      onScroll={updateIndex} onKeyDown={moveWithKeyboard} onPointerDown={() => setPlaying(false)} onFocus={() => setPlaying(false)}>
      {images.map((image, index) => <li key={image.src}>
        <figure>
          <img src={image.src} alt={getText(image.alt, language)} width={image.width} height={image.height} loading={index === 0 ? 'eager' : 'lazy'} decoding="async" />
          <figcaption>{getText(image.caption ?? image.alt, language)}</figcaption>
        </figure>
      </li>)}
    </ol>
    <a className="cross-link case-capture-open" href={images[active].src} target="_blank" rel="noreferrer">
      {fr ? 'Agrandir cette capture' : 'Open this screenshot at full size'} <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  </section>;
}
