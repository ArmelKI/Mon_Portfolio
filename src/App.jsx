import { useEffect } from 'react';
import { FlaskConical, Github, Globe2, Home, Layers3, LibraryBig, Linkedin, Mail, Route } from 'lucide-react';
import { useLanguage } from './context/LanguageContext';
import { directNav } from './data/traversees';
import { profile } from './data/profile';
import GuideLaunch from './components/experience/GuideLaunch';
import { useClientReady } from './useBrowserState';

const headerIcons = [Home, Layers3, Route, FlaskConical, LibraryBig, Mail];

function PortalHeader({ pathname, project }) {
  const { language, setLanguage } = useLanguage();
  const fr = language === 'fr';
  const ready = useClientReady();
  const route = pathname.replace(/\/+$/, '') + '/';
  return (
    <header className="cross-header universe-header">
      <div className="cross-header-inner">
        <a className="cross-brand universe-brand" href="/" aria-label={fr ? 'Armel KI, accueil' : 'Armel KI, home'}><span aria-hidden="true">AK</span><strong>Armel KI<small>{fr ? 'Élève-ingénieur · IA · Logiciel' : 'Engineering student · AI · Software'}</small></strong></a>
        <nav className="cross-nav" aria-label={fr ? 'Navigation principale' : 'Main navigation'}>
          {directNav.map((item, index) => {
            const Icon = headerIcons[index];
            const active = route === item.href ? 'page' : item.href !== '/' && route.startsWith(item.href) ? 'location' : undefined;
            const label = item.label[language];
            return <a href={item.href} key={item.href} aria-current={active} aria-label={item.shortLabel ? label : undefined}>
              <Icon aria-hidden="true" />
              <span className={item.shortLabel ? 'cross-nav-full' : undefined}>{label}</span>
              {item.shortLabel && <span className="cross-nav-short" aria-hidden="true">{item.shortLabel[language]}</span>}
            </a>;
          })}
        </nav>
        <div className="portal-tools">
          <GuideLaunch project={project?.slug} />
          <button type="button" className="cross-language" disabled={!ready} lang={fr ? 'en' : 'fr'} onClick={() => setLanguage(fr ? 'en' : 'fr')} aria-label={fr ? 'Switch to English' : 'Passer en français'}><Globe2 size={13} aria-hidden="true" />{fr ? 'FR' : 'EN'}</button>
        </div>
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

export default function App({ current, Page, pathname, restoreFragment = false }) {
  const { language, t } = useLanguage();
  const { kind, project } = current;
  useEffect(() => {
    if (current.redirect) history.replaceState(null, '', current.redirect);
    if (!restoreFragment) return;
    const id = location.hash.slice(1);
    if (!id) return;
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [current, restoreFragment]);

  useEffect(() => {
    const labels = language === 'fr'
      ? { home: 'Accueil', projects: 'Projets', journey: 'Parcours', library: 'Bibliothèque', lab: 'Armel’s Lab', contact: 'Contact', missing: 'Un détour' }
      : { home: 'Home', projects: 'Projects', journey: 'Journey', library: 'Library', lab: 'Armel’s Lab', contact: 'Contact', missing: 'A detour' };
    const label = kind === 'project' ? (typeof project.title === 'string' ? project.title : project.title[language]).split(' — ')[0] : labels[kind];
    document.title = `${label} — Armel KI`;
  }, [kind, language, project]);

  return (
    <div className="crossing-site universe-site" data-view={kind}>
      <a className="skip-link" href="#contenu">{t.skip}</a>
      <PortalHeader pathname={pathname} project={project} />
      <Page project={project} />
      <PortalFooter />
    </div>
  );
}
