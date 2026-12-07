import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, BookOpen } from 'lucide-react';
import SelectedCredentials from '../sections/SelectedCredentials';
import { certifications } from '../../data/certifications';
import { useLanguage } from '../../context/LanguageContext';

const shelves = [
  { id: 'data-ai', label: { fr: 'Data & IA', en: 'Data & AI' }, position: 63.5, related: '/laboratoire/' },
  { id: 'dev', label: { fr: 'Développement', en: 'Development' }, position: 73, related: '/projets/?filtre=engineering#dossiers' },
  { id: 'cyber-cloud', label: { fr: 'Cyber & cloud', en: 'Cyber & cloud' }, position: 84.4, related: '/projets/axiane-cabinets/' },
  { id: 'management', label: { fr: 'Gestion', en: 'Management' }, position: 94.2, related: '/projets/tns-prospector/' },
];

export default function LibraryRoom() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const [shelf, setShelf] = useState('all');
  const chosen = shelves.find(item => item.id === shelf);
  return <main id="contenu" className="crossing-content library-page">
    <section className="library-room" aria-labelledby="library-title">
      <picture aria-hidden="true">
        <source media="(max-width: 700px)" srcSet="/assets/images/universe/scenes/bibliotheque-mobile.webp" />
        <img src="/assets/images/universe/scenes/bibliotheque.webp" alt="" decoding="async" fetchPriority="high" />
      </picture>
      <header className="campus-intro">
        <p className="scene-kicker">{fr ? 'Formation continue' : 'Continuing education'}</p>
        <h1>{fr ? 'Ma' : 'My'} <em>{fr ? 'bibliothèque' : 'library'}</em></h1>
        <p>{fr ? `${certifications.length} certifications à parcourir par domaine, avec les attestations et les liens de vérification.` : `Browse ${certifications.length} credentials by subject, with certificates and verification links.`}</p>
        <a className="scene-button scene-button--warm" href="#certifications">{fr ? 'Voir le catalogue' : 'Browse the catalogue'} <ArrowDownRight size={16} aria-hidden="true" /></a>
      </header>
      <nav className="library-room-shelves" aria-label={fr ? 'Rayons de la bibliothèque' : 'Library shelves'}>
        {shelves.map(item => <a key={item.id} href="#certifications" onClick={() => setShelf(item.id)}
          className="scenic-pin" style={{ '--site-x': item.position + '%' }}>
          <BookOpen size={15} aria-hidden="true" />{item.label[language]}
        </a>)}
      </nav>
    </section>
    <SelectedCredentials showAll shelf={shelf} onShelfChange={setShelf} />
    {chosen && <div className="terrain-shell library-related"><a className="cross-link" href={chosen.related}>
      {fr ? 'Voir les applications de ce domaine' : 'See this subject in practice'} <ArrowUpRight size={15} aria-hidden="true" />
    </a></div>}
  </main>;
}
