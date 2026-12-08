import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Minus, Plus } from 'lucide-react';
import { getText } from '../../data/projects';
import { tieksonCooking, tieksonObservation, tieksonPortions, tieksonQuote } from '../../data/tiekson-evidence';
import { useClientReady } from '../../useBrowserState';
import './tiekson-opening.css';

const numberStyles = { maximumFractionDigits: 0 };
const dateStyles = { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' };

export default function TieksonOpening({ project, language }) {
  const fr = language === 'fr';
  const ready = useClientReady();
  const [portion, setPortion] = useState(tieksonPortions[0]);
  const [cooking, setCooking] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const locale = fr ? 'fr-FR' : 'en-GB';
  const xof = amount => `${new Intl.NumberFormat(locale, numberStyles).format(amount)} F CFA`;
  const date = new Intl.DateTimeFormat(locale, dateStyles).format(new Date(tieksonObservation));
  const dish = fr ? 'Attiéké au poisson' : 'Attiéké with fish';

  return (
    <section className="case-opening tiekson-opening" id="assiette" aria-labelledby="tiekson-title">
      <div className="tiekson-board">
        <p className="case-opening-label">{fr ? 'Attiékédrome · Bobo-Dioulasso' : 'Attiéké restaurant · Bobo-Dioulasso'}</p>
        <h1 id="tiekson-title">Le Tiekson</h1>
        <p>{fr ? 'Au Tiekson, une assiette d’attiéké au poisson commence par deux choix. Quelle portion ? Quelle cuisson ? Le panier doit retenir les deux.' : 'At Le Tiekson, a plate of attiéké with fish starts with two choices. What size? How should the fish be cooked? The basket needs to remember both.'}</p>
        <figure className="tiekson-photo">
          <img src="/assets/images/projects/tiekson/attieke-illustration.webp" width="950" height="560" decoding="async"
            alt={fr ? 'Visuel d’illustration d’une assiette d’attiéké au poisson, tiré de la carte du Tiekson' : 'Illustration of attiéké with fish from the Le Tiekson menu'} />
          <figcaption>{fr ? 'Visuel d’illustration utilisé sur la carte' : 'Menu illustration'}</figcaption>
        </figure>
      </div>
      <div className="tiekson-composer">
        <h2>{fr ? 'Compose ton assiette' : 'Build your plate'}</h2>
        <fieldset className="tiekson-options" disabled={!ready}>
          <legend>Portion</legend>
          <div>
            {tieksonPortions.map(item => (
              <label key={item.id}>
                <input type="radio" name="tiekson-portion" checked={portion === item} onChange={() => setPortion(item)} />
                <span>{item.name[language]}<small>{xof(item.unitTotal)}</small></span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="tiekson-composer-row">
          <fieldset className="tiekson-options" disabled={!ready}>
            <legend>{fr ? 'Cuisson du poisson' : 'How to cook the fish'}</legend>
            <div>
              {tieksonCooking.map(item => (
                <label key={item.id}>
                  <input type="radio" name="tiekson-cooking" checked={cooking === item} onChange={() => setCooking(item)} />
                  <span>{item.name[language]}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="tiekson-quantity" role="group" aria-labelledby="tiekson-quantity-label">
            <span id="tiekson-quantity-label">{fr ? 'Assiettes' : 'Plates'}</span>
            <div>
              <button type="button" disabled={!ready || quantity <= 1} aria-label={fr ? 'Retirer une assiette' : 'Remove one plate'}
                onClick={() => setQuantity(count => count - 1)}><Minus size={16} aria-hidden="true" /></button>
              <span>{quantity}</span>
              <button type="button" disabled={!ready || quantity >= 20} aria-label={fr ? 'Ajouter une assiette' : 'Add one plate'}
                onClick={() => setQuantity(count => count + 1)}><Plus size={16} aria-hidden="true" /></button>
            </div>
          </div>
        </div>
        <div className="tiekson-ticket" aria-live="polite">
          <div className="tiekson-ticket-content" key={`${portion.id}-${cooking?.id ?? ''}-${quantity}`}>
            <div>
              <h3>{quantity} × {dish}</h3>
              <p>{portion.name[language]} · {cooking?.name[language] ?? (fr ? 'Cuisson à choisir' : 'Choose how to cook the fish')}</p>
            </div>
            <p className="tiekson-total"><span>{fr ? 'Sous-total' : 'Subtotal'}</span><strong>{xof(tieksonQuote(portion, quantity))}</strong></p>
          </div>
        </div>
        <p className="tiekson-evidence">{fr ? `Simulation du panier. Montants relevés le ${date}. Pour les prix du jour, consulte la carte.` : `Basket preview using prices recorded on ${date}. See the menu for current prices.`}</p>
        <div className="tiekson-links">
          <a className="case-opening-action" href={project.demoUrl} target="_blank" rel="noreferrer">{getText(project.demoLabel, language)}<ArrowUpRight size={17} aria-hidden="true" /></a>
          <a className="cross-link" href="#video">{fr ? 'Voir le parcours filmé' : 'Watch the walkthrough'}<ArrowDown size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
