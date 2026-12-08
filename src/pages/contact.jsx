import { useState } from 'react';
import { ArrowUpRight, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { profile } from '../data/profile';
import { useClientReady } from '../useBrowserState';
import './contact.css';

const topics = [
  { fr: 'Un projet', en: 'A project' },
  { fr: 'Recherche et IA', en: 'Research and AI' },
  { fr: 'Une autre question', en: 'Something else' },
];

export default function ContactPage() {
  const { language, t } = useLanguage();
  const fr = language === 'fr';
  const ready = useClientReady();
  const [topic, setTopic] = useState('');
  const [copyStatus, setCopyStatus] = useState('');
  const subject = topic ? `${t.contact.subject} — ${topic}` : t.contact.subject;
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}`;

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus(fr ? 'Adresse copiée.' : 'Email address copied.');
    } catch {
      setCopyStatus(fr ? 'Sélectionnez l’adresse pour la copier.' : 'Select the email address to copy it.');
    }
  }

  return <main className="crossing-content terrain-shell contact-page" id="contenu">
    <div className="contact-letter">
      <section className="contact-message" aria-labelledby="contact-title">
        <p className="display-kicker">Contact</p>
        <h1 id="contact-title">{fr ? <>On en <em>parle&nbsp;?</em></> : <>Let’s <em>talk.</em></>}</h1>
        <p className="contact-lede">{fr ? 'Une idée de projet, une question sur une démo ou un sujet de recherche à explorer ensemble ? Écrivez-moi.' : 'Have a project in mind, a question about a demo or a research topic we could explore together? Drop me a line.'}</p>
        <fieldset className="contact-topics" disabled={!ready}>
          <legend>{fr ? 'Quel sujet souhaitez-vous aborder ?' : 'What would you like to discuss?'}</legend>
          <div>
            {topics.map(item => <label key={item.en}>
              <input type="radio" name="contact-topic" checked={topic === item[language]} onChange={() => setTopic(item[language])} />
              <span>{item[language]}</span>
            </label>)}
          </div>
        </fieldset>
        <a className="contact-mail" href={mailto}><Mail size={18} aria-hidden="true" /><span>{fr ? 'M’écrire par e-mail' : 'Email me'}</span><ArrowUpRight size={17} aria-hidden="true" /></a>
      </section>
      <aside className="contact-address" aria-label={fr ? 'Coordonnées et profils' : 'Contact details and profiles'}>
        <figure>
          <img src="/assets/images/armel-portrait.webp" alt="" width="1200" height="1200" decoding="async" />
          <figcaption>{profile.shortName}</figcaption>
        </figure>
        <div className="contact-address-line">
          <a href={mailto}>{profile.email}</a>
          {ready && <button type="button" onClick={copyAddress} aria-label={fr ? 'Copier l’adresse e-mail' : 'Copy email address'}><Copy size={17} aria-hidden="true" /></button>}
        </div>
        <p className="contact-copy-status" role="status">{copyStatus}</p>
        <div className="contact-links">
          <a href={profile.socials.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} aria-hidden="true" />LinkedIn<ArrowUpRight size={16} aria-hidden="true" /></a>
          <a href={profile.socials.github} target="_blank" rel="noreferrer"><Github size={18} aria-hidden="true" />GitHub<ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </aside>
    </div>
  </main>;
}
