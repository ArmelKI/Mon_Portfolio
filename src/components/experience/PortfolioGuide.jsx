import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Compass, MessageCircle, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { answerGuide, guideTopics } from '../../data/portfolio-guide';

const starters = [
  { fr: 'Comparer les démos d’Ankata et TNS', en: 'Compare the Ankata and TNS demos' },
  { fr: 'Quel était son rôle dans SQL67 ?', en: 'What was his role in SQL67?' },
  { fr: 'Que s’est-il passé à Chiba ?', en: 'What happened in Chiba?' },
  { fr: 'Où est son attestation Python Data Analytics ?', en: 'Where is his Python Data Analytics credential?' },
];

export default function PortfolioGuide({ project, dialog }) {
  const { language, siteHref } = useLanguage();
  const fr = language === 'fr';
  const questionField = useRef(null);
  const resultTitle = useRef(null);
  const [mode, setMode] = useState('explore');
  const [question, setQuestion] = useState('');
  const [exchange, setExchange] = useState(null);
  const [suggestion, setSuggestion] = useState(null);
  const answer = exchange && answerGuide(exchange.question, language, exchange.context);
  const currentQuestion = fr ? 'Que puis-je essayer sur ce projet ?' : 'What can I try on this project?';

  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal();
  }, [dialog]);

  function ask(value, { useHistory = true, focusResult = false } = {}) {
    if (!value.trim()) return;
    setExchange({ question: value.trim(), context: { currentProject: project, previousSubject: useHistory ? answer?.subject : undefined } });
    setQuestion('');
    if (focusResult) requestAnimationFrame(() => resultTitle.current?.focus());
  }

  function showQuestions() {
    setMode('ask');
    requestAnimationFrame(() => questionField.current?.focus());
  }

  function closeForLink() {
    dialog.current.close();
  }

  function resultLinks(result) {
    if (!result.links.length) return null;
    return <ul className="guide-answer-links">
      {result.links.map(item => <li key={item.href}>
        <a href={siteHref(item.href)} onClick={closeForLink}>{item.label[language]}<ArrowUpRight size={16} aria-hidden="true" /></a>
      </li>)}
    </ul>;
  }

  return <dialog className="portfolio-guide" data-comparison={mode === 'ask' && Boolean(answer?.sections)} ref={dialog} aria-labelledby="portfolio-guide-title">
      <header className="guide-head">
        <div><p>Armel KI</p><h2 id="portfolio-guide-title">{fr ? 'Guide du portfolio' : 'Portfolio guide'}</h2></div>
        <form method="dialog"><button type="submit" className="guide-close" autoFocus aria-label={fr ? 'Fermer le guide' : 'Close the guide'}><X size={21} aria-hidden="true" /></button></form>
      </header>
      <div className="guide-modes" role="group" aria-label={fr ? 'Choisir comment utiliser le guide' : 'Choose how to use the guide'}>
        <button type="button" aria-pressed={mode === 'explore'} onClick={() => setMode('explore')}><Compass size={17} aria-hidden="true" />{fr ? 'À explorer' : 'Explore'}</button>
        <button type="button" aria-pressed={mode === 'ask'} onClick={showQuestions}><MessageCircle size={17} aria-hidden="true" />{fr ? 'Poser une question' : 'Ask a question'}</button>
      </div>
      <div className="guide-sheet">
        {mode === 'explore' ? <>
          <ul className="guide-topic-list">
            {guideTopics.map(topic => {
              const open = suggestion === topic.id;
              const section = `guide-topic-${topic.id}`;
              return <li key={topic.id}>
                <button type="button" aria-expanded={open} aria-controls={open ? section : undefined} onClick={() => setSuggestion(open ? null : topic.id)}>
                  <span><strong>{topic.title[language]}</strong><small>{topic.detail[language]}</small></span><ArrowRight size={17} aria-hidden="true" />
                </button>
                {open && <div id={section} className="guide-topic-links">{resultLinks(answerGuide('', language, { topic: topic.id }))}</div>}
              </li>;
            })}
          </ul>
        </> : <>
          <form className="guide-question" onSubmit={event => { event.preventDefault(); ask(question, { focusResult: true }); }}>
            <label htmlFor="portfolio-guide-question">{fr ? 'À propos de quoi ?' : 'What would you like to know?'}</label>
            <div className="guide-input-row">
              <input ref={questionField} id="portfolio-guide-question" type="text" maxLength={240} value={question} onChange={event => setQuestion(event.target.value)} placeholder="Ankata, Chiba, SQL…" required />
              <button type="submit" aria-label={fr ? 'Envoyer la question' : 'Send question'}><ArrowRight size={20} aria-hidden="true" /></button>
            </div>
          </form>
          {answer ? <>
            <section className="guide-answer" aria-labelledby="guide-answer-title">
              <p className="guide-last-question">{exchange.question}</p>
              <div role="status">
                <h3 id="guide-answer-title" ref={resultTitle} tabIndex={-1}>{answer.title}</h3>
                {answer.text && <p>{answer.text}</p>}
                {answer.sections && <span className="sr-only">{answer.sections.map(section => section.title).join(' · ')}</span>}
              </div>
              {resultLinks(answer)}
              {answer.sections && <ul className="guide-comparison" role="list">
                {answer.sections.map(section => <li key={section.title}>
                  <h4>{section.title}</h4>
                  <p>{section.text}</p>
                  {resultLinks(section)}
                </li>)}
              </ul>}
            </section>
            {answer.followUps?.length > 0 && <div className="guide-starters" role="group" aria-label={fr ? 'Approfondir cette réponse' : 'Explore this answer'}>
              {answer.followUps.map(prompt => <button key={prompt.en} type="button" onClick={() => ask(prompt[language], { focusResult: true })}>{prompt[language]}</button>)}
            </div>}
          </> : <div className="guide-starters" role="group" aria-label={fr ? 'Exemples de questions' : 'Example questions'}>
            {project && <button type="button" onClick={() => ask(currentQuestion, { useHistory: false, focusResult: true })}>{currentQuestion}</button>}
            {starters.map(prompt => <button key={prompt.en} type="button" onClick={() => ask(prompt[language], { focusResult: true })}>{prompt[language]}</button>)}
          </div>}
        </>}
      </div>
    </dialog>;
}
