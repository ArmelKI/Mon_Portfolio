import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, FileText, Minus, Plus, ShieldCheck, X } from 'lucide-react';
import { formatCredentialDate } from '../../data/credential-date';
import { credentialPages, credentialSkills } from '../../data/credential-catalogue';
import { credentialPractice } from '../../data/credential-shelves';
import { useLanguage } from '../../context/LanguageContext';

function DocumentPane({ item, language }) {
  const fr = language === 'fr';
  const [page, setPage] = useState(1);
  const [expanded, setExpanded] = useState(false);
  const view = useRef(null);
  const total = credentialPages(item.id);
  const source = page === 1 && !expanded
    ? `/assets/images/credentials/${item.id}.webp`
    : `/assets/images/credentials/reader/${item.id}-${page}.webp`;

  useEffect(() => {
    view.current?.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [page, expanded]);

  return <figure className="credential-paper">
    <div className="credential-paper-controls">
      {total > 1 && <div role="group" aria-label={fr ? 'Pages du document' : 'Document pages'}>
        <button type="button" aria-disabled={page === 1} aria-label={fr ? 'Page précédente' : 'Previous page'} onClick={() => setPage(current => Math.max(1, current - 1))}><ArrowLeft size={16} aria-hidden="true" /></button>
        <span aria-live="polite">Page {page} / {total}</span>
        <button type="button" aria-disabled={page === total} aria-label={fr ? 'Page suivante' : 'Next page'} onClick={() => setPage(current => Math.min(total, current + 1))}><ArrowRight size={16} aria-hidden="true" /></button>
      </div>}
      <button className="credential-magnify" type="button" aria-controls="credential-paper-view" aria-pressed={expanded}
        onClick={() => setExpanded(current => !current)}>
        {expanded ? <Minus size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}
        {expanded ? (fr ? 'Ajuster à la fenêtre' : 'Fit to window') : (fr ? 'Agrandir' : 'Zoom in')}
      </button>
    </div>
    <div id="credential-paper-view" className="credential-paper-view" ref={view} data-expanded={expanded}
      role={expanded ? 'region' : undefined} aria-label={expanded ? (fr ? 'Attestation agrandie' : 'Zoomed credential') : undefined}
      tabIndex={expanded ? 0 : undefined}>
      <img key={source} src={source} alt={fr ? `Page ${page} de l’attestation ${item.title}` : `Page ${page} of the ${item.title} credential`} decoding="async" />
    </div>
    <figcaption>{expanded
      ? (fr ? 'Fais défiler le document pour lire les détails.' : 'Scroll the document to read the details.')
      : (fr ? 'Aperçu du document original' : 'Preview of the original document')}</figcaption>
  </figure>;
}

export default function CredentialReader({ item, items, language, onSelect, onClose }) {
  const dialog = useRef(null);
  const body = useRef(null);
  const { siteHref } = useLanguage();
  const fr = language === 'fr';
  const applied = item && credentialPractice[item.id];
  const index = item ? items.findIndex(entry => entry.id === item.id) : -1;
  const previous = items[index - 1];
  const next = index >= 0 ? items[index + 1] : null;

  useEffect(() => {
    if (item && !dialog.current.open) dialog.current.showModal();
    else if (!item && dialog.current.open) dialog.current.close();
    body.current?.scrollTo({ top: 0, behavior: 'instant' });
  }, [item]);

  function handleKey(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey
      || event.target.closest('.credential-paper, a')) return;
    if (event.key === 'ArrowLeft' && previous) onSelect(previous);
    else if (event.key === 'ArrowRight' && next) onSelect(next);
    else return;
    event.preventDefault();
  }

  return <dialog className="credential-reader" ref={dialog} aria-labelledby="credential-reader-title" onClose={onClose} onKeyDown={handleKey}>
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
      {items.length > 1 && <div className="credential-reader-navigation" role="group" aria-label={fr ? 'Feuilleter les attestations' : 'Browse credentials'}>
        <button type="button" aria-disabled={!previous} aria-label={fr ? 'Document précédent' : 'Previous document'}
          onClick={() => { if (previous) onSelect(previous); }}><ArrowLeft size={17} aria-hidden="true" /></button>
        <p aria-live="polite" aria-atomic="true">
          {fr ? 'Attestation' : 'Credential'} {index + 1} / {items.length}<span className="sr-only"> · {item.title}</span>
        </p>
        <button type="button" aria-disabled={!next} aria-label={fr ? 'Document suivant' : 'Next document'}
          onClick={() => { if (next) onSelect(next); }}><ArrowRight size={17} aria-hidden="true" /></button>
      </div>}
      <div className="credential-reader-body" ref={body}>
        <DocumentPane key={item.id} item={item} language={language} />
        <div className="credential-reader-info">
          {item.skills.length > 0 && <div>
            <h3>{fr ? 'Compétences abordées' : 'Skills covered'}</h3>
            <ul>{credentialSkills(item, language).map(skill => <li key={skill}>{skill}</li>)}</ul>
          </div>}
          <div className="credential-reader-links">
            <a href={item.pdf} target="_blank" rel="noreferrer"><FileText size={17} aria-hidden="true" />{fr ? 'Ouvrir le PDF' : 'Open the PDF'}</a>
            {item.verifyUrl && <a href={item.verifyUrl} target="_blank" rel="noreferrer"><ShieldCheck size={17} aria-hidden="true" />{fr ? 'Vérifier auprès de l’organisme' : 'Verify with the provider'}</a>}
          </div>
          {applied && <aside className="credential-application" aria-label={fr ? 'Projet ou expérience associé' : 'Related project or experiment'}>
            <h3>{fr ? 'En pratique' : 'In practice'}</h3>
            <p>{applied.detail[language]}</p>
            <a className="cross-link" href={siteHref(applied.href)}>{applied.name}<ArrowUpRight size={16} aria-hidden="true" /></a>
          </aside>}
        </div>
      </div>
    </>}
  </dialog>;
}
