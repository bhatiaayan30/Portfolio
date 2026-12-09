import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, CornerDownLeft } from 'lucide-react';
import { MAX_QUESTION, SUGGESTIONS, linksFor } from './knowledge.mjs';
import { track } from './analytics.js';

// Hero: "Ask Ayan". Every answer is generated server-side by Groq from retrieved portfolio facts.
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
    setAsked(question);
    track('ask_submit', { source });

    const controller = new AbortController();
    abortRef.current = controller;
    setStatus('loading');

    let next;
    try {
      const response = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ q: question }),
        signal: controller.signal,
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const error = new Error('ask failed');
        error.code = data.error;
        throw error;
      }
      if (data.provider !== 'groq') throw new Error('unexpected answer provider');
      if (typeof data.answer !== 'string' || !data.answer.trim()) throw new Error('empty ask answer');
      const relatedLinks = linksFor(Array.isArray(data.sources) ? data.sources : []);
      next = {
        answer: data.answer.trim(),
        links: relatedLinks.length ? relatedLinks : linksFor(['contact']),
        mode: 'ai',
        provider: 'groq',
      };
    } catch (error) {
      if (error?.name === 'AbortError') return;
      next = {
        answer: error?.code === 'not_configured' && import.meta.env.DEV
          ? 'Groq is not configured locally. Add your GROQ_API_KEY to .env.local, then restart the dev server.'
          : 'Ask Ayan is temporarily unavailable. Please try again shortly.',
        links: linksFor(['contact']),
        mode: 'error',
      };
    }
    setResult(next);
    setStatus('done');
    track('ask_answer', { mode: next.mode, provider: next.provider || 'unavailable' });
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
        <p className="ask-intro">Ask about my work, skills, or education. Short questions get short answers, with links to the proof.</p>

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

        <div className="ask-answer-slot" role="status" aria-live="polite" aria-busy={status === 'loading'}>
          {status === 'loading' && (
            <div className="ask-answer"><p className="ask-q">{asked}</p><p className="ask-thinking">Generating a grounded answer with Groq…</p></div>
          )}
          {status === 'done' && result && (
            <div className="ask-answer" key={asked + result.mode}>
              <p className="ask-q">{asked}</p>
              {result.provider === 'groq' && <span className="ask-provider">GROQ · GENERATED ANSWER</span>}
              <p className={'ask-text' + (result.mode === 'error' ? ' ask-error' : '')}>{result.answer}</p>
              {result.links.length > 0 && (
                <div className="ask-links">
                  {result.links.map((link) => (
                    <a key={link.href} className="ask-link" href={link.href} onClick={() => track('ask_link_click', { target: link.href })}>
                      {link.label} <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
