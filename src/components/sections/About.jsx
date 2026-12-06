import { useLanguage } from '../../context/LanguageContext';

export default function About() {
  const { t } = useLanguage();
  return (
    <section id="a-propos" className="about-section section-shell">
      <div className="about-copy"><p className="eyebrow">{t.about.eyebrow}</p><h2>{t.about.title}</h2><p>{t.about.body}</p></div>
    </section>
  );
}
