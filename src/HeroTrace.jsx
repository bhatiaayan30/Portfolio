import { useEffect, useState } from 'react';
import { ArrowUpRight, BrainCircuit, Cloud, Code2, ShieldCheck } from 'lucide-react';
import { TRACE_SPANS } from './data.js';
import { track } from './analytics.js';

// Hero visual: a distributed-trace waterfall of how I work (plan → build → test → ship).
// Every span is a real area of my work; selecting one shows the proof and links to it.
const ICONS = { api: Code2, ai: BrainCircuit, cloud: Cloud, qa: ShieldCheck };
const AXIS = ['PLAN', 'BUILD', 'TEST', 'SHIP'];
const STEP_MS = 4200;

export default function HeroTrace() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);
  const span = TRACE_SPANS[active];

  // Respect reduced-motion: start on a fixed span and never auto-advance.
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) setAuto(false);
  }, []);

  // Walk through the spans until the visitor takes over (click, hover or keyboard focus).
  useEffect(() => {
    if (!auto || paused) return undefined;
    const timer = setTimeout(() => setActive((i) => (i + 1) % TRACE_SPANS.length), STEP_MS);
    return () => clearTimeout(timer);
  }, [active, auto, paused]);

  function select(index) {
    setActive(index);
    setAuto(false);
    track('hero_trace_select', { span: TRACE_SPANS[index].id });
  }

  return (
    <div
      className="hero-trace"
      role="group"
      aria-label="How I work: an interactive trace of backend, AI, cloud and testing"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="trace-bar">
        <span className="trace-dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="trace-title">GET /ayan-bhatia</span>
        <span className="trace-status">200 OK</span>
      </div>

      <div className="trace-meta">
        <span className="trace-mark" aria-hidden="true">AB</span>
        <span>trace: portfolio-2026</span>
        <span>{TRACE_SPANS.length} spans</span>
      </div>

      <div className="trace-axis" aria-hidden="true">
        {AXIS.map((label) => <span key={label}>{label}</span>)}
      </div>

      <ul className="trace-rows">
        {TRACE_SPANS.map((item, index) => {
          const Icon = ICONS[item.id];
          return (
            <li key={item.id}>
              <button
                type="button"
                className={'trace-row' + (index === active ? ' active' : '')}
                aria-pressed={index === active}
                onClick={() => select(index)}
              >
                <span className="trace-label">
                  <Icon size={15} aria-hidden="true" />
                  <span><strong>{item.label}</strong><small>{item.sub}</small></span>
                </span>
                <span className="trace-track" aria-hidden="true">
                  <i style={{ left: `${item.from}%`, width: `${item.to - item.from}%`, animationDelay: `${index * 140}ms` }} />
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="trace-detail" key={span.id}>
        <p className="trace-kicker">SPAN {String(active + 1).padStart(2, '0')}/{String(TRACE_SPANS.length).padStart(2, '0')} · {span.label.toUpperCase()}</p>
        <p className="trace-proof">{span.proof}</p>
        <a
          className="trace-link"
          href={span.href}
          onClick={() => { track('hero_trace_click', { span: span.id }); track('nav_click', { target: span.id, source: 'hero_trace' }); }}
        >
          {span.cta} <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        {auto && !paused && <span className="trace-progress" key={active} style={{ animationDuration: `${STEP_MS}ms` }} aria-hidden="true" />}
      </div>
    </div>
  );
}
