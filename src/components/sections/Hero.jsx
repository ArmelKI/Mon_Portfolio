import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function Hero() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  return (
    <section id="top" className="hero section-shell" aria-labelledby="main-title">
      <div className="hero-copy">
        <p className="eyebrow">{fr ? 'Armel KI · Logiciel & IA' : 'Armel KI · Software & AI'}</p>
        <h1 id="main-title">{fr ? <>L’atelier des <em>décisions.</em></> : <>The decision <em>workshop.</em></>}</h1>
        <p className="hero-lead">{fr ? 'Je construis des outils pour décider et agir sur le terrain.' : 'I build tools that help people make decisions and act on them.'}</p>
        <div className="hero-actions">
          <a className="button button--primary" href="#atelier">{fr ? 'Essayer l’atelier' : 'Try the workshop'} <ArrowDown aria-hidden="true" /></a>
          <a className="text-link" href="#projets">{fr ? 'Voir les projets' : 'See the projects'} <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </div>
      <aside className="hero-profile" aria-label={fr ? 'Mon activité actuelle' : 'My current work'}>
        <div className="portrait-print">
          <img src="/assets/images/armel-portrait.webp" alt="Armel Stéphane Novak KI" width="1200" height="1200" decoding="async" fetchPriority="high" />
        </div>
        <div className="portrait-note">
          <p>{fr ? 'Apprenti IA & Smart Ops' : 'AI & Smart Ops apprentice'}</p>
          <strong>Sopra Steria Next</strong>
          <a className="text-link" href="#parcours">{fr ? 'Mon parcours' : 'My journey'} <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </aside>
    </section>
  );
}
