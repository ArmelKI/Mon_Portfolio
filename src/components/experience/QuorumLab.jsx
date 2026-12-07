import { useState } from 'react';
import { Activity, RotateCcw, Send } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const initial = { revision: 0, replicas: [0, 0, 0], online: [true, true, true], outcome: null };

export default function QuorumLab() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const [state, setState] = useState(initial);
  const available = state.online.filter(Boolean).length;

  function toggle(node) {
    setState(current => {
      const online = current.online.map((value, index) => index === node ? !value : value);
      const replicas = current.replicas.map((revision, index) => index === node && online[node] ? current.revision : revision);
      return { ...current, online, replicas, outcome: null };
    });
  }

  function write() {
    setState(current => {
      if (current.online.filter(Boolean).length < 2) return { ...current, outcome: 'refused' };
      const revision = current.revision + 1;
      return { ...current, revision, outcome: 'confirmed', replicas: current.replicas.map((saved, index) => current.online[index] ? revision : saved) };
    });
  }

  return <section className="terrain-shell lab-quorum" id="quorum" aria-labelledby="quorum-title">
    <div className="gradient-copy">
      <p className="display-kicker">{fr ? 'Systèmes distribués · Simulation' : 'Distributed systems · Simulation'}</p>
      <h2 id="quorum-title">{fr ? 'Le service tient-il encore ?' : 'Is the service still up?'}</h2>
      <p>{fr ? 'Trois nœuds gardent une copie d’un document. Coupe un nœud, puis tente une écriture. Cette simulation confirme une version dès que deux nœuds sont disponibles. Un nœud rétabli récupère la version confirmée.' : 'Three nodes keep a copy of a document. Take a node offline, then try writing. This simulation confirms a version when at least two nodes are available. A restored node catches up with the confirmed version.'}</p>
      <div className="gradient-buttons">
        <button type="button" className="cross-button cross-button--primary" onClick={write}><Send aria-hidden="true" />{fr ? 'Écrire une version' : 'Write a version'}</button>
        <button type="button" className="cross-link" onClick={() => setState(initial)}><RotateCcw aria-hidden="true" />{fr ? 'Réinitialiser' : 'Reset'}</button>
      </div>
    </div>
    <div className="quorum-field">
      <div className="quorum-source"><Activity size={19} aria-hidden="true" /><span>{fr ? 'Document' : 'Document'}</span><strong>v{state.revision}</strong></div>
      <div className="quorum-nodes" role="group" aria-label={fr ? 'Disponibilité des nœuds' : 'Node availability'}>
        {state.online.map((online, index) => <button key={index} type="button" onClick={() => toggle(index)} aria-pressed={online}
          aria-label={`${fr ? 'Nœud' : 'Node'} ${index + 1} ${online ? (fr ? 'en ligne' : 'online') : (fr ? 'hors ligne' : 'offline')}`}>
          <span>{fr ? 'Nœud' : 'Node'} {index + 1}</span><strong>v{state.replicas[index]}</strong>
          <span>{online ? (fr ? 'En ligne' : 'Online') : (fr ? 'Hors ligne' : 'Offline')}</span>
        </button>)}
      </div>
      <p className="quorum-status" role="status">{state.outcome === 'refused'
        ? (fr ? `Écriture refusée · ${available}/3 nœuds disponibles` : `Write refused · ${available}/3 nodes available`)
        : state.outcome === 'confirmed'
          ? (fr ? `Version ${state.revision} confirmée · ${available}/3 copies à jour` : `Version ${state.revision} confirmed · ${available}/3 copies up to date`)
          : (fr ? `${available}/3 nœuds disponibles · Le seuil est de 2` : `${available}/3 nodes available · Threshold is 2`)}</p>
    </div>
  </section>;
}
