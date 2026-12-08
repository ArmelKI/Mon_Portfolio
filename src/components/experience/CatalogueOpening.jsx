import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Film } from 'lucide-react';
import { useClientReady } from '../../useBrowserState';
import catalogue from '../../data/netflix-catalogue.json';
import './catalogue-opening.css';

const formats = {
  all: { fr: 'Tous les titres', en: 'All titles' },
  movies: { fr: 'Films', en: 'Movies' },
  shows: { fr: 'Séries', en: 'TV shows' },
};
const rules = {
  full: { fr: 'Une mention par pays', en: 'One mention per country' },
  shared: { fr: 'Un point à partager', en: 'One credit to split' },
};
const frenchCountries = {
  'United States': 'États-Unis', India: 'Inde', 'United Kingdom': 'Royaume-Uni', Japan: 'Japon', Spain: 'Espagne',
  'South Korea': 'Corée du Sud', Germany: 'Allemagne', Egypt: 'Égypte', Taiwan: 'Taïwan', 'Czech Republic': 'Tchéquie', Belgium: 'Belgique',
};

function countryName(name, fr) {
  return fr ? frenchCountries[name] ?? name : name;
}

export default function CatalogueOpening({ language }) {
  const fr = language === 'fr';
  const formatNumber = new Intl.NumberFormat(fr ? 'fr-FR' : 'en', { maximumFractionDigits: 1 }).format;
  const ready = useClientReady();
  const [format, setFormat] = useState('all');
  const [rule, setRule] = useState('full');
  const scope = catalogue[format];
  const example = scope.example;
  const unit = rule === 'full' ? 1 : 1 / example.countries.length;
  const scale = scope.full[0][1];
  const total = rule === 'full' ? scope.mentions : scope.creditedTitles;
  const totalLabel = rule === 'full' ? 'mentions' : (fr ? 'points répartis' : 'credits shared');
  const cutoff = new Intl.DateTimeFormat(fr ? 'fr-FR' : 'en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(catalogue.through));

  return <section className="case-opening catalogue-opening" aria-labelledby="catalogue-title">
    <header className="catalogue-title">
      <div>
        <p className="case-opening-label"><Film size={18} aria-hidden="true" />{fr ? 'Analyse du catalogue Netflix · 2021' : 'Netflix catalogue analysis · 2021'}</p>
        <h1 id="catalogue-title">{fr ? <>Un film,<br />deux pays.</> : <>One film,<br />two countries.</>}</h1>
      </div>
      <p>{fr ? 'Quand deux pays figurent sur une fiche, chacun reçoit-il une mention ou la moitié d’un point ? Change la règle et regarde le classement bouger.' : 'When a listing names two countries, does each get a mention or half a credit? Change the rule and see how the rankings move.'}</p>
    </header>
    <section className="catalogue-analysis" id="comptage-pays" aria-labelledby="catalogue-analysis-title">
      <div className="catalogue-controls">
        <h2 id="catalogue-analysis-title">{fr ? 'Compter les pays' : 'Count the countries'}</h2>
        <div className="catalogue-buttons" role="group" aria-label={fr ? 'Choisir le format' : 'Choose the format'}>
          {Object.entries(formats).map(([id, label]) => <button key={id} type="button" disabled={!ready} aria-pressed={id === format} onClick={() => setFormat(id)}>{label[language]}</button>)}
        </div>
        <div className="catalogue-buttons catalogue-rules" role="group" aria-label={fr ? 'Choisir la règle de comptage' : 'Choose the counting rule'}>
          {Object.entries(rules).map(([id, label]) => <button key={id} type="button" disabled={!ready} aria-pressed={id === rule} onClick={() => setRule(id)}>{label[language]}</button>)}
        </div>
      </div>
      <div className="catalogue-board">
        <div>
          <p className="catalogue-data-status" role="status">{formatNumber(total)} {totalLabel} · {formatNumber(scope.unknown)} {fr ? 'titres sans pays renseigné' : 'titles with no country listed'}</p>
          <ol className="catalogue-ranks" role="list" aria-label={fr ? 'Classement des pays' : 'Country rankings'}>
            {scope[rule].map(([country, value]) => <li key={country} style={{ '--rank-width': `${100 * value / scale}%` }}>
              <span>{countryName(country, fr)}</span>
              <span className="catalogue-bar" aria-hidden="true"><i /></span>
              <strong>{formatNumber(value)}</strong>
            </li>)}
          </ol>
        </div>
        <aside className="catalogue-ticket">
          <p>{fr ? 'Un titre du CSV' : 'One title from the CSV'}</p>
          <h3>{example.title}</h3>
          <ul>{example.countries.map(country => <li key={country}>{countryName(country, fr)} <strong>+{formatNumber(unit)}</strong></li>)}</ul>
          <p>{formatNumber(scope.multiCountry)} {fr ? 'titres de cette sélection mentionnent plusieurs pays.' : 'titles in this selection list more than one country.'}</p>
        </aside>
      </div>
      <div className="catalogue-source">
        <p>{fr ? `Source historique · ${formatNumber(scope.titles)} titres · Dernier ajout enregistré le ${cutoff}` : `Historical snapshot · ${formatNumber(scope.titles)} titles · Last recorded addition ${cutoff}`}</p>
        <a href="https://www.kaggle.com/datasets/shivamb/netflix-shows">
          {fr ? 'Données de Shivam Bansal' : 'Data by Shivam Bansal'} <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </section>
    <a className="cross-link catalogue-method-link" href="#narrative-title">{fr ? 'Lire la méthode et ouvrir le notebook' : 'Read the method and open the notebook'} <ArrowDown size={16} aria-hidden="true" /></a>
  </section>;
}
