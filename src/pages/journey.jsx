import { useState } from 'react';
import { flushSync } from 'react-dom';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { journal } from '../data/traversees';
import { chapterHref, journeyChapters, journeyFilters, journeyProfile, journeyTimeline } from '../data/chapters';
import { useLanguage } from '../context/LanguageContext';
import Capabilities from '../components/sections/Capabilities';
import ExperienceEducation from '../components/sections/ExperienceEducation';
import SelectedCredentials from '../components/sections/SelectedCredentials';
import Contact from '../components/sections/Contact';
import JourneyRoom from '../components/experience/JourneyRoom';

export default function JourneyPage() {
  const { language, siteHref } = useLanguage();
  const fr = language === 'fr';
  const [filter, setFilter] = useState('all');
  const milestones = filter === 'all' ? journeyTimeline : journeyTimeline.filter(step => step.tags.includes(filter));

  function readStop(id) {
    if (filter !== 'all') flushSync(() => setFilter('all'));
    const detail = document.getElementById(id)?.querySelector('details');
    if (detail) detail.open = true;
  }

  return (
    <main id="contenu" className="crossing-content living-journal">
      <JourneyRoom onRead={readStop} />
      <section id="recits" className="terrain-shell journey-stories" aria-labelledby="journey-stories-title">
        <div className="journey-stories-index">
          <h2 id="journey-stories-title">{fr ? 'Les chapitres' : 'The chapters'}</h2>
          <nav aria-labelledby="journey-stories-title">
            {journeyChapters.map(chapter => <a href={siteHref(chapterHref(chapter.id))} key={chapter.id}>
              <span><strong>{chapter.title[language]}</strong><small>{chapter.summary[language]}</small></span>
              <ArrowDownRight size={16} aria-hidden="true" />
            </a>)}
          </nav>
          <div className="journey-story-links">
            <a className="cross-link" href="#chronologie">{fr ? 'Voir la chronologie' : 'See the timeline'} <ArrowDownRight size={14} aria-hidden="true" /></a>
            <a className="cross-link" href="#chapitres">{fr ? 'Revenir à la carte' : 'Back to the map'} <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="journey-stories-narrative">
          {journeyChapters.map(chapter => <article id={chapter.id} className="journey-story" key={chapter.id}>
            <h3>{chapter.title[language]}</h3>
            <p>{chapter.story[language]}</p>
            <div className="journey-story-links">
              {chapter.links.map(link => <a className="cross-link" href={siteHref(link.href)} key={link.href}>{link.label[language]} <ArrowUpRight size={14} aria-hidden="true" /></a>)}
            </div>
          </article>)}
        </div>
      </section>
      <section id="chronologie" className="terrain-shell journey-chronology" aria-labelledby="chronology-title">
        <h2 id="chronology-title">{fr ? 'Les étapes du parcours' : 'Journey timeline'}</h2>
        <div className="journey-filters" role="group" aria-label={fr ? 'Filtrer les étapes' : 'Filter milestones'}>
          {Object.entries(journeyFilters).map(([id, label]) => <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>{label[language]}</button>)}
        </div>
        <p className="journey-filter-count" role="status">{fr ? `${milestones.length} étapes` : `${milestones.length} milestones`}</p>
        <ol>
          {milestones.map(step => <li key={step.id} id={step.id}>
            <p className="journey-step-meta">{step.period[language]}{step.place && <span>{step.place}</span>}</p>
            <div>
              <h3>{step.title[language]}</h3>
              <p>{step.summary[language]}</p>
              <details className="journey-step-detail">
                <summary>{fr ? 'Lire cette étape' : 'Read this milestone'}</summary>
                <p>{step.detail[language]}</p>
                {step.links?.map(link => <a className="cross-link" key={link.href} href={siteHref(link.href)}>{link.label[language]} <ArrowUpRight size={14} aria-hidden="true" /></a>)}
              </details>
              <a className="cross-link" href={siteHref(chapterHref(step.chapter))}>
                {journeyChapters.find(chapter => chapter.id === step.chapter).title[language]}<ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </li>)}
        </ol>
      </section>
      <div className="terrain-shell journal-body">
        <figure className="journal-portrait"><img src="/assets/images/armel-portrait.webp" alt="Armel Stéphane Novak KI" width="1200" height="1200" loading="lazy" decoding="async" /><figcaption>Armel Stéphane Novak KI</figcaption></figure>
        <div>
          <article id="portrait" className="journal-entry">
            <p className="display-kicker">{fr ? 'À propos' : 'About me'}</p>
            <h2>{journeyProfile.motto[language]}</h2>
            <p>{journeyProfile.long[language]}</p>
          </article>
          {journal.map((entry) => <article id={entry.id} className="journal-entry" key={entry.id}>
            <p className="display-kicker">{entry.title} · {entry.region[language]}</p>
            <h2>{entry.chapter[language]}</h2>
            <p>{entry.story[language]}</p>
            <a className="cross-link" href={siteHref(entry.proof.href)}>{entry.proof.label[language]}<ArrowUpRight aria-hidden="true" /></a>
          </article>)}
        </div>
      </div>
      <ExperienceEducation />
      <Capabilities />
      <SelectedCredentials />
      <Contact />
    </main>
  );
}
