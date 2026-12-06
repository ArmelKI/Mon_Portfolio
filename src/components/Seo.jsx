import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

const metadata = {
  fr: { title: 'Armel KI — L’atelier des décisions', description: 'Explorez le portfolio d’Armel KI à travers trois expériences interactives, ses projets logiciels et son parcours en ingénierie et en IA.' },
  en: { title: 'Armel KI — The Decision Workshop', description: 'Explore three interactive experiments, software projects and Armel KI’s journey in engineering and AI.' },
};

export default function Seo() {
  const { language } = useLanguage();
  useEffect(() => {
    document.title = metadata[language].title;
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', metadata[language].title);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', metadata[language].title);
    document.querySelector('meta[name="description"]')?.setAttribute('content', metadata[language].description);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', metadata[language].description);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', metadata[language].description);
  }, [language]);
  return null;
}
