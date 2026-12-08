import { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Compass, MessageCircle, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { answerGuide, guideTopics } from '../../data/portfolio-guide';
import './portfolio-guide.css';

const starters = [
  { fr: 'Comment essayer Ankata ?', en: 'How can I try Ankata?' },
  { fr: 'Quel était son rôle dans SQL67 ?', en: 'What was his role in SQL67?' },
  { fr: 'Que s’est-il passé à Chiba ?', en: 'What happened in Chiba?' },
  { fr: 'Où est son attestation Python Data Analytics ?', en: 'Where is his Python Data Analytics credential?' },
];

export default function PortfolioGuide({ project }) {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const dialog = useRef(null);
  const questionField = useRef(null);
  const [mode, setMode] = useState('explore');
  const [question, setQuestion] = useState('');
  const [exchange, setExchange] = useState(null);
  const [suggestion, setSuggestion] = useState(null);
  const answer = exchange && answerGuide(exchange.question, language, exchange.context);
  const currentQuestion = fr ? 'Que puis-je essayer sur ce projet ?' : 'What can I try on this project?';

  function ask(value, useHistory = true) {
    if (!value.trim()) return;
    setExchange({ question: value.trim(), context: { currentProject: project, previousProject: useHistory ? answer?.project : undefined } });
    setQuestion('');
  }

  function showQuestions() {
    setMode('ask');
    requestAnimationFrame(() => questionField.current?.focus());
  }

  function closeForLink() {
    dialog.current.close();
  }

  function resultLinks(result) {
    return <ul className="guide-answer-links">
      {result.links.map(item => <li key={item.href}>
        <a href={item.href} onClick={closeForLink}>{item.label[language]}<ArrowUpRight size={16} aria-hidden="true" /></a>
      </li>)}
    </ul>;
  }

  return <>
    <button className="guide-launch" type="button" aria-haspopup="dialog" aria-label={fr ? 'Ouvrir le guide du portfolio' : 'Open the portfolio guide'} onClick={() => dialog.current.showModal()}>
      <Compass size={21} aria-hidden="true" /><span>Guide</span>
    </button>
    <dialog className="portfolio-guide" ref={dialog} aria-labelledby="portfolio-guide-title">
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
            {guideTopics.map(topic => <li key={topic.id}><button type="button" aria-pressed={suggestion === topic.id} onClick={() => setSuggestion(topic.id)}>
              <span><strong>{topic.title[language]}</strong><small>{topic.detail[language]}</small></span><ArrowRight size={17} aria-hidden="true" />
            </button></li>)}
          </ul>
          {suggestion && <div className="guide-answer" aria-live="polite">{resultLinks(answerGuide('', language, { topic: suggestion }))}</div>}
        </> : <>
          <form className="guide-question" onSubmit={event => { event.preventDefault(); ask(question); }}>
            <label htmlFor="portfolio-guide-question">{fr ? 'À propos de quoi ?' : 'What would you like to know?'}</label>
            <div className="guide-input-row">
              <input ref={questionField} id="portfolio-guide-question" type="text" maxLength={240} value={question} onChange={event => setQuestion(event.target.value)} placeholder={fr ? 'Un projet, une étape, une attestation…' : 'A project, a milestone, a credential…'} required />
              <button type="submit" aria-label={fr ? 'Envoyer la question' : 'Send question'}><ArrowRight size={20} aria-hidden="true" /></button>
            </div>
          </form>
          {answer ? <>
            <div className="guide-answer" role="status">
              <p className="guide-last-question">{exchange.question}</p>
              <h3>{answer.title}</h3>
              <p>{answer.text}</p>
              {resultLinks(answer)}
            </div>
            {answer.project && <div className="guide-starters" role="group" aria-label={fr ? 'Approfondir ce projet' : 'Learn more about this project'}>
              {[(fr ? 'Son rôle' : 'Contribution'), 'Architecture', (fr ? 'Démo' : 'Demo')].map(prompt => <button key={prompt} type="button" onClick={() => ask(prompt)}>{prompt}</button>)}
            </div>}
          </> : <div className="guide-starters" role="group" aria-label={fr ? 'Exemples de questions' : 'Example questions'}>
            {project && <button type="button" onClick={() => ask(currentQuestion, false)}>{currentQuestion}</button>}
            {starters.map(prompt => <button key={prompt.en} type="button" onClick={() => ask(prompt[language])}>{prompt[language]}</button>)}
          </div>}
        </>}
      </div>
    </dialog>
  </>;
}
