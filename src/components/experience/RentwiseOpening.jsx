import { useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { getText } from '../../data/projects';
import report from '../../data/rentwise-report.json';
import { useClientReady } from '../../useBrowserState';
import './rentwise-opening.css';

const periods = report.map(({ revenue, expenses, cashIn, cashOut, ...period }) => ({
  ...period, revenue, expenses, cashIn, cashOut, result: revenue - expenses, cash: cashIn - cashOut,
}));
const ceiling = Math.ceil(Math.max(...periods.flatMap(({ result, cash }) => [result, cash])) / 2000) * 2000;

function PeriodChart({ fullMonth, shortMonth, selected, setSelected, ready, format, labels }) {
  return <div className="rentwise-plot">
    <div className="rentwise-axis" aria-hidden="true">{[ceiling, ceiling / 2, 0].map(value => <span key={value}>{format(value)}</span>)}</div>
    <div className="rentwise-months" role="group" aria-label={labels.months}>
      {periods.map((period, index) => <button key={period.month} type="button" className="rentwise-month" disabled={!ready}
        aria-label={fullMonth(period.month)} aria-pressed={selected === index} aria-controls="rentwise-reading" onClick={() => setSelected(index)}>
        <span className="rentwise-bars" aria-hidden="true">
          <span className="rentwise-bar rentwise-bar--result" style={{ height: `${period.result / ceiling * 100}%` }} />
          <span className="rentwise-bar rentwise-bar--cash" style={{ height: `${period.cash / ceiling * 100}%` }} />
        </span>
        <span className="rentwise-month-text">{shortMonth(period.month)}</span>
      </button>)}
    </div>
  </div>;
}

export default function RentwiseOpening({ project, language }) {
  const fr = language === 'fr';
  const ready = useClientReady();
  const [selected, setSelected] = useState(periods.length - 1);
  const period = periods[selected];
  const locale = fr ? 'fr-FR' : 'en-GB';
  const euro = new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  const fullName = new Intl.DateTimeFormat(locale, { month: 'long', timeZone: 'UTC' });
  const shortName = new Intl.DateTimeFormat(locale, { month: 'short', timeZone: 'UTC' });
  const monthDate = month => Date.UTC(2000, month - 1, 1);
  const example = periods.at(-1);
  const exampleResult = euro.format(example.result);
  const exampleCash = euro.format(example.cash);
  const labels = fr
    ? { result: 'Résultat', cash: 'Flux net de trésorerie', months: 'Choisir un mois' }
    : { result: 'Profit', cash: 'Net cash flow', months: 'Choose a month' };

  return <section className="case-opening rentwise-opening" aria-labelledby="rentwise-title">
    <header className="rentwise-heading">
      <div>
        <p className="case-opening-label">{fr ? 'Rentwise Africa · Gestion locative' : 'Rentwise Africa · Property management'}</p>
        <h1 id="rentwise-title">{fr ? 'Deux lectures d’un même mois' : 'Two ways to read the same month'}</h1>
      </div>
      <div>
        <p>{fr
          ? `En mars, le résultat est de ${exampleResult} et le flux net de ${exampleCash}. Choisis un mois pour voir comment les deux montants se calculent.`
          : `In March, profit is ${exampleResult} and net cash flow is ${exampleCash}. Choose a month to see how the two figures are calculated.`}</p>
        <a className="rentwise-link" href="#lecture-mensuelle">{fr ? 'Comparer les chiffres' : 'Compare the figures'} <ArrowDown size={16} aria-hidden="true" /></a>
      </div>
    </header>
    <div className="rentwise-spread" id="lecture-mensuelle">
      <section className="rentwise-chart" aria-labelledby="rentwise-chart-title">
        <h2 id="rentwise-chart-title">{fr ? 'D’octobre à mars' : 'October to March'}</h2>
        <ul className="rentwise-legend">
          <li><span className="rentwise-bar--result" aria-hidden="true" />{labels.result}</li>
          <li><span className="rentwise-bar--cash" aria-hidden="true" />{labels.cash}</li>
        </ul>
        <PeriodChart fullMonth={month => fullName.format(monthDate(month))} shortMonth={month => shortName.format(monthDate(month))}
          selected={selected} setSelected={setSelected} ready={ready} format={euro.format} labels={labels} />
        <p className="rentwise-source">{fr ? 'Données fictives des rapports Rentwise.' : 'Fictional figures from the Rentwise reports.'}</p>
      </section>
      <div className="rentwise-receipt">
        <div id="rentwise-reading" aria-live="polite" aria-atomic="true">
          <h2>{fullName.format(monthDate(period.month))}</h2>
          <dl className="rentwise-formulas">
            <div><dt>{labels.result}</dt><dd><strong>{euro.format(period.result)}</strong><span>{fr ? 'Revenus moins dépenses' : 'Revenue minus expenses'}</span><span>{euro.format(period.revenue)} − {euro.format(period.expenses)}</span></dd></div>
            <div><dt>{labels.cash}</dt><dd><strong>{euro.format(period.cash)}</strong><span>{fr ? 'Entrées moins sorties' : 'Cash in minus cash out'}</span><span>{euro.format(period.cashIn)} − {euro.format(period.cashOut)}</span></dd></div>
          </dl>
          <p className="rentwise-gap"><span>{fr ? 'Écart entre les deux' : 'Gap between the two'}</span><strong>{euro.format(Math.abs(period.result - period.cash))}</strong></p>
        </div>
        <a className="rentwise-link" href={project.demoUrl} target="_blank" rel="noreferrer">{getText(project.demoLabel, language)} <ArrowUpRight size={17} aria-hidden="true" /></a>
      </div>
    </div>
  </section>;
}
