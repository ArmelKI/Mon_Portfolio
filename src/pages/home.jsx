import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Bus } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useClientReady, useReducedMotion } from '../useBrowserState';
import { journeyProfile } from '../data/chapters';
import { collected, projectHref, projectName } from '../data/traversees';
import { getText } from '../data/projects';
import { classifyOperation, operationLabels } from '../world/axinafa-classifier';
import '../components/experience/portfolio-home.css';

const axinafa = collected.find(project => project.slug === 'axinafa-ai');
const projects = ['faso-pratique', 'axiane-academy', 'school-reporting'].map(slug => collected.find(project => project.slug === slug));
const stops = [['Toussiana', 'toussiana'], ['Bobo-Dioulasso', 'lycee-scientifique'], ['Chiba', 'imo-2023'], ['Nancy', 'telecom-nancy']];
const preview = [
  { crop: '/assets/images/projects/axinafa-saisie-detail.webp', title: { fr: 'Saisir une vente', en: 'Record a sale' }, detail: { fr: '« Vente jus gingembre 6500 » devient une recette de 6 500 FCFA. Awa voit la catégorie proposée avant d’enregistrer.', en: '“Ginger juice sale 6500” becomes 6,500 CFA francs in revenue. Awa sees the suggested category before saving.' } },
  { crop: '/assets/images/projects/axinafa-score-detail.webp', title: { fr: 'Lire le pré-score', en: 'Read the preliminary score' }, detail: { fr: 'Awa retrouve les trois facteurs du pré-score. Elle peut ensuite exporter un dossier PDF avec le résumé de son activité.', en: 'Awa can see the three factors behind the preliminary score. She can then export a PDF that summarises her activity.' } },
];

const clampProgress = value => Math.max(0, Math.min(1, value));
const initialOperation = 'Vente jus gingembre';

function CoverOperation({ fr, ready }) {
  const [entry, setEntry] = useState(initialOperation);
  const [result, setResult] = useState(() => classifyOperation(initialOperation));
  const offset = fr ? 0 : 1;
  return <form className="cover-operation" onSubmit={event => {
    event.preventDefault();
    if (entry.trim()) setResult(classifyOperation(entry));
  }}>
    <label htmlFor="cover-operation-input">{fr ? 'Essaie une description fictive' : 'Try a sample description in French'}</label>
    <div>
      <input id="cover-operation-input" type="text" lang="fr" value={entry} maxLength={140} required
        disabled={!ready} onChange={event => setEntry(event.target.value)} />
      <button type="submit" disabled={!ready}>{fr ? 'Catégoriser' : 'Categorise'}<ArrowRight size={15} aria-hidden="true" /></button>
    </div>
    <output htmlFor="cover-operation-input" role="status" aria-atomic="true">
      <strong>{operationLabels[result.id][offset]} · {operationLabels[result.flow][offset]}</strong>
      {result.matched.length ? <span>{fr ? 'Indices' : 'Keywords'} <i lang="fr">{result.matched.join(', ')}</i></span>
        : <span>{fr ? 'Catégorie par défaut, aucun indice trouvé.' : 'Default category, no keyword matched.'}</span>}
    </output>
  </form>;
}

export default function PortfolioHome() {
  const { language, siteHref } = useLanguage();
  const ready = useClientReady();
  const reduced = useReducedMotion();
  const [selected, setSelected] = useState(0);
  const portrait = useRef(null);
  const departure = useRef(null);
  const route = useRef(null);
  const feature = useRef(null);
  const screens = useRef(null);
  const fr = language === 'fr';

  useEffect(() => {
    if (reduced) return;
    const photo = portrait.current;
    const firstLeg = departure.current;
    const trace = route.current;
    const unfold = screens.current;
    const panel = feature.current;
    const mobile = window.matchMedia('(max-width: 760px)');
    let frame = 0;
    function render() {
      frame = 0;
      const height = window.innerHeight;
      const scroll = window.scrollY;
      const edge = panel.getBoundingClientRect().top;
      const progress = clampProgress((height * .92 - edge) / (height * .67));
      const departureDistance = Math.min(140, height * .21);
      const firstLegProgress = clampProgress(scroll / departureDistance);
      photo.style.setProperty('--portrait-exit', clampProgress(scroll / (height * .85)).toFixed(3));
      firstLeg.style.setProperty('--departure-progress', firstLegProgress.toFixed(3));
      const routeProgress = mobile.matches
        ? (firstLegProgress + 2 * clampProgress((scroll - departureDistance) / (height * .8))) / 3
        : clampProgress(.36 + scroll / (height * .8));
      trace.style.setProperty('--route-travel', routeProgress.toFixed(3));
      unfold.style.setProperty('--spread-open', progress.toFixed(3));
      panel.style.setProperty('--cover-arrival', progress.toFixed(3));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(render);
    }
    render();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      photo.style.removeProperty('--portrait-exit');
      firstLeg.style.removeProperty('--departure-progress');
      trace.style.removeProperty('--route-travel');
      unfold.style.removeProperty('--spread-open');
      panel.style.removeProperty('--cover-arrival');
    };
  }, [reduced]);

  return <main className="portfolio-cover" id="contenu">
    <section className="cover-opening" aria-labelledby="cover-title">
      <div className="cover-copy">
        <p className="cover-kicker">Burkina Faso · France</p>
        <h1 id="cover-title">Armel <em>KI</em></h1>
        <div className="cover-departure" ref={departure}>
          <a href={siteHref('/parcours/#escale-toussiana')}>Toussiana <small>· 2016</small></a>
          <span className="cover-departure-track" aria-hidden="true">
            <span className="cover-departure-trail"><Bus className="cover-departure-bus" size={24} strokeWidth={1.8} /></span>
          </span>
          <span className="cover-departure-stop">Bobo-Dioulasso</span>
        </div>
        <p className="cover-lede">{journeyProfile.short[language]}</p>
        <div className="cover-actions">
          <a href={siteHref('/parcours/#voyage')} className="cover-primary">{fr ? 'Suivre mon parcours' : 'Follow my journey'}<ArrowUpRight size={19} aria-hidden="true" /></a>
          <a href="#projet-a-la-une">{fr ? 'Voir ce que je construis' : 'See what I build'}<ArrowDown size={17} aria-hidden="true" /></a>
        </div>
      </div>
      <figure className="cover-person" ref={portrait}>
        <img src="/assets/images/armel-portrait.webp" alt="Armel Stéphane Novak KI" width="1200" height="1200" decoding="async" fetchPriority="high" />
      </figure>
    </section>
    <nav className="cover-route" ref={route} aria-label={fr ? 'Étapes du parcours' : 'Journey stops'}>
      <ul>{stops.map(([place, id]) => <li key={id} className={id === 'lycee-scientifique' ? 'cover-stop--bobo' : undefined}><a href={siteHref(`/parcours/#escale-${id}`)}>{place}<ArrowUpRight size={13} aria-hidden="true" /></a></li>)}</ul>
    </nav>
    <section className="cover-project" id="projet-a-la-une" ref={feature} aria-labelledby="cover-project-title">
      <div className="cover-thread" aria-hidden="true" />
      <div className="cover-project-inner">
        <p className="cover-project-label"><strong>AxiNafa</strong><span>{fr ? 'Prototype de concours' : 'Competition prototype'}</span></p>
        <div className="cover-project-copy">
          <h2 id="cover-project-title">{fr ? 'De la vente au financement' : 'From a sale to a funding application'}</h2>
          <p>{fr ? 'Dans ce scénario fictif, Awa note ses ventes à Bobo-Dioulasso. AxiNafa l’aide à préparer son dossier de financement.' : 'In this fictional scenario, Awa records her sales in Bobo-Dioulasso. AxiNafa helps her prepare a funding application.'}</p>
        </div>
        <div className="cover-proof">
          <div className="cover-proof-controls" role="group" aria-label={fr ? 'Étapes dans AxiNafa' : 'Steps in AxiNafa'}>
            {preview.map(({ title }, index) => <button key={title.en} type="button" disabled={!ready}
              aria-pressed={selected === index} aria-controls="cover-proof-detail" onClick={() => setSelected(index)}>{getText(title, language)}</button>)}
          </div>
          <div className="cover-screens" ref={screens}>
            {axinafa.gallery.map((item, index) => <figure key={item.src} data-selected={selected === index}>
              <picture>
                <source media="(max-width: 760px)" srcSet={preview[index].crop} width="860" height="1000" />
                <img src={item.src} alt={getText(item.alt, language)} width={item.width} height={item.height} loading="lazy" decoding="async" />
              </picture>
            </figure>)}
          </div>
          <div className="cover-proof-detail" id="cover-proof-detail">
            <p aria-live="polite">{getText(preview[selected].detail, language)}</p>
            <a href={axinafa.gallery[selected].src} target="_blank" rel="noreferrer">{fr ? 'Agrandir la capture' : 'Open the screenshot at full size'}<ArrowUpRight size={14} aria-hidden="true" /></a>
            <noscript><a href={axinafa.gallery[1].src}>{fr ? 'Voir l’écran de pré-score' : 'See the preliminary score screen'}<ArrowUpRight size={14} aria-hidden="true" /></a></noscript>
          </div>
        </div>
        <div className="cover-project-practice">
          <CoverOperation fr={fr} ready={ready} />
          <div className="cover-actions">
            <a className="cover-primary" href={siteHref(projectHref(axinafa.slug))}>{fr ? 'Découvrir AxiNafa' : 'Explore AxiNafa'}<ArrowRight size={18} aria-hidden="true" /></a>
            <a href={axinafa.demoUrl}>{fr ? 'Essayer la démo' : 'Try the demo'}<ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </section>
    <section className="cover-collection" aria-labelledby="cover-collection-title">
      <header>
        <h2 id="cover-collection-title">{fr ? 'Autres réalisations' : 'More work'}</h2>
        <a href={siteHref('/projets/#dossiers')}>{fr ? 'Tous les projets' : 'All projects'}<ArrowUpRight size={18} aria-hidden="true" /></a>
      </header>
      <div className="cover-project-grid">
        {projects.map(project => {
          const image = project.cover ?? project.media;
          return <a key={project.slug} href={siteHref(projectHref(project.slug))}>
            <img src={image.src} alt={getText(image.alt, language)} width={image.width} height={image.height} loading="lazy" decoding="async" />
            <strong>{projectName(project, language)}<ArrowUpRight size={17} aria-hidden="true" /></strong>
            <span>{getText(project.summary ?? project.description, language)}</span>
          </a>;
        })}
      </div>
    </section>
  </main>;
}
