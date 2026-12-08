import { useRef, useState } from 'react';
import { Compass, RotateCw } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useClientReady } from '../../useBrowserState';
import './portfolio-guide.css';

export default function GuideLaunch({ project }) {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const ready = useClientReady();
  const dialog = useRef(null);
  const [Guide, setGuide] = useState(null);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const label = failed
    ? (fr ? 'Recharger la page pour ouvrir le guide' : 'Reload the page to open the guide')
    : (fr ? 'Ouvrir le guide du portfolio' : 'Open the portfolio guide');

  async function openGuide() {
    if (failed) {
      location.reload();
      return;
    }
    if (dialog.current) {
      dialog.current.showModal();
      return;
    }
    if (loading) return;
    setLoading(true);
    setFailed(false);
    try {
      const { default: Panel } = await import('./PortfolioGuide');
      setGuide(() => Panel);
    } catch (error) {
      console.error('The portfolio guide could not be loaded.', error);
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }

  return <>
    <button className="guide-launch" type="button" disabled={!ready} aria-haspopup={failed ? undefined : 'dialog'} aria-busy={!ready || loading}
      aria-label={label} title={failed ? label : undefined} onClick={openGuide}>
      {failed ? <RotateCw size={21} aria-hidden="true" /> : <Compass size={21} aria-hidden="true" />}<span>Guide</span>
    </button>
    {failed && <span className="sr-only" role="status">{fr ? 'Le guide n’a pas pu se charger.' : 'The guide could not load.'}</span>}
    {Guide && <Guide project={project} dialog={dialog} />}
  </>;
}
