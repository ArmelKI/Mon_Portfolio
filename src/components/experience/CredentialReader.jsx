import { useEffect, useRef } from 'react';
import { ArrowUpRight, FileText, ShieldCheck, X } from 'lucide-react';
import { formatCredentialDate } from '../../data/credential-date';
import { credentialPractice } from '../../data/credential-shelves';
import { useLanguage } from '../../context/LanguageContext';

export default function CredentialReader({ item, language, onClose }) {
  const dialog = useRef(null);
  const { siteHref } = useLanguage();
  const fr = language === 'fr';
  const applied = item && credentialPractice[item.id];

  useEffect(() => {
    if (item && !dialog.current.open) dialog.current.showModal();
    else if (!item && dialog.current.open) dialog.current.close();
  }, [item]);

  return <dialog className="credential-reader" ref={dialog} aria-labelledby="credential-reader-title" onClose={onClose}>
    {item && <>
      <header>
        <div>
          <p>{item.provider} · {formatCredentialDate(item.date, language)}</p>
          <h2 id="credential-reader-title">{item.title}</h2>
        </div>
        <form method="dialog">
          <button type="submit" autoFocus aria-label={fr ? 'Fermer l’attestation' : 'Close the credential'}><X size={21} aria-hidden="true" /></button>
        </form>
      </header>
      <div className="credential-reader-body">
        <figure>
          <img src={`/assets/images/credentials/${item.id}.webp`} alt={fr ? `Aperçu de l’attestation ${item.title}` : `Preview of the ${item.title} credential`} decoding="async" />
          <figcaption>{fr ? 'Première page de l’attestation' : 'First page of the credential'}</figcaption>
        </figure>
        <div className="credential-reader-info">
          {item.skills.length > 0 && <div>
            <h3>{fr ? 'Compétences abordées' : 'Skills covered'}</h3>
            <ul>{item.skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
          </div>}
          <div className="credential-reader-links">
            <a href={item.pdf} target="_blank" rel="noreferrer"><FileText size={17} aria-hidden="true" />{fr ? 'Ouvrir le PDF' : 'Open the PDF'}</a>
            {item.verifyUrl && <a href={item.verifyUrl} target="_blank" rel="noreferrer"><ShieldCheck size={17} aria-hidden="true" />{fr ? 'Vérifier auprès de l’organisme' : 'Verify with the provider'}</a>}
          </div>
          {applied && <aside className="credential-application" aria-label={fr ? 'Projet associé' : 'Related project'}>
            <h3>{fr ? 'En pratique' : 'In practice'}</h3>
            <p>{applied.detail[language]}</p>
            <a className="cross-link" href={siteHref(applied.href)}>{applied.name}<ArrowUpRight size={16} aria-hidden="true" /></a>
          </aside>}
        </div>
      </div>
    </>}
  </dialog>;
}
