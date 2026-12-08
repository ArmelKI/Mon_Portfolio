import { useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, MessageSquareText } from 'lucide-react';
import { tierisSampleImage, tierisSamples } from '../../data/tieris-samples';
import { useClientReady } from '../../useBrowserState';
import './tieris-opening.css';

export default function TierisOpening({ language }) {
  const fr = language === 'fr';
  const ready = useClientReady();
  const [selected, setSelected] = useState(0);
  const piece = tierisSamples[selected];
  const sampleName = piece.name[language];
  const request = fr
    ? `Bonjour, je suis intéressé par le pagne ${piece.ref} (${sampleName}). Pourriez-vous me confirmer son prix et le métrage disponible ?`
    : `Hello, I’m interested in fabric ${piece.ref} (${sampleName}). Could you confirm its price and the length available?`;

  function step(direction) {
    setSelected(current => (current + direction + tierisSamples.length) % tierisSamples.length);
  }

  return (
    <section className="case-opening tieris-opening" aria-labelledby="tieris-title" id="nuancier">
      <header className="tieris-heading">
        <p className="case-opening-label">{fr ? 'Catalogue textile · Ouagadougou' : 'Textile catalogue · Ouagadougou'}</p>
        <h1 id="tieris-title">Tieris <em>Fashion</em></h1>
        <p>{fr ? 'Un motif se reconnaît d’un coup d’œil. Pour le retrouver quand on écrit à l’atelier, chaque pagne a aussi sa propre référence.' : 'You can recognise a pattern at a glance. Each fabric also has its own reference so the workshop can find it when you get in touch.'}</p>
      </header>
      <div className="tieris-specimen">
        <div className="tieris-thread" aria-hidden="true" />
        <div className="tieris-photograph">
          <img key={piece.ref} src={tierisSampleImage(piece.ref)} width="400" height="480" alt={sampleName} decoding="async" />
        </div>
        <div className="tieris-browse">
          <button type="button" disabled={!ready} onClick={() => step(-1)} aria-label={fr ? 'Tissu précédent' : 'Previous fabric'}><ArrowLeft size={17} aria-hidden="true" /></button>
          <p className="tieris-specimen-label" aria-live="polite"><span>{piece.ref}</span><strong>{sampleName}</strong></p>
          <button type="button" disabled={!ready} onClick={() => step(1)} aria-label={fr ? 'Tissu suivant' : 'Next fabric'}><ArrowRight size={17} aria-hidden="true" /></button>
        </div>
      </div>
      <div className="tieris-selection">
        <div className="tieris-swatches" role="group" aria-label={fr ? 'Choisir un pagne' : 'Choose a fabric'}>
          {tierisSamples.map((sample, index) => (
            <button type="button" disabled={!ready} aria-pressed={index === selected} key={sample.ref} onClick={() => setSelected(index)}
              aria-label={`${sample.ref} · ${sample.name[language]}`}>
              <img src={tierisSampleImage(sample.ref)} alt="" width="50" height="45" decoding="async" />
              <span>{sample.ref}</span>
            </button>
          ))}
        </div>
        <details className="tieris-request">
          <summary><MessageSquareText size={17} aria-hidden="true" />{fr ? 'Prévisualiser la demande de prix' : 'Preview the price enquiry'}</summary>
          <blockquote>{request}</blockquote>
          <p>{fr ? 'Aperçu de démonstration. Aucun message envoyé.' : 'Demo preview. No message is sent.'}</p>
        </details>
        <a className="cross-link tieris-jump" href="#captures">{fr ? 'Voir le catalogue en situation' : 'See the catalogue in use'} <ArrowDown size={16} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
