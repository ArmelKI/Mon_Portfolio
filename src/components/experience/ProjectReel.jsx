import { localizeHref } from '../../data/language-routes';
import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { orderedProjects, projectHref, projectName } from '../../data/traversees';
import { getText } from '../../data/projects';
import { collectionProof } from '../../data/project-proofs';
import { useReducedMotion } from '../../useBrowserState';
import ProjectStage from './ProjectStage';

const reel = ['ankata', 'tns-prospector', 'axiane-cabinets', 'axinafa-ai', 'axiane-academy', 'civilisation']
  .map(slug => orderedProjects.find(item => item.slug === slug));

export default function ProjectReel({ language }) {
  const fr = language === 'fr';
  const [index, setIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  const [playSetting, setRunning] = useState(null);
  const running = playSetting ?? !reducedMotion;
  const [inView, setInView] = useState(false);
  const [pausedByInteraction, setPausedByInteraction] = useState(false);
  const section = useRef(null);
  const tabs = useRef(null);
  const gesture = useRef({ start: null, swiped: false });
  const project = reel[index];
  const name = projectName(project, language);
  const proof = collectionProof(project);
  const externalProof = proof?.href.startsWith('https://');
  const playing = running && inView && !pausedByInteraction;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: .22 });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      if (!document.hidden) setIndex(current => (current + 1) % reel.length);
    }, 8500);
    return () => clearInterval(timer);
  }, [playing]);

  useEffect(() => {
    const rail = tabs.current;
    const active = rail.children[index];
    if (rail.scrollWidth <= rail.clientWidth) return;
    const railBounds = rail.getBoundingClientRect();
    const activeBounds = active.getBoundingClientRect();
    const offset = Math.min(0, activeBounds.left - railBounds.left)
      || Math.max(0, activeBounds.right - railBounds.right);
    if (offset) rail.scrollTo({ left: rail.scrollLeft + offset, behavior: reducedMotion ? 'instant' : 'smooth' });
  }, [index, reducedMotion]);

  function select(index) {
    setRunning(false);
    setIndex((index + reel.length) % reel.length);
  }

  function startSwipe(event) {
    const touch = event.touches.length === 1 ? event.touches[0] : null;
    gesture.current = { start: touch && [touch.clientX, touch.clientY], swiped: false };
  }

  function finishSwipe(event) {
    const { start } = gesture.current;
    gesture.current.start = null;
    const touch = event.changedTouches[0];
    if (!start || !touch || event.touches.length) return;
    const x = touch.clientX - start[0];
    const y = touch.clientY - start[1];
    if (Math.abs(x) < 44 || Math.abs(x) < 1.25 * Math.abs(y)) return;
    gesture.current.swiped = true;
    select(index + (x < 0 ? 1 : -1));
  }

  return <section className="project-reel" ref={section} aria-labelledby="project-reel-title" onFocusCapture={event => {
    if (event.target.matches(':focus-visible') && !event.target.matches('[data-reel-rotation]')) setRunning(false);
  }}>
    <div className="project-reel-copy">
      <h1 id="project-reel-title">{fr ? <>Mes <em>projets.</em></> : <>My <em>projects.</em></>}</h1>
      <p>{fr ? 'Des logiciels à explorer, des interfaces à essayer et les choix techniques derrière chaque projet.' : 'Explore the software, try the interfaces and see the technical decisions behind each project.'}</p>
      <a href="#dossiers" className="reel-index">{fr ? 'Voir tous les projets' : 'See all projects'}<ArrowDown size={17} aria-hidden="true" /></a>
      <div className="reel-tabs" ref={tabs} role="group" aria-label={fr ? 'Choisir un projet' : 'Choose a project'}>
        {reel.map((entry, position) => <button key={entry.slug} type="button" aria-pressed={position === index} onClick={() => select(position)}>
          {projectName(entry, language)}
        </button>)}
      </div>
    </div>
    <div className="project-reel-view">
      <article key={project.slug} className="reel-project" onFocus={() => setPausedByInteraction(true)} onBlur={event => {
        if (!event.currentTarget.matches(':hover')) setPausedByInteraction(false);
      }} onMouseEnter={() => setPausedByInteraction(true)} onMouseLeave={event => {
        if (!event.currentTarget.contains(document.activeElement)) setPausedByInteraction(false);
      }}>
        <a className="reel-cover-link" href={localizeHref(projectHref(project.slug), language)}
          onTouchStart={startSwipe} onTouchEnd={finishSwipe} onTouchCancel={() => { gesture.current.start = null; }}
          onClick={event => {
            if (gesture.current.swiped && event.detail > 0) event.preventDefault();
            gesture.current.swiped = false;
          }}>
          <ProjectStage project={project} language={language} compact />
          <span>{name}<ArrowUpRight size={19} aria-hidden="true" /></span>
        </a>
        <div className="reel-project-caption">
          <p>{getText(project.summary ?? project.description, language)}</p>
          {proof && <a className="reel-proof" href={localizeHref(proof.href, language)}
            target={externalProof ? '_blank' : undefined} rel={externalProof ? 'noreferrer' : undefined}>
            {proof.label[language]}<ArrowUpRight size={15} aria-hidden="true" />
          </a>}
        </div>
      </article>
      <div className="reel-controls" role="group" aria-label={fr ? 'Défilement des projets' : 'Project slideshow'}>
        <button type="button" onClick={() => select(index - 1)} aria-label={fr ? 'Projet précédent' : 'Previous project'}><ArrowLeft size={17} aria-hidden="true" /></button>
        <span aria-live={playing ? 'off' : 'polite'}>{index + 1} / {reel.length}</span>
        <button type="button" onClick={() => select(index + 1)} aria-label={fr ? 'Projet suivant' : 'Next project'}><ArrowRight size={17} aria-hidden="true" /></button>
        <button type="button" data-reel-rotation="" onClick={() => setRunning(!running)} aria-pressed={running}
          aria-label={fr ? 'Défilement automatique' : 'Automatic slideshow'}>{running ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}</button>
      </div>
    </div>
  </section>;
}
