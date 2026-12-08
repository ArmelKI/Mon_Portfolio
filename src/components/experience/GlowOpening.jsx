import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Globe2 } from 'lucide-react';
import { useClientReady } from '../../useBrowserState';
import './glow-opening.css';

const productUrl = 'https://glow-soft.vercel.app/shop/radiance-face-oil';
const price = 7500;
const deliveryThreshold = 25000;
const deliveryFee = 1500;
const quantities = [1, 2, 3, 4];

const shopCopy = {
  fr: { title: 'Votre panier', subtotal: 'Sous-total', delivery: 'Livraison', free: 'Offerte',
    remaining: amount => `Encore ${amount} pour la livraison offerte.`, unlocked: 'Seuil de livraison offerte atteint.' },
  en: { title: 'Your Cart', subtotal: 'Subtotal', delivery: 'Delivery', free: 'Free',
    remaining: amount => `Add ${amount} for free delivery.`, unlocked: 'Free delivery threshold reached.' },
};

export default function GlowOpening({ language }) {
  const fr = language === 'fr';
  const ready = useClientReady();
  const [previewLanguage, setPreviewLanguage] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const preview = previewLanguage ?? language;
  const copy = shopCopy[preview];
  const money = new Intl.NumberFormat(preview === 'fr' ? 'fr-FR' : 'en-GB');
  const xof = amount => `${money.format(amount)} FCFA`;
  const subtotal = price * quantity;
  const remaining = Math.max(0, deliveryThreshold - subtotal);
  const fee = remaining ? deliveryFee : 0;

  return <section className="case-opening glow-opening" id="panier" aria-labelledby="glow-opening-title">
    <header className="glow-intro">
      <p className="case-opening-label">{fr ? 'Boutique bilingue' : 'Bilingual storefront'}</p>
      <h1 id="glow-opening-title">Glow Soft <em>Beauty</em></h1>
      <p>{fr ? 'Change la langue du panier, puis compare le total à trois et quatre flacons.' : 'Switch the basket language, then compare the total for three and four bottles.'}</p>
    </header>
    <div className="glow-counter">
      <figure className="glow-product">
        <img src="/assets/images/projects/glow/radiance-face-oil.webp" width="700" height="700" alt="" decoding="async" />
        <figcaption><strong>Radiance Face Oil</strong><span>30 ml</span></figcaption>
      </figure>
      <div className="glow-cart">
        <div className="glow-cart-header">
          <h2 lang={preview}>{copy.title}</h2>
          <fieldset className="glow-languages" disabled={!ready}>
            <legend className="sr-only">{fr ? 'Langue de l’aperçu du panier' : 'Cart preview language'}</legend>
            <Globe2 size={16} aria-hidden="true" />
            {['fr', 'en'].map(lang => <label key={lang}>
              <input type="radio" name="glow-language" checked={preview === lang} onChange={() => setPreviewLanguage(lang)} />
              <span>{lang.toUpperCase()}</span>
            </label>)}
          </fieldset>
        </div>
        <fieldset className="glow-quantity" disabled={!ready}>
          <legend>{fr ? 'Nombre de flacons' : 'Number of bottles'}</legend>
          <div>{quantities.map(value => <label key={value}>
            <input type="radio" name="glow-quantity" checked={quantity === value} onChange={() => setQuantity(value)} />
            <span>{value}</span>
          </label>)}</div>
        </fieldset>
        <div className="glow-values" lang={preview} aria-live="polite" aria-atomic="true" data-unlocked={remaining === 0}>
          <dl>
            <div><dt>{copy.subtotal}</dt><dd>{xof(subtotal)}</dd></div>
            <div><dt>{copy.delivery}</dt><dd>{fee ? xof(fee) : copy.free}</dd></div>
            <div className="glow-total"><dt>Total</dt><dd>{xof(subtotal + fee)}</dd></div>
          </dl>
          <div className="glow-meter" aria-hidden="true"><span style={{ width: `${Math.min(1, subtotal / deliveryThreshold) * 100}%` }} /></div>
          <p>{remaining ? copy.remaining(xof(remaining)) : copy.unlocked}</p>
        </div>
        <p className="glow-footnote">{fr ? 'Aperçu interactif sur les tarifs de la démo, relevés le 8 décembre 2026.' : 'Interactive preview using demo prices recorded on 8 December 2026.'}</p>
      </div>
    </div>
    <div className="glow-links">
      <a className="case-opening-action" href={productUrl} target="_blank" rel="noreferrer">
        {fr ? 'Ouvrir cette fiche dans la boutique' : 'Open this product in the shop'} <ArrowUpRight size={17} aria-hidden="true" />
      </a>
      <a className="cross-link" href="#video">{fr ? 'Voir le parcours filmé' : 'Watch the walkthrough'} <ArrowDown size={16} aria-hidden="true" /></a>
    </div>
  </section>;
}
