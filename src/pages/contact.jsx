import { useLanguage } from '../context/LanguageContext';
import { ContactActions } from '../components/sections/Contact';
import PageIntro from '../components/experience/PageIntro';

export default function ContactPage() {
  const { language, t } = useLanguage();
  const fr = language === 'fr';
  return <main className="crossing-content" id="contenu">
    <PageIntro label="Contact" title={fr ? 'Restons en contact.' : 'Let’s stay in touch.'} description={t.contact.body}>
      <ContactActions standalone />
    </PageIntro>
  </main>;
}
