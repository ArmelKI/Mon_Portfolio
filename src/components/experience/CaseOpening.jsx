import { useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, BusFront, CalendarDays, Check, CirclePlay, ClipboardList, RotateCcw } from 'lucide-react';
import { getText } from '../../data/projects';
import { useClientReady } from '../../useBrowserState';
import AcademyOpening from './AcademyOpening';
import ReportingOpening from './ReportingOpening';
import ImexOpening from './ImexOpening';
import RentwiseOpening from './RentwiseOpening';
import TondtengaOpening from './TondtengaOpening';
import WaliparkOpening from './WaliparkOpening';
import PyCompressorOpening from './PyCompressorOpening';
import TierisOpening from './TierisOpening';
import TieksonOpening from './TieksonOpening';
import SqlCompilerProof from './SqlCompilerProof';
import CatalogueOpening from './CatalogueOpening';
import AxinafaTrial from './AxinafaTrial';
import { DirectoryOpening, GameOpening, OpportunityOpening } from './ProjectProofOpening';
import './case-opening.css';

const tripSteps = [
  { fr: 'Départs', en: 'Departures' },
  { fr: 'Place', en: 'Seat' },
  { fr: 'Récapitulatif', en: 'Summary' },
];

function TripOpening({ project, language }) {
  const fr = language === 'fr';
  const [step, setStep] = useState(0);
  const image = [project.media, ...project.gallery][step];
  return <section className="case-opening trip-opening" aria-labelledby="trip-title">
    <div className="trip-copy">
      <p className="case-opening-label"><BusFront size={17} aria-hidden="true" />{fr ? 'Application Flutter' : 'Flutter app'}</p>
      <h1 id="trip-title">Ankata</h1>
      <p className="trip-line">Ouagadougou <ArrowRight size={20} aria-hidden="true" /> Bobo-Dioulasso</p>
      <p>{fr ? 'Comparer les départs, voir les places disponibles et retrouver son choix avant de payer. C’est le trajet que j’ai voulu rendre plus simple avec Ankata.' : 'Compare departures, see which seats are available and review your selection before paying. That is the journey I set out to simplify with Ankata.'}</p>
      <a className="case-opening-action" href={project.demoUrl} target="_blank" rel="noreferrer">{getText(project.demoLabel, language)}<ArrowUpRight size={18} aria-hidden="true" /></a>
      <p className="case-opening-note">{fr ? 'La démo utilise des trajets, tarifs et places fictifs. L’essai se termine au récapitulatif.' : 'The demo uses fictional routes, fares and seats. It ends on the trip summary.'}</p>
    </div>
    <div className="trip-evidence">
      <div className="trip-steps" role="group" aria-label={fr ? 'Étapes du trajet dans Ankata' : 'Ankata trip steps'}>
        {tripSteps.map((label, index) => <button key={label.en} type="button" aria-pressed={step === index} onClick={() => setStep(index)}>{label[language]}</button>)}
      </div>
      <figure key={image.src} className="trip-image">
        <img src={image.src} alt={getText(image.alt, language)} width={image.width} height={image.height} decoding="async" />
        <figcaption>{getText(image.caption ?? image.alt, language)}</figcaption>
      </figure>
    </div>
  </section>;
}

const columns = [
  { fr: 'À venir', en: 'Upcoming' },
  { fr: 'En cours', en: 'In progress' },
  { fr: 'Terminé', en: 'Done' },
];

function KanbanOpening({ project, language }) {
  const fr = language === 'fr';
  const ready = useClientReady();
  const [selected, setSelected] = useState(0);
  const task = fr ? 'Valider le brief de l’atelier' : 'Approve the workshop brief';
  return <section className="case-opening kanban-opening" aria-labelledby="kanban-opening-title">
    <div className="kanban-copy">
      <p className="case-opening-label"><ClipboardList size={17} aria-hidden="true" />{fr ? 'Projet d’équipe · Télécom Nancy' : 'Team project · Télécom Nancy'}</p>
      <h1 id="kanban-opening-title">{fr ? 'Prospection TNS' : 'TNS Prospector'}</h1>
      <p>{fr ? 'Après un rendez-vous avec un client, l’équipe doit passer de la discussion au travail à faire. Le Kanban permet à chacun de voir les prochaines échéances et ce qui a déjà commencé.' : 'After meeting a client, the team needs to turn the conversation into action. The board helps everyone see upcoming milestones and what is already in progress.'}</p>
    </div>
    <div className="kanban-desk" id="jalon">
      <div className="kanban-desk-header">
        <div><p>{fr ? 'Essai rapide · Dossier fictif' : 'Quick trial · Fictional case'}</p><h2>{fr ? 'Portail des ateliers' : 'Workshop portal'}</h2></div>
        <button type="button" className="kanban-reset" disabled={!ready} onClick={() => setSelected(0)} aria-label={fr ? 'Réinitialiser le jalon' : 'Reset the milestone'}><RotateCcw size={19} aria-hidden="true" /></button>
      </div>
      <p>{fr ? 'Déplace le jalon en choisissant une colonne.' : 'Move the milestone by choosing a column.'}</p>
      <div className="kanban-columns" role="group" aria-label={fr ? 'Statut du jalon' : 'Milestone status'}>
        {columns.map((label, index) => <button key={label.en} type="button" disabled={!ready} aria-pressed={selected === index} aria-label={label[language]} onClick={() => setSelected(index)}>
          <span>{label[language]}</span>
          {selected === index && <span className="kanban-task"><CalendarDays size={16} aria-hidden="true" /><strong>{task}</strong></span>}
        </button>)}
      </div>
      <p className="kanban-status" role="status"><Check size={17} aria-hidden="true" />{task} · {columns[selected][language]}</p>
      <div className="kanban-links">
        <a className="case-opening-action" href={project.demoUrl} target="_blank" rel="noreferrer">{getText(project.demoLabel, language)}<ArrowUpRight size={18} aria-hidden="true" /></a>
        <a className="cross-link" href="#video"><CirclePlay size={16} aria-hidden="true" />{fr ? 'Voir le Kanban en vidéo' : 'Watch the Kanban walkthrough'}</a>
      </div>
    </div>
  </section>;
}

function SalesOpening({ language }) {
  const fr = language === 'fr';
  return <section className="case-opening sales-opening" aria-labelledby="sales-title">
    <div className="sales-heading">
      <p className="case-opening-label">{fr ? 'Carnet d’activité · Prototype de concours' : 'Sales journal · Competition prototype'}</p>
      <h1 id="sales-title">AxiNafa</h1>
      <p>{fr ? 'Une commerçante vient de vendre deux bouteilles de jus. Comment garder une trace de cette vente pour l’intégrer plus tard à son dossier de financement ?' : 'A shopkeeper just sold two bottles of juice. How can she keep a record of the sale to include in a future financing file?'}</p>
      <a className="sales-jump" href="#operation">{fr ? 'Analyser une opération' : 'Analyse an operation'}<ArrowDown size={17} aria-hidden="true" /></a>
    </div>
    <AxinafaTrial />
  </section>;
}

const careHandoffs = [
  { fr: 'Consultation', en: 'Consultation', note: { fr: 'Le praticien retrouve l’historique, rédige son compte rendu et transmet la demande d’examen.', en: 'The practitioner reviews the history, writes the consultation notes and sends the lab request.' } },
  { fr: 'Laboratoire', en: 'Lab', note: { fr: 'L’équipe du laboratoire retrouve la demande dans son espace de travail.', en: 'The lab team finds the request in its own workspace.' } },
  { fr: 'Pharmacie', en: 'Pharmacy', note: { fr: 'La pharmacie prépare l’ordonnance et enregistre le lot délivré.', en: 'The pharmacy prepares the prescription and records the batch dispensed.' } },
];

function CareOpening({ project, language }) {
  const fr = language === 'fr';
  const [selected, setSelected] = useState(0);
  const image = [project.media, ...project.gallery][selected];

  return <section className="case-opening care-opening" aria-labelledby="care-opening-title">
    <div className="care-heading">
      <div>
        <p className="case-opening-label">{getText(project.status, language)}</p>
        <h1 id="care-opening-title">AXIANE Care</h1>
      </div>
      <p>{fr ? 'Une consultation peut générer un examen et une ordonnance. Comment chaque équipe retrouve-t-elle ce qu’elle doit traiter ?' : 'A consultation can lead to a lab request and a prescription. How does each team find the information it needs?'}</p>
    </div>
    <div className="care-handoffs">
      <div className="care-controls" role="group" aria-label={fr ? 'Espaces professionnels' : 'Professional workspaces'}>
        {careHandoffs.map((item, index) => <button key={item.en} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>
          <strong>{item[language]}</strong><span>{item.note[language]}</span>
        </button>)}
      </div>
      <figure className="care-screen" aria-live="polite">
        <img key={image.src} src={image.src} width={image.width} height={image.height} alt={getText(image.alt, language)} decoding="async" />
        <figcaption><span className="care-mobile-note">{careHandoffs[selected].note[language]} </span><span>{fr ? 'Capture de recette · Données fictives.' : 'Staging screenshot · Fictional data.'}</span></figcaption>
      </figure>
    </div>
  </section>;
}

const openings = {
  'netflix-catalogue': CatalogueOpening,
  sql67: SqlCompilerProof,
  ankata: TripOpening,
  'tns-prospector': KanbanOpening,
  'axinafa-ai': SalesOpening,
  'axiane-cabinets': CareOpening,
  'axiane-academy': AcademyOpening,
  'school-reporting': ReportingOpening,
  'imex-horizon': ImexOpening,
  'rentwise-africa': RentwiseOpening,
  tondtenga: TondtengaOpening,
  walipark: WaliparkOpening,
  pycompressor: PyCompressorOpening,
  'tieris-fashion': TierisOpening,
  'le-tiekson': TieksonOpening,
  fasopport: OpportunityOpening,
  'faso-pratique': DirectoryOpening,
  civilisation: GameOpening,
};

export default function CaseOpening({ project, language }) {
  const Opening = openings[project.slug];
  return <Opening project={project} language={language} />;
}
