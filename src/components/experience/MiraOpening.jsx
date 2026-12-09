import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, Clock, MessageCircle } from 'lucide-react';
import { getText } from '../../data/projects';
import { localizeHref } from '../../data/language-routes';
import { useClientReady } from '../../useBrowserState';
import './mira-opening.css';

const steps = [
  {
    id: 'attente', icon: Clock, title: { fr: 'En attente', en: 'Pending' },
    screen: { fr: 'Modération', en: 'Moderation' },
    detail: { fr: 'L’avis d’Awa arrive dans la liste de modération. Il est encore absent de la vitrine.', en: 'Awa’s review appears in the moderation queue. It is still absent from the storefront.' },
  },
  {
    id: 'publie', icon: Check, title: { fr: 'Publié', en: 'Published' },
    screen: { fr: 'Vitrine', en: 'Storefront' },
    detail: { fr: 'Une fois approuvé, le même avis s’affiche côté vitrine.', en: 'Once approved, the same review appears on the storefront.' },
  },
  {
    id: 'reponse', icon: MessageCircle, title: { fr: 'Avec réponse', en: 'With a reply' },
    screen: { fr: 'Vitrine', en: 'Storefront' },
    detail: { fr: 'La réponse de Mira apparaît sous l’avis. Retirer la réponse laisse l’avis visible.', en: 'Mira’s reply appears below the review. Removing the reply leaves the review visible.' },
  },
];

export default function MiraOpening({ project, language }) {
  const fr = language === 'fr';
  const ready = useClientReady();
  const [selected, setSelected] = useState(0);
  const step = steps[selected];
  const image = project.gallery.find(item => item.reviewStep === step.id);

  return <section className="case-opening mira-opening" id="moderation" aria-labelledby="mira-title">
    <header className="mira-intro">
      <p className="case-opening-label">{fr ? 'Vitrine de pâtisserie' : 'Bakery storefront'}</p>
      <h1 id="mira-title">Les Délices <em>de Mira</em></h1>
      <p>{getText(project.description, language)}</p>
    </header>
    <div className="mira-review-book">
      <fieldset className="mira-states" disabled={!ready}>
        <legend>{fr ? 'Statut de l’avis' : 'Review status'}</legend>
        {steps.map(({ id, icon: Icon, title }, index) => <label key={id}>
          <input type="radio" name="mira-review-state" checked={selected === index} onChange={() => setSelected(index)} />
          <span><Icon size={16} aria-hidden="true" />{title[language]}</span>
        </label>)}
      </fieldset>
      <figure className="mira-proof">
        <figcaption aria-live="polite" aria-atomic="true">
          <strong>{step.screen[language]}</strong>
          <p>{step.detail[language]}</p>
        </figcaption>
        <img key={step.id} src={image.src} alt={getText(image.alt, language)} width={image.width} height={image.height} decoding="async" />
      </figure>
    </div>
    <div className="mira-links">
      <a className="case-opening-action" href={localizeHref(project.demoUrl, language)}>
        {getText(project.demoLabel, language)} <ArrowUpRight size={17} aria-hidden="true" />
      </a>
      <a className="cross-link" href="#video">{fr ? 'Voir le parcours filmé' : 'Watch the walkthrough'} <ArrowDown size={16} aria-hidden="true" /></a>
      <a className="cross-link" href="#captures">{fr ? 'Voir le catalogue et le panier' : 'See the catalogue and basket'} <ArrowDown size={16} aria-hidden="true" /></a>
    </div>
  </section>;
}
