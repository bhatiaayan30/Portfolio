import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, CornerDownLeft } from 'lucide-react';
import { MAX_QUESTION, SUGGESTIONS, linksFor, localAnswer } from './knowledge.mjs';
import { track } from './analytics.js';

function answerLines(answer) {
  return String(answer || '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => line.replace(/^(?:[-*•]\s+|\d+[.)]\s+)/, '').trim())
    .filter(Boolean);
}

function renderAnswerLine(line) {
  const parts = [];
  const bold = /\*\*(.+?)\*\*/g;
  let lastIndex = 0;
  let match;
  let key = 0;

  while ((match = bold.exec(line))) {
    if (match.index > lastIndex) parts.push(line.slice(lastIndex, match.index));
    parts.push(<strong key={`bold-${key++}`}>{match[1]}</strong>);
    lastIndex = bold.lastIndex;
  }
  if (lastIndex < line.length) parts.push(line.slice(lastIndex));
  return parts.length ? parts : line;
}

function groqFailureNotice(code) {
  const messages = {
    not_configured: 'Groq is not configured here; showing verified profile facts.',
    credentials: 'Groq rejected its credentials; showing verified profile facts.',
    rate_limited: 'Groq rate-limited this request; showing verified profile facts.',
    model_unavailable: 'The configured Groq model rejected this request; showing verified profile facts.',
    connection: 'Could not reach Groq; showing verified profile facts.',
    incomplete_output: 'Groq returned an incomplete answer; showing verified profile facts.',
    bad_output: 'Groq returned an unusable answer; showing verified profile facts.',
    upstream: 'Groq could not complete this request; showing verified profile facts.',
  };
  return messages[code] || messages.upstream;
}

// Hero: "Ask Ayan". Answers come from Groq grounded in portfolio facts, with a local fact fallback if the API is unavailable.
export default function HeroAsk() {
  const [value, setValue] = useState('');
  const [status, setStatus] = useState('idle');
  const [asked, setAsked] = useState('');
  const [result, setResult] = useState(null);
  const abortRef = useRef(null);

  useEffect(() => () => abortRef.current?.abort(), []);

  async function ask(raw, source) {
    const question = raw.replace(/\s+/g, ' ').trim();
    if (question.length < 2 || (status === 'loading' && question === asked)) return;

    if (question.length > MAX_QUESTION) {
      setAsked(question);
      setResult({ answer: `Please keep your question to ${MAX_QUESTION} characters or fewer.`, links: [], mode: 'error', provider: 'portfolio' });
      setStatus('done');
      return;
    }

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
      const fallback = localAnswer(question);
      next = {
        answer: fallback.answer,
        links: fallback.links,
        mode: 'portfolio-fallback',
        provider: 'portfolio',
        notice: groqFailureNotice(error?.code || (error?.name === 'TypeError' ? 'connection' : 'upstream')),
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
      </div>

      <div className="ask-body">
        <p className="ask-intro">Ask about my projects, experience, skills, or education. I’ll keep it concise and link to relevant details.</p>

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

        <div className="ask-chips" role="group" aria-label="Quick questions">
          <span className="ask-prompts-label" aria-hidden="true">TRY</span>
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

        <div className="ask-answer-slot" role="status" aria-live="polite" aria-busy={status === 'loading'}>
          {status === 'loading' && (
            <div className="ask-answer"><p className="ask-q">{asked}</p><div className="ask-thinking" aria-label="Reply in progress"><span className="sr-only">Preparing a reply</span><i /><i /><i /></div></div>
          )}
          {status === 'done' && result && (
            <div className="ask-answer" key={asked + result.mode}>
              <p className="ask-q">{asked}</p>
              <ul className={'ask-text ask-answer-list' + (result.mode === 'error' ? ' ask-error' : '')}>
                {(answerLines(result.answer).length ? answerLines(result.answer) : [String(result.answer || '')]).map((line, index) => (
                  <li key={`answer-${index}`}>{renderAnswerLine(line)}</li>
                ))}
              </ul>
              <p className={'ask-provider-note' + (result.provider === 'groq' ? ' is-groq' : '')}>
                {result.provider === 'groq' ? 'Generated with Groq · grounded in verified profile facts' : result.notice}
              </p>
              {result.links.length > 0 && (
                <div className="ask-links">
                  {result.links.map((link) => (
                    <a
                      key={link.href}
                      className="ask-link"
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      onClick={() => track('ask_link_click', { target: link.href })}
                    >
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
