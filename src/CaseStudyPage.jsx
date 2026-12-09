import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Moon, Sun } from 'lucide-react';
import { EMAIL, GITHUB, LINKEDIN, SKILLS_DATA, projects } from './data.js';
import { track } from './analytics.js';

function CaseStudyVisual({ project }) {
  const [split, setSplit] = useState(50);

  if (project.imageBefore && project.imageAfter) {
    return (
      <figure className="case-route-visual case-compare">
        <div className="case-compare-frame">
          <img className="case-compare-before" src={project.imageBefore} alt="Low-resolution input image" />
          <img className="case-compare-after" src={project.imageAfter} alt="Super-resolution output image" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }} />
          <span className="case-compare-divider" style={{ left: `${split}%` }} aria-hidden="true" />
          <span className="case-compare-label before">INPUT</span>
          <span className="case-compare-label after">4× OUTPUT</span>
        </div>
        <label className="case-compare-control">
          <span>Compare input and output</span>
          <input type="range" min="10" max="90" value={split} onChange={(event) => setSplit(Number(event.target.value))} aria-label="Adjust image comparison" />
        </label>
      </figure>
    );
  }

  if (!project.image) return null;

  return (
    <figure className="case-route-visual">
      <img src={project.image} alt={project.imageAlt || `${project.title} preview`} />
      <figcaption>Product preview</figcaption>
    </figure>
  );
}

export default function CaseStudyPage({ project }) {
  const [dark, setDark] = useState(false);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === 'dark');
    setActiveStage(0);
  }, [project.slug]);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? 'dark' : 'light';
    try { localStorage.setItem('ayan-theme', next ? 'dark' : 'light'); } catch { /* ignore */ }
  }

  const details = project.details;
  const currentStage = details.pipeline[activeStage] || details.pipeline[0];
  const projectIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(projectIndex + 1) % projects.length];
  const relatedSkills = SKILLS_DATA.filter((skill) => skill.projectIndex === projectIndex || skill.projectIndices?.includes(projectIndex));
  const projectSkills = [...new Set([...(project.tags || []), ...relatedSkills.map((skill) => skill.name)])];

  return (
    <>
      <a className="skip-link" href="#case-content">Skip to content</a>
      <header className="case-route-header">
        <a className="brand" href="/#home" aria-label="Ayan Bhatia, home" onClick={() => track('nav_click', { target: 'home', source: 'case_study_brand' })}>
          <svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">
            <rect x="1" y="1" width="38" height="38" rx="9" className="brand-bg" />
            <text x="8" y="26" className="brand-text">AB</text><rect x="29" y="27" width="5" height="5" rx="1" className="brand-dot" />
          </svg>
        </a>
        <span>AYAN BHATIA · PROJECT CASE STUDY</span>
        <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} title={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
          {dark ? <Sun size={16} /> : <Moon size={16} />}<span>{dark ? 'Light' : 'Dark'}</span>
        </button>
        <a className="nav-contact" href="/#contact" onClick={() => track('nav_click', { target: 'contact', source: 'case_study_header' })}>Contact <ArrowUpRight size={15} /></a>
      </header>

      <main id="case-content" className="case-route wrap">
        <a className="case-breadcrumb" href="/#work" onClick={() => track('nav_click', { target: 'work', source: 'case_study_breadcrumb' })}><ArrowLeft size={14} /> Selected builds</a>
        <div className="case-route-hero">
          <div className="case-route-hero-copy">
            <span className="eyebrow">PROJECT / {project.n} · {project.category}</span>
            <h1>{project.title}</h1>
            <p className="case-route-problem">{project.problemLine}</p>
            <p className="case-route-lead">{project.desc}</p>
          </div>
          <CaseStudyVisual project={project} />
          <div className="case-route-result"><span>KEY RESULT</span><strong>{project.result}</strong></div>
          <div className="case-route-tags" aria-label="Project technologies">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        </div>

        <div className="case-route-grid">
          <section className="case-route-section">
            <span className="eyebrow">01 / THE PROBLEM</span>
            <h2>Why it mattered</h2>
            <p>{details.problem}</p>
          </section>
          <section className="case-route-section">
            <span className="eyebrow">02 / MY CONTRIBUTION</span>
            <h2>What I built</h2>
            <p>{details.contribution}</p>
          </section>
          <section className="case-route-section case-route-architecture">
            <span className="eyebrow">03 / THE SYSTEM</span>
            <h2>How it works</h2>
            <p>{details.approach}</p>
            <ol className="architecture-flow" aria-label={'Architecture flow for ' + project.title}>
              {details.pipeline.map((stage, index) => (
                <li className="architecture-node" key={stage.step}>
                  <button type="button" className={'architecture-node-button' + (index === activeStage ? ' active' : '')} onClick={() => setActiveStage(index)} aria-pressed={index === activeStage}>
                    <span>STEP {stage.step}</span><strong>{stage.title}</strong><small>{stage.tech}</small>
                  </button>
                  {index < details.pipeline.length - 1 && <ArrowRight className="architecture-arrow" size={18} aria-hidden="true" />}
                </li>
              ))}
            </ol>
            {currentStage && <div className="architecture-stage-detail" aria-live="polite"><span>STEP {currentStage.step} · {currentStage.tech}</span><p>{currentStage.detail}</p></div>}
            <small className="architecture-caption">Select a stage to see what happens there.</small>
          </section>
          <section className="case-route-section">
            <span className="eyebrow">04 / RESULTS</span>
            <h2>Results</h2>
            <ul>{details.results.map((result) => <li key={result}>{result}</li>)}</ul>
          </section>
          <section className="case-route-section">
            <span className="eyebrow">05 / TOOLS</span>
            <h2>Tech stack</h2>
            <p>{details.stack}</p>
          </section>
          <section className="case-route-section">
            <span className="eyebrow">06 / SOURCE</span>
            <h2>Links</h2>
            <div className="case-links">
              {project.demo && <a className="case-link" href={project.demo} target="_blank" rel="noopener noreferrer" onClick={() => track('outbound_click', { destination: 'project_demo', project: project.slug })}>Live demo <ArrowUpRight size={15} /></a>}
              {project.repo && <a className="case-link secondary" href={project.repo} target="_blank" rel="noopener noreferrer" onClick={() => track('outbound_click', { destination: 'github_project', project: project.slug })}><Github size={15} /> Source code</a>}
            </div>
          </section>
          <section className="case-route-section">
            <span className="eyebrow">07 / SKILLS USED</span>
            <h2>Tools in this build</h2>
            <div className="case-tech-list" aria-label="Project technologies and skills">
              {projectSkills.map((skill) => <span className="case-tech-chip" key={skill}>{skill}</span>)}
            </div>
          </section>
        </div>

        <div className="case-route-bottom">
          <a className="case-link" href={'/work/' + nextProject.slug + '/'} onClick={() => track('case_study_open', { project: nextProject.slug, source: 'next_project' })}>Next project: {nextProject.title} <ArrowRight size={15} /></a>
          <a className="button dark" href="/#contact" onClick={() => { track('cta_click', { name: 'start_conversation', section: 'case_study' }); track('contact_start', { method: 'mailto' }); }}>Start a conversation <ArrowUpRight size={16} /></a>
        </div>
        <p className="case-route-socials"><a href={LINKEDIN} target="_blank" rel="noopener noreferrer" onClick={() => track('outbound_click', { destination: 'linkedin' })}>LinkedIn</a><a href={GITHUB} target="_blank" rel="noopener noreferrer" onClick={() => track('outbound_click', { destination: 'github_profile' })}>GitHub</a><a href={'mailto:' + EMAIL} onClick={() => track('contact_start', { method: 'mailto' })}>Email</a></p>
      </main>
      <footer className="footer wrap"><a className="brand" href="/#home" aria-label="Back to portfolio" onClick={() => track('nav_click', { target: 'home', source: 'case_study_footer' })}>AB<span>.</span></a><span>Designed for curiosity. Built to keep growing.</span><a href="/Ayan-Bhatia-Resume.pdf" download onClick={() => track('resume_download')}>Download resume</a></footer>
    </>
  );
}
