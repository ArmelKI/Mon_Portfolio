import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../../data/profile';
import { useLanguage } from '../../context/LanguageContext';

export function ContactActions({ standalone = false }) {
  const { language, t } = useLanguage();
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(t.contact.subject)}`;
  const newTab = language === 'fr' ? 'Nouvel onglet' : 'New tab';
  return (
    <div className="contact-actions">
      <a className={standalone ? 'cross-button cross-button--primary' : 'button button--light'} href={mailto}><Mail aria-hidden="true" />{t.contact.email}<ArrowUpRight aria-hidden="true" /></a>
      <a href={profile.socials.linkedin} target="_blank" rel="noreferrer"><Linkedin aria-hidden="true" />LinkedIn<span>{newTab}</span></a>
      <a href={profile.socials.github} target="_blank" rel="noreferrer"><Github aria-hidden="true" />GitHub<span>{newTab}</span></a>
    </div>
  );
}

export default function Contact() {
  const { t } = useLanguage();
  return (
    <section id="contact" className="contact-section section-shell">
      <div><p className="eyebrow">{t.contact.eyebrow}</p><h2>{t.contact.title}</h2><p>{t.contact.body}</p></div>
      <ContactActions />
    </section>
  );
}
