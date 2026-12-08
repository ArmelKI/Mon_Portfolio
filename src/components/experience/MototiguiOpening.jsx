import { useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, Bike, ScanLine } from 'lucide-react';
import { getText } from '../../data/projects';
import './mototigui-opening.css';

const word = (fr, en) => ({ fr, en });
const total = 480000;
const views = [
  {
    name: word('Réservation', 'Reservation'), role: 'seller', paid: 0, stock: 'reserved',
    detail: word('Le vendeur réserve la moto. La caisse retrouve le dossier avec la totalité du prix à encaisser.',
      'The seller reserves the motorcycle. The cashier finds the same record with the full price due.'),
  },
  {
    name: word('Acompte', 'Deposit'), role: 'cashier', paid: 120000, stock: 'reserved',
    detail: word('La caisse enregistre 120 000 FCFA. L’encaissement apparaît dans l’historique et le véhicule reste réservé.',
      'The cashier records CFA 120,000. The transaction appears in the history and the motorcycle stays reserved.'),
  },
  {
    name: word('Solde', 'Balance paid'), role: 'cashier', paid: total, stock: 'reserved',
    detail: word('Le second encaissement ramène le reste à zéro. Le véhicule reste réservé à cette étape du scénario.',
      'The second transaction clears the balance. The motorcycle stays reserved at this point in the recorded run.'),
  },
  {
    name: word('Livraison', 'Delivery'), role: 'seller', paid: total, stock: 'sold',
    detail: word('Après l’étape Documents, le vendeur passe à la livraison. Le stock indique « Vendu ». La remise des clés fait partie d’une liste séparée.',
      'The seller moves from Documents to Delivery. Stock now shows “Sold.” Handing over the keys is tracked in a separate checklist.'),
  },
];

export default function MototiguiOpening({ project, language }) {
  const fr = language === 'fr';
  const [selected, setSelected] = useState(0);
  const view = views[selected];
  const photo = [project.media, ...project.gallery][selected];
  const amount = new Intl.NumberFormat(fr ? 'fr-FR' : 'en-GB');
  const currency = value => `${amount.format(value)} FCFA`;
  const role = view.role === 'seller' ? (fr ? 'Vendeur' : 'Seller') : (fr ? 'Caissier' : 'Cashier');
  const stock = view.stock === 'reserved' ? (fr ? 'Réservé' : 'Reserved') : (fr ? 'Vendu' : 'Sold');

  return <section className="case-opening moto-opening" id="dossier-vente" aria-labelledby="mototigui-title">
    <header className="moto-heading">
      <div>
        <p className="case-opening-label">{fr ? 'Projet d’équipe · Flutter et Spring Boot' : 'Team project · Flutter and Spring Boot'}</p>
        <h1 id="mototigui-title">Moto<span>Tigui</span></h1>
      </div>
      <p>{fr ? 'Awa réserve une moto. Du premier acompte à la livraison, le vendeur et le caissier consultent le même dossier.' : 'Awa reserves a motorcycle. From the first deposit to delivery, the seller and cashier work from the same record.'}</p>
    </header>
    <div className="moto-layout">
      <div className="moto-record">
        <div className="moto-record-title">
          <Bike size={30} aria-hidden="true" />
          <div><h2>{fr ? 'Moto Démo 125' : 'Demo Motorcycle 125'}</h2><p>{fr ? 'Dossier de vente fictif' : 'Fictional sales record'}</p></div>
          <ScanLine size={23} aria-hidden="true" />
        </div>
        <ol className="moto-steps" aria-label={fr ? 'Étapes du rejeu' : 'Replay steps'}>
          {views.map((item, index) => <li key={item.name.en}>
            <button type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>
              <span aria-hidden="true">0{index + 1}</span> {item.name[language]}
            </button>
          </li>)}
        </ol>
        <div className="moto-update" role="status" aria-atomic="true">
          <div className="moto-stock">
            <span>{role}</span>
            <span data-stock={view.stock}>Stock · {stock}</span>
          </div>
          <dl className="moto-balance">
            <div><dt>Total</dt><dd>{currency(total)}</dd></div>
            <div><dt>{fr ? 'Encaissé' : 'Collected'}</dt><dd>{currency(view.paid)}</dd></div>
            <div><dt>{fr ? 'Reste à payer' : 'Balance due'}</dt><dd>{currency(total - view.paid)}</dd></div>
          </dl>
          <div className="moto-meter" aria-hidden="true"><span style={{ width: `${view.paid / total * 100}%` }} /></div>
          <p>{view.detail[language]}</p>
        </div>
        <div className="moto-controls">
          <button type="button" disabled={selected === 0} onClick={() => setSelected(selected - 1)} aria-label={fr ? 'Étape précédente' : 'Previous step'}><ArrowLeft size={17} aria-hidden="true" /></button>
          <button type="button" disabled={selected === views.length - 1} onClick={() => setSelected(selected + 1)}>
            {fr ? 'Étape suivante' : 'Next step'} <ArrowRight size={17} aria-hidden="true" />
          </button>
        </div>
      </div>
      <figure className="moto-evidence">
        <a href={photo.src} key={photo.src}><img src={photo.src} alt={getText(photo.alt, language)} width={photo.width} height={photo.height} decoding="async" /></a>
        <figcaption>{getText(photo.caption, language)}</figcaption>
      </figure>
    </div>
    <footer className="moto-footer">
      <p>{fr ? 'Rejeu des états observés dans la recette locale. Écrans Flutter en français. Aucune transaction réelle.' : 'Replay of states observed in local staging. Flutter screens are in French. All transactions are fictional.'}</p>
      <a href="#video" className="cross-link">{fr ? 'Voir l’encaissement à l’écran' : 'Watch the payment in the app'} <ArrowDown size={16} aria-hidden="true" /></a>
    </footer>
  </section>;
}
