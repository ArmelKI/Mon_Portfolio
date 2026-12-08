import { useRef, useState } from 'react';
import { ArrowDown, Check, PencilLine, Radio, RotateCcw, Wifi, WifiOff } from 'lucide-react';
import { useClientReady } from '../../useBrowserState';
import './tondtenga-opening.css';

const start = { connected: false, lamp: 'waiting', road: 'review' };

export default function TondtengaOpening({ language }) {
  const fr = language === 'fr';
  const ready = useClientReady();
  const [run, setRun] = useState(start);
  const [editing, setEditing] = useState(false);
  const [description, setDescription] = useState('');
  const tickets = useRef(null);
  const Signal = run.connected ? Wifi : WifiOff;
  const labels = fr
    ? { waiting: 'En attente', review: 'À corriger', sent: 'Transmis' }
    : { waiting: 'Waiting to send', review: 'Needs correction', sent: 'Sent' };

  function reconnect() {
    setRun(previous => ({
      connected: true,
      lamp: 'sent',
      road: previous.road === 'waiting' ? 'sent' : previous.road,
    }));
  }

  function submitCorrection(event) {
    event.preventDefault();
    if (!description.trim()) return;
    tickets.current?.focus({ preventScroll: true });
    setRun(previous => ({ ...previous, road: previous.connected ? 'sent' : 'waiting' }));
    setEditing(false);
  }

  function reset() {
    setRun(start);
    setDescription('');
    setEditing(false);
  }

  return <section className="case-opening tondtenga-opening" aria-labelledby="tondtenga-title">
    <header className="tondtenga-heading">
      <p className="case-opening-label">{fr ? 'Tondtenga · Application citoyenne' : 'Tondtenga · Civic reporting app'}</p>
      <h1 id="tondtenga-title">{fr ? 'Quand le réseau revient' : 'When the signal comes back'}</h1>
      <p>{fr ? 'Deux signalements restent sur le téléphone. La connexion suffit pour le premier. Le second a été refusé et attend une correction.' : 'Two reports are still on the phone. The first can go through when the connection returns. The second was rejected and needs a correction.'}</p>
      <a href="#reprise" className="tondtenga-jump">{fr ? 'Rejouer les deux envois' : 'Replay both submissions'} <ArrowDown size={16} aria-hidden="true" /></a>
    </header>
    <div className="tondtenga-replay" id="reprise">
      <div className="tondtenga-signal">
        <div className="tondtenga-signal-state" role="status"><Signal size={20} aria-hidden="true" />{run.connected ? (fr ? 'Connexion rétablie' : 'Connection restored') : (fr ? 'Hors ligne' : 'Offline')}</div>
        <button type="button" className="case-opening-action tondtenga-action" onClick={reconnect} disabled={!ready || run.connected}>
          {fr ? 'Rétablir la connexion' : 'Restore the connection'} <Radio size={16} aria-hidden="true" />
        </button>
      </div>
      <dl className="tondtenga-tickets" ref={tickets} tabIndex={-1} aria-live="polite" aria-atomic="true">
        <div>
          <dt>{fr ? 'Lampadaire de la place fictive' : 'Streetlight on the sample square'}</dt>
          <dd><span className="tondtenga-stamp" data-state={run.lamp}>{run.lamp === 'sent' && <Check size={15} aria-hidden="true" />}{labels[run.lamp]}</span></dd>
        </div>
        <div>
          <dt>{fr ? 'Route du quartier fictif' : 'Road in the sample neighbourhood'}</dt>
          <dd><span className="tondtenga-stamp" data-state={run.road}>{run.road === 'sent' && <Check size={15} aria-hidden="true" />}{labels[run.road]}</span></dd>
        </div>
      </dl>
      {run.road === 'review' && <div className="tondtenga-correction">
        <p>{fr ? 'Un retour du réseau ne renvoie pas un signalement refusé.' : 'Restoring the connection leaves a rejected report untouched.'}</p>
        <button type="button" className="tondtenga-secondary" aria-expanded={editing} aria-controls="tondtenga-editor"
          onClick={() => setEditing(previous => !previous)} disabled={!ready}>
          <PencilLine size={16} aria-hidden="true" />{editing ? (fr ? 'Fermer la correction' : 'Close correction') : (fr ? 'Ouvrir la correction' : 'Open correction')}
        </button>
        <form id="tondtenga-editor" onSubmit={submitCorrection} hidden={!editing}>
          <label htmlFor="tondtenga-detail">{fr ? 'Préciser le lieu du problème fictif' : 'Add a location detail for the fictional report'}</label>
          <textarea id="tondtenga-detail" rows={2} maxLength={150} value={description} onChange={event => setDescription(event.target.value)} />
          <button type="submit" className="case-opening-action tondtenga-action" disabled={!description.trim()}>{fr ? 'Renvoyer le signalement' : 'Resubmit the report'}</button>
        </form>
      </div>}
      <footer className="tondtenga-replay-footer">
        <p>{fr ? 'Rejeu local sur deux signalements fictifs.' : 'Local replay with two fictional reports.'}</p>
        <button type="button" className="tondtenga-secondary" onClick={reset} disabled={!ready || (run === start && !editing && !description)}>
          <RotateCcw size={15} aria-hidden="true" />{fr ? 'Recommencer' : 'Start over'}
        </button>
      </footer>
    </div>
  </section>;
}
