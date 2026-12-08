import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, Clock, X } from 'lucide-react';
import { useClientReady } from '../../useBrowserState';
import './salon-opening.css';

const services = [
  { id: 'coupe', title: { fr: 'Coupe femme', en: 'Women’s haircut' }, minutes: 30 },
  { id: 'tressage', title: { fr: 'Box braids', en: 'Box braids' }, minutes: 240 },
];
const days = [
  { id: 'lundi', title: { fr: 'Lundi', en: 'Monday' }, closes: 20 * 60 },
  { id: 'dimanche', title: { fr: 'Dimanche', en: 'Sunday' }, closes: 18 * 60 },
];
const starts = [14 * 60, 16 * 60, 17 * 60 + 30];
const scaleFrom = 14 * 60;
const scaleUntil = 22 * 60;
const at = value => `${Math.floor(value / 60)}:${String(value % 60).padStart(2, '0')}`;
const proportion = value => `${(value - scaleFrom) / (scaleUntil - scaleFrom) * 100}%`;

export default function SalonOpening({ project, language }) {
  const fr = language === 'fr';
  const ready = useClientReady();
  const [service, setService] = useState(services[1]);
  const [day, setDay] = useState(days[1]);
  const [start, setStart] = useState(starts[0]);
  const end = start + service.minutes;
  const fits = end <= day.closes;
  const StatusIcon = fits ? Check : X;

  return <section className="case-opening salon-opening" id="creneaux" aria-labelledby="salon-title">
    <header className="salon-intro">
      <div>
        <p className="case-opening-label">{fr ? 'Réservation · Salon fictif' : 'Booking · Fictional salon'}</p>
        <h1 id="salon-title">Salon <em>Shine</em></h1>
      </div>
      <p>{fr ? 'Une coupe dure 30 minutes, un tressage quatre heures. Essaie le même horaire pour les deux.' : 'A haircut takes 30 minutes. Box braids take four hours. Try the same start time for both.'}</p>
    </header>
    <div className="salon-agenda">
      <h2>{fr ? 'Essaie un horaire' : 'Try a start time'}</h2>
      <div className="salon-pickers">
        <fieldset disabled={!ready}>
          <legend>{fr ? 'Prestation' : 'Service'}</legend>
          <div>{services.map(item => <label key={item.id}>
            <input type="radio" name="salon-service" checked={service === item} onChange={() => setService(item)} />
            <span>{item.title[language]} <small>{item.minutes === 30 ? '30 min' : '4 h'}</small></span>
          </label>)}</div>
        </fieldset>
        <fieldset disabled={!ready}>
          <legend>{fr ? 'Jour' : 'Day'}</legend>
          <div>{days.map(item => <label key={item.id}>
            <input type="radio" name="salon-day" checked={day === item} onChange={() => setDay(item)} />
            <span>{item.title[language]}</span>
          </label>)}</div>
        </fieldset>
        <fieldset disabled={!ready}>
          <legend>{fr ? 'Heure de début' : 'Start time'}</legend>
          <div>{starts.map(value => <label key={value}>
            <input type="radio" name="salon-start" checked={start === value} onChange={() => setStart(value)} />
            <span>{at(value)}</span>
          </label>)}</div>
        </fieldset>
      </div>
      <div className="salon-slot" data-fits={fits} aria-live="polite" aria-atomic="true">
        <div className="salon-hours">
          <p><span>{fr ? 'Prestation' : 'Appointment'}</span><strong>{at(start)} – {at(end)}</strong></p>
          <p><span>{fr ? 'Fermeture' : 'Closing time'}</span><strong>{at(day.closes)}</strong></p>
        </div>
        <div className="salon-timeline" aria-hidden="true" style={{
          '--slot-start': proportion(start), '--slot-end': proportion(end), '--salon-closes': proportion(day.closes),
        }}>
          <span className="salon-closed" />
          <span className="salon-interval" />
          <span className="salon-closing-mark" />
        </div>
        <div className="salon-ticks" aria-hidden="true">{[14, 16, 18, 20, 22].map(hour => <span key={hour}>{hour} h</span>)}</div>
        <p className="salon-verdict"><StatusIcon size={18} aria-hidden="true" />{fits
          ? (fr ? 'La prestation se termine dans les horaires.' : 'The appointment ends within opening hours.')
          : (fr ? 'Cet horaire dépasse la fermeture.' : 'This appointment would end after closing.')}</p>
      </div>
    </div>
    <div className="salon-links">
      <a className="case-opening-action" href={project.demoUrl} target="_blank" rel="noreferrer">
        {fr ? 'Réserver dans la démo' : 'Book in the French demo'} <ArrowUpRight size={17} aria-hidden="true" />
      </a>
      <a className="cross-link" href="#video">{fr ? 'Voir le parcours filmé' : 'Watch the walkthrough'} <ArrowDown size={16} aria-hidden="true" /></a>
    </div>
  </section>;
}
