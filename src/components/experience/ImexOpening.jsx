import { useState } from 'react';
import { ArrowDown, ArrowRight, FileText, ShoppingCart } from 'lucide-react';
import { useClientReady } from '../../useBrowserState';
import sample from '../../data/imex-cart-example.json';
import './imex-opening.css';

const products = {
  direct: { fr: 'Écouteurs Bluetooth', en: 'Bluetooth earbuds' },
  quote: { fr: 'Smartphones Android', en: 'Android smartphones' },
};

function Quantity({ id, label, value, options, enabled, onChange }) {
  return <label className="imex-quantity" htmlFor={id}>
    <span>{label}</span>
    <select id={id} disabled={!enabled} value={value} onChange={event => onChange(Number(event.target.value))}>
      {options.map(number => <option key={number} value={number}>{number}</option>)}
    </select>
  </label>;
}

export default function ImexOpening({ language }) {
  const fr = language === 'fr';
  const ready = useClientReady();
  const [directQuantity, setDirectQuantity] = useState(sample.direct.quantities[0]);
  const [quoteQuantity, setQuoteQuantity] = useState(sample.quote.quantities[0]);
  const [prepared, setPrepared] = useState(false);
  const money = new Intl.NumberFormat(fr ? 'fr-FR' : 'en-GB');
  const directSubtotal = money.format(directQuantity * sample.direct.price);
  const quoteEstimate = money.format(quoteQuantity * sample.quote.price);
  const quoteAction = prepared
    ? (fr ? 'Masquer la demande' : 'Hide the request')
    : (fr ? 'Préparer un devis' : 'Prepare a quote request');

  function changeQuoteQuantity(quantity) {
    setQuoteQuantity(quantity);
    setPrepared(false);
  }

  return <section className="case-opening imex-opening" aria-labelledby="imex-title">
    <header className="imex-intro">
      <div>
        <p className="case-opening-label">IM-EX Horizon Business</p>
        <h1 id="imex-title">{fr ? 'Un panier, deux façons d’avancer' : 'One basket, two ways forward'}</h1>
      </div>
      <div>
        <p>{fr ? 'Tu peux acheter les écouteurs au prix affiché et demander un devis pour les téléphones. Le panier garde les deux sélections et prépare la suite pour chacune.' : 'You can buy the earbuds at the listed price and request a quote for the phones. The basket keeps both selections and prepares the next step for each.'}</p>
        <a className="imex-jump" href="#panier-mixte">{fr ? 'Essayer le panier' : 'Try the basket'} <ArrowDown size={16} aria-hidden="true" /></a>
      </div>
    </header>
    <div className="imex-basket" id="panier-mixte">
      <section className="imex-lane imex-lane--direct" aria-labelledby="imex-direct">
        <h2 id="imex-direct"><ShoppingCart size={18} aria-hidden="true" />{fr ? 'Achat direct' : 'Direct purchase'}</h2>
        <p className="imex-product">{products.direct[language]}</p>
        <p className="imex-rate">{money.format(sample.direct.price)} FCFA {fr ? 'l’unité, prix ferme' : 'each, fixed price'}</p>
        <Quantity id="imex-direct-quantity" label={fr ? 'Quantité d’écouteurs' : 'Earbud quantity'} value={directQuantity}
          options={sample.direct.quantities} enabled={ready} onChange={setDirectQuantity} />
        <p className="imex-amount" aria-live="polite" aria-atomic="true">
          <strong>{directSubtotal} FCFA</strong>
          <span>{fr ? 'Sous-total avant transport' : 'Subtotal before shipping'}</span>
        </p>
      </section>
      <section className="imex-lane imex-lane--quote" aria-labelledby="imex-quote">
        <h2 id="imex-quote"><FileText size={18} aria-hidden="true" />{fr ? 'Sur devis' : 'Quote request'}</h2>
        <p className="imex-product">{products.quote[language]}</p>
        <p className="imex-rate">{money.format(sample.quote.price)} FCFA {fr ? 'l’unité, prix indicatif' : 'each, estimated price'}</p>
        <Quantity id="imex-quote-quantity" label={fr ? 'Quantité de téléphones' : 'Phone quantity'} value={quoteQuantity}
          options={sample.quote.quantities} enabled={ready} onChange={changeQuoteQuantity} />
        <p className="imex-amount" aria-live="polite" aria-atomic="true">
          <strong>{quoteEstimate} FCFA</strong>
          <span>{fr ? 'Estimation à confirmer' : 'Estimate to be confirmed'}</span>
        </p>
        <button type="button" className="case-opening-action imex-prepare" disabled={!ready}
          aria-expanded={prepared} aria-controls="imex-request" onClick={() => setPrepared(value => !value)}>
          {quoteAction}<ArrowRight size={17} aria-hidden="true" />
        </button>
        <div id="imex-request" className="imex-request" aria-live="polite">
          {prepared && <div>
            <h3>{fr ? 'Informations reprises dans la demande' : 'Details copied into the request'}</h3>
            <dl>
              <div><dt>Type</dt><dd>{fr ? 'Produit du catalogue' : 'Catalogue product'}</dd></div>
              <div><dt>{fr ? 'Produit' : 'Product'}</dt><dd>{products.quote[language]}</dd></div>
              <div><dt>{fr ? 'Quantité' : 'Quantity'}</dt><dd>{quoteQuantity} {fr ? 'unités' : 'units'}</dd></div>
              <div><dt>{fr ? 'Variante dans le détail' : 'Variant in the details'}</dt><dd>{fr ? 'Entrée de gamme' : 'Entry-level'}</dd></div>
            </dl>
          </div>}
        </div>
      </section>
    </div>
    <p className="imex-opening-note">
      {fr
        ? 'Rejeu des quantités et des prix de recette. L’essai s’arrête à la préparation de la demande.'
        : 'Replay of staging quantities and prices. The trial ends at preparing the request.'}
    </p>
  </section>;
}
