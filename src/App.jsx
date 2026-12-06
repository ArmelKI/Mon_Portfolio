import { useEffect } from 'react';
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { useLanguage } from './context/LanguageContext';
import { directNav, getPage } from './data/traversees';
import { profile } from './data/profile';
import WorldHome from './components/experience/WorldHome';
import { CasePage, JourneyPage, LabPage, MissingPage, ProjectsPage } from './components/experience/Pages';

function PortalHeader({ world }) {
  const { language, setLanguage } = useLanguage();
  const fr = language === 'fr';
  return (
    <header className={`cross-header${world ? ' cross-header--world' : ''}`}>
      <div className="cross-header-inner">
        <a className="cross-brand" href="/" aria-label={fr ? 'Armel KI, accueil' : 'Armel KI, home'}><span>AK</span> Armel KI</a>
        <nav className="cross-nav" aria-label={fr ? 'Navigation principale' : 'Main navigation'}>
          {directNav.slice(1).map(item => <a href={item.href} key={item.href} aria-current={location.pathname.startsWith(item.href) ? 'page' : undefined}>{item.label[language]}</a>)}
          <a href="/parcours/#contact">Contact <ArrowUpRight aria-hidden="true" /></a>
        </nav>
        <button type="button" className="cross-language" lang={fr ? 'en' : 'fr'} onClick={() => setLanguage(fr ? 'en' : 'fr')} aria-label={fr ? 'Switch to English' : 'Passer en français'}>{fr ? 'EN' : 'FR'}</button>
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
    if (!id || kind === 'world') return;
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [kind]);

  useEffect(() => {
    const labels = language === 'fr'
      ? { world: 'Traversées', projects: 'Projets', journey: 'Parcours', lab: 'Laboratoire', missing: 'Un détour' }
      : { world: 'Crossings', projects: 'Projects', journey: 'Journey', lab: 'Lab', missing: 'A detour' };
    const label = kind === 'project' ? (typeof project.title === 'string' ? project.title : project.title[language]).split(' — ')[0] : labels[kind];
    document.title = `${label} — Armel KI`;
  }, [kind, language, project]);

  let content = <WorldHome />;
  if (kind === 'projects') content = <ProjectsPage />;
  if (kind === 'project') content = <CasePage project={project} />;
  if (kind === 'journey') content = <JourneyPage />;
  if (kind === 'lab') content = <LabPage />;
  if (kind === 'missing') content = <MissingPage />;
  return (
    <div className={kind === 'world' ? 'crossing-site crossing-site--world' : 'crossing-site'}>
      <a className="skip-link" href="#contenu">{t.skip}</a>
      <PortalHeader world={kind === 'world'} />
      {content}
      <PortalFooter />
    </div>
  );
}
