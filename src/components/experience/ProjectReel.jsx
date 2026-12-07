import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { orderedProjects, projectHref, projectName } from '../../data/traversees';
import { getText } from '../../data/projects';

const reel = ['axinafa-ai', 'faso-pratique', 'glow-soft', 'axiane-academy', 'school-reporting']
  .map(slug => orderedProjects.find(item => item.slug === slug));

export default function ProjectReel({ language }) {
  const fr = language === 'fr';
  const [index, setIndex] = useState(0);
  const [running, setRunning] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [inView, setInView] = useState(false);
  const [pausedByInteraction, setPausedByInteraction] = useState(false);
  const section = useRef(null);
  const project = reel[index];
  const image = project.media;
  const name = projectName(project, language);
  const playing = running && inView && !pausedByInteraction;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: .22 });
    observer.observe(section.current);
    const setting = matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = event => setRunning(!event.matches);
    setting.addEventListener('change', onMotionChange);
    return () => { observer.disconnect(); setting.removeEventListener('change', onMotionChange); };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      if (!document.hidden) setIndex(current => (current + 1) % reel.length);
    }, 8500);
    return () => clearInterval(timer);
  }, [playing]);

  function select(index) {
    setRunning(false);
    setIndex((index + reel.length) % reel.length);
  }

  return <section className="project-reel" ref={section} aria-labelledby="project-reel-title">
    <div className="project-reel-copy">
      <h1 id="project-reel-title">{fr ? <>Mes <em>projets.</em></> : <>My <em>projects.</em></>}</h1>
      <p>{fr ? 'Des logiciels à explorer, des interfaces à essayer et les choix techniques derrière chaque projet.' : 'Explore the software, try the interfaces and see the technical decisions behind each project.'}</p>
      <a href="#dossiers" className="reel-index">{fr ? 'Voir tous les projets' : 'See all projects'}<ArrowDown size={17} aria-hidden="true" /></a>
      <div className="reel-tabs" role="group" aria-label={fr ? 'Choisir un projet' : 'Choose a project'}>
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
        <a href={projectHref(project.slug)}>
          <img src={image.src} alt={getText(image.alt, language)} width={image.width} height={image.height} decoding="async" />
          <span>{name}<ArrowUpRight size={19} aria-hidden="true" /></span>
        </a>
        <p>{getText(project.summary ?? project.description, language)}</p>
      </article>
      <div className="reel-controls" role="group" aria-label={fr ? 'Défilement des projets' : 'Project slideshow'}>
        <button type="button" onClick={() => select(index - 1)} aria-label={fr ? 'Projet précédent' : 'Previous project'}><ArrowLeft size={17} aria-hidden="true" /></button>
        <span aria-live={playing ? 'off' : 'polite'}>{index + 1} / {reel.length}</span>
        <button type="button" onClick={() => select(index + 1)} aria-label={fr ? 'Projet suivant' : 'Next project'}><ArrowRight size={17} aria-hidden="true" /></button>
        <button type="button" onClick={() => setRunning(value => !value)} aria-pressed={running}
          aria-label={fr ? 'Défilement automatique' : 'Automatic slideshow'}>{running ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}</button>
      </div>
    </div>
  </section>;
}
