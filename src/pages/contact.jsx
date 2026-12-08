import { ArrowUpRight, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { useLanguage } from '../context/LanguageContext';
import Contact from '../components/sections/Contact';
import PageIntro from '../components/experience/PageIntro';

export default function ContactPage() {
  const { language, t } = useLanguage();
  const fr = language === 'fr';
  return <main className="crossing-content" id="contenu">
    <PageIntro label="Contact" title={fr ? 'Restons en contact.' : 'Let’s stay in touch.'} description={t.contact.body}>
      <a href={'mailto:' + profile.email} className="cross-button cross-button--primary"><Mail size={17} aria-hidden="true" />{t.contact.email}<ArrowUpRight size={16} aria-hidden="true" /></a>
    </PageIntro>
    <Contact />
  </main>;
}
