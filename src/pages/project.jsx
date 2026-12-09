import { ArrowDownRight, ArrowLeft, ArrowUpRight, CirclePlay, FileText, Github, Mail } from 'lucide-react';
import { projectName } from '../data/traversees';
import { localizeHref } from '../data/language-routes';
import { getText } from '../data/projects';
import { profile } from '../data/profile';
import { hasProjectStage } from '../data/project-compositions';
import { caseStoryFor } from '../data/case-stories';
import { caseContinuations } from '../data/case-continuations';
import { projectEvidence } from '../data/project-evidence';
import { collectionProof, publicWalkthrough } from '../data/project-proofs';
import { useLanguage } from '../context/LanguageContext';
import { useLocationHash } from '../useBrowserState';
import CaseGallery from '../components/experience/CaseGallery';
import CaseNarrative from '../components/experience/CaseNarrative';
import CaseOpening from '../components/experience/CaseOpening';
import PageIntro from '../components/experience/PageIntro';
import ProjectStage from '../components/experience/ProjectStage';
import ProjectThumbnail from '../components/experience/ProjectThumbnail';

function CaseActions({ project, language, copy, showDemo = true, showVideo = true }) {
  const fr = language === 'fr';
  const code = project.repoUrl ?? project.url;
  const visit = encodeURIComponent((fr ? 'Démonstration — ' : 'Walkthrough — ') + projectName(project, language));
  return (
    <div className="case-actions">
      {showDemo && project.demoUrl && <a className="cross-button cross-button--primary" href={localizeHref(project.demoUrl, language)} target={project.demoUrl.startsWith('/laboratoire/') ? undefined : '_blank'} rel="noreferrer">{getText(project.demoLabel, language) || copy.demo}<ArrowUpRight aria-hidden="true" /></a>}
      {showVideo && project.video && <a className="cross-button cross-button--paper" href="#video"><CirclePlay aria-hidden="true" />{fr ? 'Voir le parcours' : 'Watch the walkthrough'}</a>}
      {project.sampleExport && <a className="cross-button cross-button--paper" href={project.sampleExport.href} download><FileText aria-hidden="true" />{getText(project.sampleExport.label, language)}</a>}
      {code && <a className="cross-button cross-button--paper" href={code} target="_blank" rel="noreferrer"><Github aria-hidden="true" />{copy.code}</a>}
      {project.privateDemo && <a className="cross-link" href={`mailto:${profile.email}?subject=${visit}`}><Mail aria-hidden="true" />{fr ? 'Demander une visite' : 'Request a walkthrough'}</a>}
    </div>
  );
}

function CaseSystem({ project, language, id }) {
  return <aside className="case-system" id={id}>
    <h2>{language === 'fr' ? 'Architecture & outils' : 'Architecture & tools'}</h2>
    {project.architecture?.length && <ol>{project.architecture.map((item, index) => <li key={getText(item, 'fr')}>{getText(item, language)}{index < project.architecture.length - 1 && <ArrowDownRight aria-hidden="true" />}</li>)}</ol>}
    <ul className="tech-list">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
  </aside>;
}

function CaseEvidence({ project, language, siteHref }) {
  const fr = language === 'fr';
  const film = publicWalkthrough(project);
  const proof = collectionProof(project);
  const links = [...new Map([proof, film].filter(Boolean).map(item => [item.href, item])).values()];
  if (project.gallery?.length) links.push({ href: '#captures', label: { fr: 'Voir les captures', en: 'See the screenshots' } });
  else if (!links.length && project.media) links.push({ href: project.media.src, label: { fr: 'Ouvrir la capture', en: 'Open the screenshot' } });
  return <section className="case-evidence" id="preuves" aria-labelledby="case-evidence-title">
    <h2 id="case-evidence-title">{fr ? 'Ce que tu peux vérifier' : 'What you can verify'}</h2>
    <p>{getText(projectEvidence[project.slug], language)}</p>
    <ul>{links.map(item => <li key={item.href}>
      <a className="cross-link" href={siteHref(item.href)}>{getText(item.label, language)}<ArrowUpRight aria-hidden="true" /></a>
    </li>)}</ul>
  </section>;
}

export default function CasePage({ project }) {
  const { language, t, siteHref } = useLanguage();
  const hash = useLocationHash();
  const fr = language === 'fr';
  const notes = [[t.projects.problem, project.problem], [t.projects.built, project.built], [t.projects.challenge, project.challenge], [t.projects.result, project.result], [t.projects.state, project.limitations]].filter(([, value]) => value);
  const images = [project.media, ...(project.gallery ?? [])].filter(Boolean);
  const hasOpening = Boolean(caseStoryFor(project.slug));
  const stage = !hasOpening && hasProjectStage(project);
  const actions = <CaseActions project={project} language={language} copy={t.projects}
    showDemo={!hasOpening || ['axinafa-ai', 'axiane-academy'].includes(project.slug)} showVideo={!hasOpening} />;
  const gallery = images.length > 1
    ? <CaseGallery key={project.slug} images={images} label={projectName(project, language)} language={language} />
    : !stage && project.media && <figure className={`case-image case-image--${project.slug}`}><ProjectThumbnail project={project} language={language} />{project.media.caption && <figcaption>{getText(project.media.caption, language)}</figcaption>}</figure>;
  const video = project.video && <section className="case-screen" id="video" aria-labelledby="video-title">
    <h2 id="video-title">{fr ? 'Parcours filmé' : 'Recorded walkthrough'}</h2>
    <p>{getText(project.video.summary, language)}</p>
    <video controls playsInline preload="none" poster={project.video.poster ?? (hasOpening ? project.media?.src : undefined)} aria-labelledby="video-title">
      <source src={project.video.src} type={project.video.type ?? 'video/mp4'} />
      {project.video.captions && ['fr', 'en'].map(code => <track key={code} kind="captions" src={project.video.captions[code]}
        srcLang={code} label={code === 'fr' ? 'Français' : 'English'} default={language === code} />)}
      <a href={project.video.src}>{fr ? 'Ouvrir la vidéo' : 'Open the video'}</a>
    </video>
  </section>;
  const system = <CaseSystem project={project} language={language} id={hasOpening ? undefined : 'architecture'} />;
  const continuations = caseContinuations[project.slug];
  return (
    <main id="contenu" className="crossing-content case-page">
      <div className="case-top terrain-shell"><a className="cross-link" href={siteHref('/projets/')}><ArrowLeft aria-hidden="true" />{fr ? 'Tous les projets' : 'All projects'}</a></div>
      {hasOpening ? <CaseOpening project={project} language={language} />
        : <PageIntro label={getText(project.status, language)} title={projectName(project, language)}
          description={getText(project.summary ?? project.description, language)}>{actions}</PageIntro>}
      <div className="terrain-shell case-file">
        {hasOpening ? <>
          <CaseNarrative project={project} language={language} actions={actions} gallery={gallery} video={video} />
          <details className="case-story-technical" id="architecture" open={hash === '#architecture' || undefined}>
            <summary>{fr ? 'Consulter les détails techniques' : 'Read the technical details'}</summary>
            {system}
            {project.challenge && <p className="story-evidence-note">{getText(project.challenge, language)}</p>}
          </details>
        </> : <>
          {project.prototypeOrigin && <section className="case-attribution" id="contribution" aria-labelledby="origin-title">
            <h2 id="origin-title">{fr ? 'Origine du prototype' : 'Prototype origin'}</h2>
            <p>{getText(project.prototypeOrigin, language)}</p>
          </section>}
          {stage && <ProjectStage project={project} language={language} />}
          {gallery}
          <div className="case-file-body">
            {notes.length > 0 && <section aria-label={fr ? 'Étude de cas' : 'Case study'}>
              {notes.map(([heading, content]) => <div className="case-section" key={heading}><h2>{heading}</h2><p>{getText(content, language)}</p></div>)}
            </section>}
            {project.highlights && <section className="case-section"><h2>{fr ? 'Ce que le projet montre' : 'What the project demonstrates'}</h2>
              <ul>{getText(project.highlights, language).map(item => <li key={item}>{item}</li>)}</ul>
            </section>}
            {system}
          </div>
          {video}
        </>}
      </div>
      <div className="terrain-shell"><CaseEvidence project={project} language={language} siteHref={siteHref} /></div>
      {continuations && <nav className="terrain-shell case-continuations" aria-labelledby="case-continuations-title">
        <h2 id="case-continuations-title">{fr ? 'Poursuivre la visite' : 'Keep exploring'}</h2>
        <ul>{continuations.map(({ href, label, detail }) => <li key={href}>
          <a href={siteHref(href)}><strong>{label[language]}</strong><ArrowUpRight size={17} aria-hidden="true" />
            <span>{detail[language]}</span>
          </a>
        </li>)}</ul>
      </nav>}
    </main>
  );
}
