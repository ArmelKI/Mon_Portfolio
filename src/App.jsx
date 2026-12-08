import { useEffect } from 'react';
import { ArrowUp, FlaskConical, Github, Globe2, Home, Layers3, LibraryBig, Linkedin, Mail, Route } from 'lucide-react';
import { useLanguage } from './context/LanguageContext';
import { directNav, pageTitle } from './data/traversees';
import { frenchPath, localizeHref } from './data/language-routes';
import { profile } from './data/profile';
import GuideLaunch from './components/experience/GuideLaunch';
import { useLocationHash, useLocationSearch } from './useBrowserState';

const headerIcons = [Home, Layers3, Route, FlaskConical, LibraryBig, Mail];

function PortalHeader({ pathname, project, missing }) {
  const { language, siteHref } = useLanguage();
  const fr = language === 'fr';
  const otherLanguage = fr ? 'en' : 'fr';
  const search = useLocationSearch();
  const hash = useLocationHash();
  const route = frenchPath(pathname).replace(/\/+$/, '') + '/';
  const alternate = localizeHref(missing ? '/404.html' : route + search + hash, otherLanguage);
  return (
    <header className="cross-header universe-header" id="haut-de-page" tabIndex={-1}>
      <div className="cross-header-inner">
        <a className="cross-brand universe-brand" href={siteHref('/')} aria-label={fr ? 'Armel KI, accueil' : 'Armel KI, home'}><span aria-hidden="true">AK</span><strong>Armel KI<small>{fr ? 'Élève-ingénieur · IA · Logiciel' : 'Engineering student · AI · Software'}</small></strong></a>
        <nav className="cross-nav" aria-label={fr ? 'Navigation principale' : 'Main navigation'}>
          {directNav.map((item, index) => {
            const Icon = headerIcons[index];
            const active = route === item.href ? 'page' : item.href !== '/' && route.startsWith(item.href) ? 'location' : undefined;
            const label = item.label[language];
            return <a href={siteHref(item.href)} key={item.href} aria-current={active} aria-label={item.shortLabel ? label : undefined}>
              <Icon aria-hidden="true" />
              <span className={item.shortLabel ? 'cross-nav-full' : undefined}>{label}</span>
              {item.shortLabel && <span className="cross-nav-short" aria-hidden="true">{item.shortLabel[language]}</span>}
            </a>;
          })}
        </nav>
        <div className="portal-tools">
          <GuideLaunch project={project?.slug} />
          <a className="cross-language" href={alternate} lang={otherLanguage} hrefLang={otherLanguage} aria-label={fr ? 'Switch to English' : 'Passer en français'}><Globe2 size={13} aria-hidden="true" />{fr ? 'EN' : 'FR'}</a>
        </div>
      </div>
    </header>
  );
}

function PortalFooter() {
  const { language, siteHref } = useLanguage();
  return <footer className="cross-footer terrain-shell">
    <a className="cross-brand" href={siteHref('/')}>AK <span aria-hidden="true">·</span> Armel KI</a>
    <p>{language === 'fr' ? 'Logiciel, intelligence artificielle et produits de terrain.' : 'Software, artificial intelligence and products grounded in the field.'}</p>
    <div className="cross-footer-socials">
      <a href={profile.socials.github} aria-label="GitHub" target="_blank" rel="noreferrer"><Github /></a>
      <a href={profile.socials.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin /></a>
      <a href={`mailto:${profile.email}`} aria-label="Email"><Mail /></a>
    </div>
    <a className="cross-footer-top" href="#haut-de-page"><ArrowUp aria-hidden="true" />{language === 'fr' ? 'Retour en haut' : 'Back to top'}</a>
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
    document.title = pageTitle(current, language);
  }, [current, language]);

  return (
    <div className="crossing-site universe-site" data-view={kind}>
      <a className="skip-link" href="#contenu">{t.skip}</a>
      <PortalHeader pathname={current.redirect?.split(/[?#]/)[0] ?? pathname} project={project} missing={kind === 'missing'} />
      <Page project={project} />
      <PortalFooter />
    </div>
  );
}
