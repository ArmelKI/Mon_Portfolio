import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Compass, MessageCircle, RotateCcw, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { answerGuide, guideReplyLanguage, guideTopics } from '../../data/portfolio-guide';

const starters = [
  { fr: 'Par quoi commencer en deux minutes ?', en: 'Where should I start in two minutes?' },
  { fr: 'Quel est son profil IA ?', en: 'What is his AI profile?' },
  { fr: 'Comparer les démos d’Ankata et TNS', en: 'Compare the Ankata and TNS demos' },
  { fr: 'Qu’est-ce qu’Armel a construit pour Mira ?', en: 'What did Armel build for Mira?' },
  { fr: 'Que s’est-il passé à Chiba ?', en: 'What happened in Chiba?' },
];

const storageKey = 'armel-portfolio-conversation-v1';
const maxTurns = 12;

function readConversation() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey) ?? '[]');
    return Array.isArray(saved) ? saved.filter(turn =>
      typeof turn?.question === 'string' && turn.question.length <= 240
      && ['fr', 'en'].includes(turn.language)
      && (turn.project === undefined || typeof turn.project === 'string')).slice(-maxTurns) : [];
  } catch {
    return [];
  }
}

function answerConversation(prompts) {
  let subject;
  return prompts.map(turn => {
    const replyLanguage = guideReplyLanguage(turn.question, turn.language);
    const answer = answerGuide(turn.question, replyLanguage, {
      currentProject: turn.project,
      previousSubject: turn.useHistory ? subject : undefined,
    });
    subject = answer.subject ?? subject;
    return { ...turn, answer, replyLanguage };
  });
}

export default function PortfolioGuide({ project, dialog }) {
  const { language, siteHref } = useLanguage();
  const fr = language === 'fr';
  const questionField = useRef(null);
  const resultTitle = useRef(null);
  const [mode, setMode] = useState('ask');
  const [question, setQuestion] = useState('');
  const [prompts, setPrompts] = useState(readConversation);
  const [expandedTurn, setExpandedTurn] = useState(null);
  const [suggestion, setSuggestion] = useState(null);
  const conversation = useMemo(() => answerConversation(prompts), [prompts]);
  const latest = conversation.at(-1);
  const answer = latest?.answer;
  const currentQuestion = fr ? 'Que puis-je essayer sur ce projet ?' : 'What can I try on this project?';

  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal();
  }, [dialog]);

  useEffect(() => {
    try {
      if (prompts.length) sessionStorage.setItem(storageKey, JSON.stringify(prompts));
      else sessionStorage.removeItem(storageKey);
    } catch { /* The conversation can still run in memory. */ }
  }, [prompts]);

  function ask(value, { useHistory = true, focusResult = false } = {}) {
    const text = value.trim().slice(0, 240);
    if (!text) return;
    setPrompts(previous => [...previous, { question: text, project, language, useHistory }].slice(-maxTurns));
    setExpandedTurn(null);
    setQuestion('');
    if (focusResult) requestAnimationFrame(() => resultTitle.current?.focus());
  }

  function showQuestions() {
    setMode('ask');
    requestAnimationFrame(() => questionField.current?.focus());
  }

  function reset() {
    setPrompts([]);
    setExpandedTurn(null);
    setQuestion('');
    showQuestions();
  }

  function resultLinks(result) {
    if (!result.links.length) return null;
    return <ul className="guide-answer-links">
      {result.links.map(item => <li key={item.href}>
        <a href={siteHref(item.href)} onClick={() => dialog.current.close()}>{item.label[language]}<ArrowUpRight size={16} aria-hidden="true" /></a>
      </li>)}
    </ul>;
  }

  function resultDetails(result) {
    return <>
      {resultLinks(result)}
      {result.sections && <ul className="guide-comparison" role="list">
        {result.sections.map(section => <li key={section.title}>
          <h4>{section.title}</h4>
          <p>{section.text}</p>
          {resultLinks(section)}
        </li>)}
      </ul>}
    </>;
  }

  return <dialog className="portfolio-guide" data-comparison={mode === 'ask' && Boolean(answer?.sections)} ref={dialog} aria-labelledby="portfolio-guide-title">
    <header className="guide-head">
      <div><p>Assistant · Armel KI</p><h2 id="portfolio-guide-title">{fr ? 'Guide du portfolio' : 'Portfolio guide'}</h2></div>
      <div className="guide-head-controls">
        {conversation.length > 0 && <button type="button" className="guide-close" aria-label={fr ? 'Nouvelle conversation' : 'New conversation'} onClick={reset}><RotateCcw size={17} aria-hidden="true" /></button>}
        <form method="dialog"><button type="submit" className="guide-close" autoFocus aria-label={fr ? 'Fermer le guide' : 'Close the guide'}><X size={21} aria-hidden="true" /></button></form>
      </div>
    </header>
    <div className="guide-modes" role="group" aria-label={fr ? 'Choisir comment utiliser le guide' : 'Choose how to use the guide'}>
      <button type="button" aria-pressed={mode === 'ask'} onClick={showQuestions}><MessageCircle size={17} aria-hidden="true" />{fr ? 'Poser une question' : 'Ask a question'}</button>
      <button type="button" aria-pressed={mode === 'explore'} onClick={() => setMode('explore')}><Compass size={17} aria-hidden="true" />{fr ? 'À explorer' : 'Explore'}</button>
    </div>
    {mode === 'explore' ? <div className="guide-sheet">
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
    </div> : <>
      <div className="guide-sheet">
        {answer ? <>
          {conversation.length > 1 && <ol className="guide-history" aria-label={fr ? 'Questions précédentes' : 'Previous questions'}>
            {conversation.slice(0, -1).map((turn, index) => {
              const open = expandedTurn === index;
              return <li key={index}>
                <button type="button" lang={turn.language} aria-expanded={open} onClick={() => setExpandedTurn(open ? null : index)}>
                  <MessageCircle size={14} aria-hidden="true" />{turn.question}
                </button>
                {open && <div className="guide-history-reply" lang={turn.replyLanguage}>
                  <strong>{turn.answer.title}</strong>
                  {turn.answer.text && <p>{turn.answer.text}</p>}
                  {resultDetails(turn.answer)}
                </div>}
              </li>;
            })}
          </ol>}
          <section className="guide-answer" aria-labelledby="guide-answer-title">
            <p className="guide-last-question">{latest.question}</p>
            <div className="guide-answer-body" lang={latest.replyLanguage}>
              <div role="status">
                <h3 id="guide-answer-title" ref={resultTitle} tabIndex={-1}>{answer.title}</h3>
                {answer.text && <p>{answer.text}</p>}
                {answer.sections && <span className="sr-only">{answer.sections.map(section => section.title).join(' · ')}</span>}
              </div>
              {resultDetails(answer)}
            </div>
          </section>
          {answer.followUps?.length > 0 && <div className="guide-starters" role="group" aria-label={fr ? 'Approfondir cette réponse' : 'Explore this answer'}>
            {answer.followUps.map(prompt => <button key={prompt.en} type="button" onClick={() => ask(prompt[language], { focusResult: true })}>{prompt[language]}</button>)}
          </div>}
        </> : <>
          <p className="guide-greeting">{fr ? 'Bonjour ! Je peux te présenter le parcours d’Armel, comparer ses projets ou t’emmener directement vers une démo ou une preuve.' : 'Hi! I can introduce Armel’s journey, compare his projects, or take you straight to a demo or other evidence.'}</p>
          <div className="guide-starters" role="group" aria-label={fr ? 'Exemples de questions' : 'Example questions'}>
            {project && <button type="button" onClick={() => ask(currentQuestion, { useHistory: false, focusResult: true })}>{currentQuestion}</button>}
            {starters.map(prompt => <button key={prompt.en} type="button" onClick={() => ask(prompt[language], { focusResult: true })}>{prompt[language]}</button>)}
          </div>
        </>}
      </div>
      <form className="guide-question" onSubmit={event => { event.preventDefault(); ask(question, { focusResult: true }); }}>
        <label htmlFor="portfolio-guide-question">{fr ? 'Écris ta question' : 'Write your question'}</label>
        <div className="guide-input-row">
          <input ref={questionField} id="portfolio-guide-question" type="text" maxLength={240} value={question} onChange={event => setQuestion(event.target.value)} placeholder="Ankata, Chiba, SQL…" required />
          <button type="submit" aria-label={fr ? 'Envoyer la question' : 'Send question'}><ArrowRight size={20} aria-hidden="true" /></button>
        </div>
        <p>{fr ? 'La conversation reste dans cet onglet.' : 'The conversation stays in this tab.'}</p>
      </form>
    </>}
  </dialog>;
}
