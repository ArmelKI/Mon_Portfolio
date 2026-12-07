import { useEffect } from 'react';
import { ArrowUpRight, FlaskConical, Github, Globe2, Home, Layers3, LibraryBig, Linkedin, Mail, Route } from 'lucide-react';
import { useLanguage } from './context/LanguageContext';
import { directNav, getPage } from './data/traversees';
import { profile } from './data/profile';
import { BoboDiorama, CinematicWorld } from './components/experience/ArmelWorld';
import PortfolioHome from './components/experience/PortfolioHome';
import BoboLayers from './components/experience/BoboLayers';
import BoboArrival from './components/experience/BoboArrival';
import LibraryRoom from './components/experience/LibraryRoom';
import WorldHome from './components/experience/WorldHome';
import { CasePage, ContactPage, JourneyPage, LabPage, MissingPage, ProjectsPage } from './components/experience/Pages';

const headerIcons = [Home, Globe2, Layers3, Route, FlaskConical, LibraryBig];

function PortalHeader() {
  const { language, setLanguage } = useLanguage();
  const fr = language === 'fr';
  return (
    <header className="cross-header universe-header">
      <div className="cross-header-inner">
        <a className="cross-brand universe-brand" href="/" aria-label={fr ? 'Armel KI, accueil' : 'Armel KI, home'}><span aria-hidden="true">AK</span><strong>Armel KI<small>{fr ? 'Élève-ingénieur · IA · Logiciel' : 'Engineering student · AI · Software'}</small></strong></a>
        <nav className="cross-nav" aria-label={fr ? 'Navigation principale' : 'Main navigation'}>
          {directNav.map((item, index) => {
            const Icon = headerIcons[index];
            const active = item.href === '/' ? location.pathname === '/' : location.pathname.startsWith(item.href);
            return <a href={item.href} key={item.href} aria-current={active ? 'page' : undefined}><Icon aria-hidden="true" />{item.label[language]}</a>;
          })}
          <a href="/contact/" aria-current={location.pathname === '/contact/' ? 'page' : undefined}><Mail aria-hidden="true" />Contact</a>
        </nav>
        <button type="button" className="cross-language" lang={fr ? 'en' : 'fr'} onClick={() => setLanguage(fr ? 'en' : 'fr')} aria-label={fr ? 'Switch to English' : 'Passer en français'}><Globe2 size={13} aria-hidden="true" />{fr ? 'FR' : 'EN'}</button>
      </div>
    </header>
  );
}

function PortalFooter() {
  const { language } = useLanguage();
  return <footer className="cross-footer terrain-shell">
    <a className="cross-brand" href="/">AK <span aria-hidden="true">·</span> Armel KI</a>
    <p>{language === 'fr' ? 'Logiciel, intelligence artificielle et produits de terrain.' : 'Software, artificial intelligence and products grounded in the field.'}</p>
    <div>
      <a href={profile.socials.github} aria-label="GitHub" target="_blank" rel="noreferrer"><Github /></a>
      <a href={profile.socials.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin /></a>
      <a href={`mailto:${profile.email}`} aria-label="Email"><Mail /></a>
    </div>
  </footer>;
}

const current = getPage(location.pathname, location.hash);

export default function App() {
  const { language, t } = useLanguage();
  const { kind, project } = current;
  useEffect(() => {
    if (current.redirect) history.replaceState(null, '', current.redirect);
    const id = location.hash.slice(1);
    if (!id || kind === 'world' || kind === 'terrain') return;
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [kind]);

  useEffect(() => {
    const labels = language === 'fr'
      ? { home: 'Accueil', world: 'Armel’s World', bobo: 'Bobo-Dioulasso', terrain: 'Carte', projects: 'Showroom', journey: 'Parcours', library: 'Bibliothèque', lab: 'Armel’s Lab', contact: 'Contact', missing: 'Un détour' }
      : { home: 'Home', world: 'Armel’s World', bobo: 'Bobo-Dioulasso', terrain: 'Map', projects: 'Showroom', journey: 'Journey', library: 'Library', lab: 'Armel’s Lab', contact: 'Contact', missing: 'A detour' };
    const label = kind === 'project' ? (typeof project.title === 'string' ? project.title : project.title[language]).split(' — ')[0] : labels[kind];
    document.title = `${label} — Armel KI`;
  }, [kind, language, project]);

  let content = <PortfolioHome />;
  if (kind === 'world') content = <CinematicWorld />;
  if (kind === 'bobo') {
    const view = new URLSearchParams(location.search).get('vue');
    content = view === 'visite' ? <BoboArrival /> : view === '3d' ? <BoboDiorama /> : <BoboLayers />;
  }
  if (kind === 'terrain') content = <WorldHome />;
  if (kind === 'projects') content = <ProjectsPage />;
  if (kind === 'project') content = <CasePage project={project} />;
  if (kind === 'journey') content = <JourneyPage />;
  if (kind === 'library') content = <LibraryRoom />;
  if (kind === 'lab') content = <LabPage />;
  if (kind === 'contact') content = <ContactPage />;
  if (kind === 'missing') content = <MissingPage />;
  return (
    <div className={`crossing-site ${kind === 'terrain' ? 'crossing-site--world' : ''} universe-site`} data-view={kind}>
      <a className="skip-link" href="#contenu">{t.skip}</a>
      <PortalHeader />
      {content}
      <PortalFooter />
    </div>
  );
}
