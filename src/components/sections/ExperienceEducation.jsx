import { ArrowDownRight, ChevronDown } from 'lucide-react';
import { journey } from '../../data/portfolio';
import { getText } from '../../data/projects';
import { useLanguage } from '../../context/LanguageContext';

const milestones = [
  { date: '2019–2026', place: 'Burkina Faso', title: { fr: 'Auprès des familles', en: 'Working with families' }, entry: journey.experience[6] },
  { date: '2023', place: 'Chiba, Japon', title: { fr: 'Olympiade de mathématiques', en: 'Mathematics Olympiad' }, entry: journey.distinctions[1] },
  { date: '2024–2026', place: 'Bobo-Dioulasso', title: { fr: 'Club de génie logiciel', en: 'Software engineering club' }, entry: journey.experience[5] },
  { date: '2025–2028', place: 'Nancy · Schiltigheim', title: { fr: 'École d’ingénieurs et alternance', en: 'Engineering school and apprenticeship' }, entry: journey.education[0], detail: journey.experience[0] },
];

export default function ExperienceEducation() {
  const { language, t } = useLanguage();
  const fr = language === 'fr';
  return (
    <section id="parcours" className="journey-section" aria-labelledby="journey-title">
      <div className="section-shell journey-inner">
        <header className="section-heading">
          <div><p className="eyebrow">{fr ? 'Parcours' : 'Journey'}</p><h2 id="journey-title">{fr ? 'De Bobo à Nancy.' : 'From Bobo to Nancy.'}</h2></div>
          <p>{fr ? 'Du terrain aux mathématiques, puis à l’ingénierie logicielle et à l’IA.' : 'From community work to mathematics, then software engineering and AI.'}</p>
        </header>
        <ol className="journey-milestones">
          {milestones.map(({ date, place, title, entry, detail }) => (
            <li key={date + place}>
              <span className="milestone-meta">{date} · {place === 'Chiba, Japon' && !fr ? 'Chiba, Japan' : place}</span>
              <h3>{title[language]}</h3>
              <p>{getText(entry.description, language)}</p>
              {detail && <p>{getText(detail.description, language)}</p>}
            </li>
          ))}
        </ol>
        <div className="journey-records">
          {Object.entries(journey).map(([group, entries]) => (
            <details key={group}>
              <summary>{t.journey[group]}<ChevronDown aria-hidden="true" /></summary>
              <ul>
                {entries.map((item) => <li key={getText(item.title, language) + getText(item.date, language)}>
                  <span>{getText(item.date, language)}</span><div><h3>{getText(item.title, language)}</h3><p className="journey-place">{getText(item.place, language)}</p><p>{getText(item.description, language)}</p>
                    {item.details && <ul>{getText(item.details, language).map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
                  </div>
                </li>)}
              </ul>
            </details>
          ))}
        </div>
        <a className="text-link" href="#certifications">{fr ? 'Voir les certifications' : 'See credentials'} <ArrowDownRight aria-hidden="true" /></a>
      </div>
    </section>
  );
}
