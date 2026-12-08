import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { journeyProfile } from '../data/chapters';
import { collected, projectHref, projectName } from '../data/traversees';
import { getText } from '../data/projects';
import '../components/experience/portfolio-home.css';

const axinafa = collected.find(project => project.slug === 'axinafa-ai');
const projects = ['faso-pratique', 'axiane-academy', 'school-reporting'].map(slug => collected.find(project => project.slug === slug));
const stops = [['Toussiana', 'toussiana'], ['Bobo-Dioulasso', 'lycee-scientifique'], ['Chiba', 'imo-2023'], ['Nancy', 'telecom-nancy']];

export default function PortfolioHome() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  return <main className="portfolio-cover" id="contenu">
    <section className="cover-opening" aria-labelledby="cover-title">
      <div className="cover-copy">
        <p className="cover-kicker">Burkina Faso · France</p>
        <h1 id="cover-title">Armel <em>KI</em></h1>
        <p className="cover-lede">{journeyProfile.short[language]}</p>
        <div className="cover-actions">
          <a href="/parcours/#voyage" className="cover-primary">{fr ? 'Suivre mon parcours' : 'Follow my journey'}<ArrowUpRight size={19} aria-hidden="true" /></a>
          <a href="#projet-a-la-une">{fr ? 'Voir ce que je construis' : 'See what I build'}<ArrowDown size={17} aria-hidden="true" /></a>
        </div>
      </div>
      <figure className="cover-person">
        <img src="/assets/images/armel-portrait.webp" alt="Armel Stéphane Novak KI" width="1200" height="1200" decoding="async" fetchPriority="high" />
      </figure>
    </section>
    <nav className="cover-route" aria-label={fr ? 'Étapes du parcours' : 'Journey stops'}>
      <ul>{stops.map(([place, id]) => <li key={id}><a href={`/parcours/#escale-${id}`}>{place}<ArrowUpRight size={14} aria-hidden="true" /></a></li>)}</ul>
    </nav>
    <section className="cover-project" id="projet-a-la-une" aria-labelledby="cover-project-title">
      <div className="cover-project-copy">
        <p className="cover-kicker">{getText(axinafa.status, language)}</p>
        <h2 id="cover-project-title">{fr ? 'D’une vente de jus à un dossier de financement.' : 'From a juice sale to a financing file.'}</h2>
        <p>{fr ? 'Avec AxiNafa, un micro-commerçant peut saisir ses ventes, comprendre les indicateurs de son activité et générer un dossier PDF. La démo suit le cas fictif d’Awa à Bobo-Dioulasso.' : 'With AxiNafa, a micro-merchant can record sales, understand the figures behind the business and generate a PDF. The demo follows Awa, a fictional merchant in Bobo-Dioulasso.'}</p>
        <div className="cover-actions">
          <a className="cover-primary" href={projectHref(axinafa.slug)}>{fr ? 'Découvrir AxiNafa' : 'Explore AxiNafa'}<ArrowRight size={18} aria-hidden="true" /></a>
          <a href={axinafa.demoUrl}>{fr ? 'Essayer la démo' : 'Try the demo'}<ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="cover-screens">
        {axinafa.gallery.map(item => <figure key={item.src}>
          <img src={item.src} alt={getText(item.alt, language)} width={item.width} height={item.height} loading="lazy" decoding="async" />
        </figure>)}
      </div>
    </section>
    <section className="cover-collection" aria-labelledby="cover-collection-title">
      <header>
        <h2 id="cover-collection-title">{fr ? 'Autres réalisations' : 'More work'}</h2>
        <a href="/projets/#dossiers">{fr ? 'Tous les projets' : 'All projects'}<ArrowUpRight size={18} aria-hidden="true" /></a>
      </header>
      <div className="cover-project-grid">
        {projects.map(project => {
          const image = project.cover ?? project.media;
          return <a key={project.slug} href={projectHref(project.slug)}>
            <img src={image.src} alt={getText(image.alt, language)} width={image.width} height={image.height} loading="lazy" decoding="async" />
            <strong>{projectName(project, language)}<ArrowUpRight size={17} aria-hidden="true" /></strong>
            <span>{getText(project.summary ?? project.description, language)}</span>
          </a>;
        })}
      </div>
    </section>
  </main>;
}
