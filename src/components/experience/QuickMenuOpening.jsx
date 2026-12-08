import { useState } from 'react';
import { ArrowDown, ArrowUpRight, ReceiptText } from 'lucide-react';
import { getText } from '../../data/projects';
import { localizeHref } from '../../data/language-routes';
import './quick-menu-opening.css';

const views = [
  { fr: 'La caisse', en: 'Point of sale' },
  { fr: 'Le ticket', en: 'Receipt' },
  { fr: 'L’historique', en: 'Sales history' },
];

export default function QuickMenuOpening({ project, language }) {
  const [view, setView] = useState(0);
  const fr = language === 'fr';
  const frame = [project.media, ...project.gallery][view];
  return <section className="case-opening register-opening" aria-labelledby="register-title">
    <div className="register-copy">
      <ReceiptText size={23} aria-hidden="true" />
      <h1 id="register-title">Quick Menu Africa</h1>
      <p>{fr ? 'Un poulet braisé, un bissap et une vente à retrouver. Passez au comptoir, enregistrez le ticket et rouvrez-le dans l’historique.' : 'Grilled chicken, bissap, and a sale to locate later. Step up to the counter, save the receipt and reopen it in the history.'}</p>
      <div className="register-cta">
        <a className="register-try" href={localizeHref(project.demoUrl, language)}>{getText(project.demoLabel, language)}<ArrowUpRight size={17} aria-hidden="true" /></a>
        <a className="cross-link" href="#video">{fr ? 'Voir le parcours' : 'Watch the walkthrough'}<ArrowDown size={16} aria-hidden="true" /></a>
      </div>
      <p className="register-disclosure">{fr ? 'Articles, tarifs et paiements fictifs.' : 'Fictional items, prices and payments.'}</p>
    </div>
    <div className="register-evidence">
      <div className="register-switch" role="group" aria-label={fr ? 'Écrans de la caisse' : 'Point of sale screens'}>
        {views.map((label, index) => <button key={label.en} type="button" aria-pressed={view === index} onClick={() => setView(index)}>{label[language]}</button>)}
      </div>
      <figure key={frame.src}>
        <a href={frame.src}><img src={frame.src} alt={getText(frame.alt, language)} width={frame.width} height={frame.height} decoding="async" /></a>
        <figcaption>{getText(frame.alt, language)}</figcaption>
      </figure>
    </div>
  </section>;
}
