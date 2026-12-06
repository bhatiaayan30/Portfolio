import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, X } from 'lucide-react';
import { GITHUB } from './data.js';

const FOCUSABLE = 'a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])';

export default function CaseStudy({ project, projects = [], onSelect, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const [activeStage, setActiveStage] = useState(0);

  const d = project.details;
  const pipeline = d.pipeline || [];
  const currentIndex = projects.findIndex((item) => item.n === project.n);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex >= 0 && currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  // Move focus into the dialog, trap Tab inside it, support Escape and Arrow navigation,
  // lock page scroll, and hand focus back when closing.
  useEffect(() => {
    const previous = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previous?.focus?.();
    };
  }, []);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (!e.altKey && !e.ctrlKey && !e.metaKey) {
        if (e.key === 'ArrowLeft' && prevProject && onSelect) {
          e.preventDefault();
          onSelect(prevProject);
          return;
        }
        if (e.key === 'ArrowRight' && nextProject && onSelect) {
          e.preventDefault();
          onSelect(nextProject);
          return;
        }
      }
      if (e.key !== 'Tab') return;
      const items = dialogRef.current?.querySelectorAll(FOCUSABLE);
      if (!items || !items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [nextProject, onClose, onSelect, prevProject]);

  useEffect(() => {
    setActiveStage(0);
    if (dialogRef.current) dialogRef.current.scrollTop = 0;
  }, [project.n]);

  const currentStage = pipeline[activeStage] || pipeline[0];

  return (
    <div className="case-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <article className="case-dialog" role="dialog" aria-modal="true" aria-labelledby="case-title" ref={dialogRef}>
        <button className="case-close" onClick={onClose} aria-label="Close case study" ref={closeRef}><X /></button>
        <div className="case-kicker">PROJECT / {project.n} <span>{project.category}</span></div>
        <h2 id="case-title">{project.title}</h2>
        <p className="case-overview">{d.overview}</p>
        <div className="case-stack">{d.stack}</div>

        {pipeline.length > 0 && (
          <section className="case-pipeline" aria-label="System architecture flow">
            <div className="pipe-label">SYSTEM ARCHITECTURE · CLICK ANY STAGE</div>
            <div className="pipe-grid">
              {pipeline.map((node, idx) => (
                <button
                  key={node.step}
                  type="button"
                  className={'pipe-node' + (idx === activeStage ? ' active' : '')}
                  onClick={() => setActiveStage(idx)}
                  aria-pressed={idx === activeStage}
                >
                  <span className="pipe-step">STEP {node.step}</span>
                  <strong>{node.title}</strong>
                  <small>{node.tech}</small>
                </button>
              ))}
            </div>
            {currentStage && (
              <div className="pipe-detail">
                <span>STAGE {currentStage.step} · {currentStage.tech}</span>
                <p>{currentStage.detail}</p>
              </div>
            )}
          </section>
        )}

        <div className="case-columns">
          <section>
            <h3>The challenge</h3>
            <p>{d.problem}</p>
            <h3>Approach</h3>
            <p>{d.approach}</p>
          </section>
          <section>
            <h3>My contribution</h3>
            <p>{d.contribution}</p>
            <h3>Results &amp; learnings</h3>
            <ul>{d.results.map((x) => <li key={x}>{x}</li>)}</ul>
          </section>
        </div>
        <div className="case-links">
          {project.demo && (
            <a className="case-link" href={project.demo} target="_blank" rel="noreferrer">
              Live demo <ArrowUpRight size={15} />
            </a>
          )}
          <a className={'case-link' + (project.demo ? ' secondary' : '')} href={project.repo || GITHUB} target="_blank" rel="noreferrer">
            <Github size={15} /> {project.repo ? 'Source code' : 'More on GitHub'}
          </a>
        </div>
        {onSelect && projects.length > 1 && (
          <div className="case-stepper" aria-label="Browse projects">
            {prevProject ? (
              <button type="button" className="case-step-btn" onClick={() => onSelect(prevProject)}>
                <ArrowLeft size={14} /> <span>Prev: {prevProject.title}</span>
              </button>
            ) : <span />}
            {nextProject ? (
              <button type="button" className="case-step-btn next" onClick={() => onSelect(nextProject)}>
                <span>Next: {nextProject.title}</span> <ArrowRight size={14} />
              </button>
            ) : (
              <button type="button" className="case-step-btn next" onClick={onClose}>
                <span>Done browsing</span> <ArrowRight size={14} />
              </button>
            )}
          </div>
        )}
      </article>
    </div>
  );
}
