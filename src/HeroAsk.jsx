import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, CornerDownLeft } from 'lucide-react';
import { MAX_QUESTION, SUGGESTIONS, linksFor, localAnswer } from './knowledge.mjs';
import { track } from './analytics.js';

// Hero: "Ask Ayan". Visitors ask a question and get a short answer plus links to the proof.
// Answers come from /api/ask (an AI grounded only in knowledge.mjs). If that endpoint is missing,
// slow or rate-limited (for example in `npm run dev`), the same facts are matched locally instead.
export default function HeroAsk() {
  const [value, setValue] = useState('');
  const [status, setStatus] = useState('idle');
  const [asked, setAsked] = useState('');
  const [result, setResult] = useState(null);
  const abortRef = useRef(null);

  useEffect(() => () => abortRef.current?.abort(), []);

  async function ask(raw, source) {
    const question = raw.replace(/\s+/g, ' ').trim().slice(0, MAX_QUESTION);
    if (question.length < 2 || (status === 'loading' && question === asked)) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setAsked(question);
    setStatus('loading');
    track('ask_submit', { source });

    let next;
    try {
      const response = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ q: question }),
        signal: controller.signal,
      });
      if (!response.ok) throw new Error('ask failed');
      const data = await response.json();
      next = { answer: data.answer, links: linksFor(data.sources), mode: 'ai' };
    } catch (error) {
      if (error?.name === 'AbortError') return;
      next = { ...localAnswer(question), mode: 'site' };
    }
    setResult(next);
    setStatus('done');
    track('ask_answer', { mode: next.mode });
  }

  function onSubmit(event) {
    event.preventDefault();
    ask(value, 'typed');
  }

  function onChip(question) {
    setValue(question);
    ask(question, 'suggestion');
  }

  return (
    <div className="hero-ask" role="group" aria-label="Ask Ayan a question about his work">
      <div className="ask-bar">
        <span className="ask-dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="ask-title">ask-ayan</span>
        <span className="ask-badge">GROUNDED IN THIS SITE</span>
      </div>

      <div className="ask-body">
        <p className="ask-intro">Ask what a recruiter would ask. I answer only from what is on this site, and link to the proof.</p>

        <div className="ask-chips">
          {SUGGESTIONS.map((question) => (
            <button
              key={question}
              type="button"
              className={'ask-chip' + (asked === question ? ' active' : '')}
              aria-pressed={asked === question}
              onClick={() => onChip(question)}
            >
              {question}
            </button>
          ))}
        </div>

        <form className="ask-form" onSubmit={onSubmit}>
          <label className="sr-only" htmlFor="ask-input">Your question about Ayan</label>
          <input
            id="ask-input"
            className="ask-input"
            type="text"
            inputMode="text"
            autoComplete="off"
            maxLength={MAX_QUESTION}
            placeholder="e.g. What has he shipped with AI?"
            value={value}
            onChange={(event) => setValue(event.target.value)}
          />
          <button className="ask-send" type="submit" aria-label="Ask">
            Ask <CornerDownLeft size={14} aria-hidden="true" />
          </button>
        </form>

        <div className="ask-answer-slot" role="status" aria-live="polite">
          {status === 'loading' && (
            <div className="ask-answer"><p className="ask-q">{asked}</p><p className="ask-thinking">Looking through the portfolio…</p></div>
          )}
          {status === 'done' && result && (
            <div className="ask-answer" key={asked + result.mode}>
              <p className="ask-q">{asked}</p>
              <p className="ask-text">{result.answer}</p>
              {result.links.length > 0 && (
                <div className="ask-links">
                  {result.links.map((link) => (
                    <a key={link.href} className="ask-link" href={link.href} onClick={() => track('ask_link_click', { target: link.href })}>
                      {link.label} <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
              <p className="ask-note">{result.mode === 'ai' ? 'AI answer, based only on this portfolio. Check the linked proof.' : 'Matched from this portfolio’s content.'}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
