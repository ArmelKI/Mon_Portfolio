import { useState } from 'react';
import { ArrowDown, ArrowRight, BookOpen, LibraryBig } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { journeyTimeline } from '../../data/chapters';
import './journey-room.css';

const stops = [
  { id: 'toussiana', x: 41, y: 53.5 },
  { id: 'lycee-scientifique', x: 51, y: 62 },
  { id: 'imo-2023', x: 63, y: 40 },
  { id: 'telecom-nancy', x: 75, y: 47 },
  { id: 'wp-ai', x: 70, y: 65 },
  { id: 'sopra-smart-ops', x: 81, y: 55, label: 'Schiltigheim' },
].map(stop => ({ ...journeyTimeline.find(step => step.id === stop.id), ...stop }));

const itinerary = 'M41 53.5 Q46 53 51 62 Q55 49 63 40 Q68 39 75 47 Q68 53 70 65 Q76 68 81 55';

export default function JourneyRoom({ onRead }) {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const [picked, setPicked] = useState(stops[0].id);
  const current = stops.find(stop => stop.id === picked);

  return (
    <section id="chapitres" className="journey-room" aria-labelledby="journey-room-title">
      <picture className="journey-room-art" aria-hidden="true">
        <source media="(max-width: 700px)" srcSet="/assets/images/universe/parcours/cabinet-mobile.webp" />
        <img src="/assets/images/universe/parcours/cabinet.webp" alt="" fetchPriority="high" decoding="async" />
      </picture>
      <header className="journey-room-intro">
        <p className="journey-room-kicker">Burkina Faso <span aria-hidden="true">·</span> {fr ? 'Depuis 2016' : 'Since 2016'}</p>
        <h1 id="journey-room-title">{fr ? 'Mon parcours' : 'My journey'}</h1>
        <p>{fr ? 'Tout commence à l’internat de Toussiana. Les maths m’ont mené à Chiba, puis à l’ingénierie et à l’IA.' : 'It starts at boarding school in Toussiana. Mathematics took me to Chiba, then on to engineering and AI.'}</p>
        <a href="#chronologie">{fr ? 'Voir la chronologie' : 'See the timeline'} <ArrowDown size={16} aria-hidden="true" /></a>
      </header>
      <div className="journey-room-chart">
        <svg className="journey-room-path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d={itinerary} className="journey-room-route-glow" />
          <path d={itinerary} className="journey-room-route" />
          {stops.map(stop => <circle key={stop.id} cx={stop.x} cy={stop.y} r=".55" className="journey-room-mobile-light" />)}
        </svg>
        <div className="journey-room-stops" role="group" aria-label={fr ? 'Étapes sur la carte' : 'Stops on the map'}>
          {stops.map(stop => (
            <button key={stop.id} type="button" className="journey-room-stop" style={{ '--stop-x': stop.x + '%', '--stop-y': stop.y + '%' }}
              aria-controls="journey-room-entry" aria-pressed={stop.id === picked} onClick={() => setPicked(stop.id)}>
              <span className="journey-room-stop-dot" aria-hidden="true" />
              <span>{stop.label ?? stop.place}</span>
            </button>
          ))}
        </div>
      </div>
      <article className="journey-room-entry" id="journey-room-entry" aria-labelledby="journey-room-entry-title">
        <div aria-live="polite">
          <p>{current.place} <span aria-hidden="true">·</span> {current.period[language]}</p>
          <h2 id="journey-room-entry-title">{current.title[language]}</h2>
          <p>{current.summary[language]}</p>
        </div>
        <a href={'#' + current.id} onClick={() => onRead(current.id)}><BookOpen size={16} aria-hidden="true" />{fr ? 'Lire cette étape' : 'Read this milestone'}<ArrowRight size={14} aria-hidden="true" /></a>
      </article>
      <div className="journey-room-desk">
        <a className="journey-room-notebook" href="#recits"><BookOpen size={16} aria-hidden="true" />{fr ? 'Ouvrir le carnet' : 'Open the notebook'}<ArrowRight size={14} aria-hidden="true" /></a>
        <a className="journey-room-library" href="#certifications"><LibraryBig size={16} aria-hidden="true" />{fr ? 'Bibliothèque' : 'Library'}<ArrowRight size={14} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
