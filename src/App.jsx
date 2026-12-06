import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Award, BrainCircuit, BriefcaseBusiness, Check, Cloud, Code2,
  Download, ExternalLink, FileText, FolderOpen, Github, GraduationCap, Linkedin, Mail, MapPin, Menu, Moon, Sun, X,
} from 'lucide-react';
import {
  CERT_FOLDER, CREDENTIAL_TRACKS, EMAIL, GITHUB, INTERNSHIP_CERT, ISSUER_CHIPS, LINKEDIN, SKILL_CATEGORIES, SKILLS_DATA,
  credentialAreas, credentials, projects,
} from './data.js';
import CaseStudy from './CaseStudy.jsx';

const NAV = [['work', 'Work'], ['about', 'About'], ['experience', 'Experience'], ['credentials', 'Credentials']];
const FILTERS = ['All', 'AI', 'Machine learning', 'Deep learning'];
const TICKER = ['PYTHON', 'DJANGO REST', 'AWS CLOUD ARCHITECT', 'CCNA', 'PALO ALTO SECURITY', 'CLAUDE CODE', 'POSTGRESQL', 'PYTORCH'];

// Saved choice wins; otherwise follow the visitor's system setting.
function getInitialDark() {
  try {
    const saved = localStorage.getItem('ayan-theme');
    if (saved === 'dark' || saved === 'light') return saved === 'dark';
  } catch { /* storage unavailable */ }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
}

function ProjectVisual({ project, srSplit, onSrMove }) {
  const Icon = project.icon;
  if (project.image) {
    return <img src={project.image} alt={project.imageAlt || project.title + ' screenshot'} loading="lazy" />;
  }

  if (project.visualType === 'ats') {
    return (
      <>
        <span className="project-no">PROJECT / {project.n}</span>
        <div className="mini-ui ats-ui" aria-hidden="true">
          <div className="mini-ui-top">
            <span>ATS MATCH</span>
            <strong>92% FIT</strong>
          </div>
          <div className="mini-bar"><span style={{ width: '92%' }} /></div>
          <div className="mini-chips">
            <span>Django ✓</span>
            <span>Llama-3 ✓</span>
            <span>GCP ✓</span>
          </div>
          <div className="mini-meta">100+ profiles · 40% faster review</div>
        </div>
        <span className="visual-caption">{project.category.toUpperCase()}</span>
      </>
    );
  }

  if (project.visualType === 'matrix') {
    return (
      <>
        <span className="project-no">PROJECT / {project.n}</span>
        <div className="mini-ui matrix-ui" aria-hidden="true">
          <div className="mini-ui-top">
            <span>COSINE SIMILARITY</span>
            <strong>100K RATINGS</strong>
          </div>
          <div className="matrix-rows">
            <div><span>User × Item #14</span><b>0.94</b><i style={{ width: '94%' }} /></div>
            <div><span>User × Item #08</span><b>0.89</b><i style={{ width: '89%' }} /></div>
            <div><span>Content Signal</span><b>0.84</b><i style={{ width: '84%' }} /></div>
          </div>
        </div>
        <span className="visual-caption">{project.category.toUpperCase()}</span>
      </>
    );
  }

  if (project.visualType === 'srgan') {
    return (
      <>
        <span className="project-no">PROJECT / {project.n}</span>
        <div className="mini-ui srgan-ui" aria-hidden="true" onMouseMove={onSrMove}>
          <div className="srgan-compare">
            <div className="srgan-low" style={{ width: `${srSplit}%` }}>
              <span>1× BICUBIC</span>
            </div>
            <div className="srgan-high">
              <span>4× SRGAN</span>
            </div>
            <div className="srgan-handle" style={{ left: `${srSplit}%` }} />
          </div>
          <div className="mini-meta">Hover to compare · DIV2K perceptual loss</div>
        </div>
        <span className="visual-caption">{project.category.toUpperCase()}</span>
      </>
    );
  }

  return (
    <>
      <span className="project-no">PROJECT / {project.n}</span>
      <div className="visual-shape"><Icon size={52} strokeWidth={1.2} /><span className="shape-ring" /><span className="shape-ring ring-two" /></div>
      <span className="visual-caption">{project.category.toUpperCase()}</span>
    </>
  );
}

export default function App() {
  const [filter, setFilter] = useState('All');
  const [skillCat, setSkillCat] = useState('All');
  const [activeSkillName, setActiveSkillName] = useState(null);
  const [activeTrack, setActiveTrack] = useState('highlights');
  const [activeBrand, setActiveBrand] = useState('');
  const [visitedTracks, setVisitedTracks] = useState(() => new Set(['highlights']));
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [srSplit, setSrSplit] = useState(52);
  const [copiedKey, setCopiedKey] = useState('');
  const [toast, setToast] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [dark, setDark] = useState(getInitialDark);
  const copyTimerRef = useRef(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  }, [dark]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const updateScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? Math.min(100, Math.max(0, (window.scrollY / total) * 100)) : 0);
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('revealed'));
      return;
    }

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-32% 0px -52% 0px', threshold: 0 },
    );

    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.06 },
    );

    document.querySelectorAll('main > section[id]').forEach((el) => sectionObserver.observe(el));
    document.querySelectorAll('[data-reveal]').forEach((el) => revealObserver.observe(el));

    return () => {
      sectionObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    try { localStorage.setItem('ayan-theme', next ? 'dark' : 'light'); } catch { /* ignore */ }
  }

  const closeMenu = () => setMenuOpen(false);
  const closeCase = useCallback(() => setActiveProject(null), []);

  // Filters only earn their space once there are more than a handful of projects.
  const showFilters = projects.length > 4;
  const shown = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.category.includes(filter) || p.tags.some((t) => t.toLowerCase().includes(filter.toLowerCase())))),
    [filter],
  );

  const trackCounts = useMemo(() => {
    const counts = {
      highlights: credentials.filter((c) => c.featured).length,
      all: credentials.length,
    };
    for (const c of credentials) {
      counts[c.track] = (counts[c.track] || 0) + 1;
    }
    return counts;
  }, []);

  const brandCounts = useMemo(() => {
    const counts = {};
    for (const c of credentials) {
      counts[c.brand] = (counts[c.brand] || 0) + 1;
    }
    return counts;
  }, []);

  const selectTrack = useCallback((trackId) => {
    setActiveBrand('');
    setActiveTrack(trackId);
    setVisitedTracks((prev) => {
      if (prev.has(trackId)) return prev;
      const next = new Set(prev);
      next.add(trackId);
      return next;
    });
  }, []);

  const toggleBrand = useCallback((brand) => {
    setActiveBrand((prev) => (prev === brand ? '' : brand));
  }, []);

  const handleSrMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width) return;
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    setSrSplit(Math.max(18, Math.min(82, Math.round(pct))));
  }, []);

  const showToast = useCallback((message) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(''), 2300);
  }, []);

  const copyText = useCallback((text, key, toastMessage) => {
    const markCopied = () => {
      if (key) {
        setCopiedKey(key);
        if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
        copyTimerRef.current = setTimeout(() => setCopiedKey(''), 2000);
      }
      if (toastMessage) showToast(toastMessage);
    };

    const fallbackCopy = () => {
      const input = document.createElement('textarea');
      input.value = text;
      input.setAttribute('readonly', '');
      input.style.position = 'fixed';
      input.style.opacity = '0';
      document.body.appendChild(input);
      input.select();
      try { document.execCommand('copy'); markCopied(); } catch { /* ignore */ }
      document.body.removeChild(input);
    };

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(markCopied).catch(fallbackCopy);
      return;
    }
    fallbackCopy();
  }, [showToast]);

  const handleTrackKeyDown = useCallback((e, index) => {
    const isNext = e.key === 'ArrowDown' || e.key === 'ArrowRight';
    const isPrev = e.key === 'ArrowUp' || e.key === 'ArrowLeft';
    if (!isNext && !isPrev) return;
    e.preventDefault();
    const nextIndex = isNext
      ? (index + 1) % CREDENTIAL_TRACKS.length
      : (index - 1 + CREDENTIAL_TRACKS.length) % CREDENTIAL_TRACKS.length;
    const targetTrack = CREDENTIAL_TRACKS[nextIndex];
    selectTrack(targetTrack.id);
    const tabs = e.currentTarget.parentElement?.querySelectorAll('[role="tab"]');
    tabs?.[nextIndex]?.focus();
  }, [selectTrack]);

  const shownSkills = useMemo(
    () => (skillCat === 'All' ? SKILLS_DATA : SKILLS_DATA.filter((s) => s.cat === skillCat)),
    [skillCat],
  );
  const activeSkill = useMemo(
    () => (activeSkillName ? shownSkills.find((s) => s.name === activeSkillName) || null : null),
    [activeSkillName, shownSkills],
  );

  const selectSkillCategory = useCallback((cat) => {
    setSkillCat(cat);
    if (cat === 'All') {
      setActiveSkillName(null);
      return;
    }
    const firstMatch = SKILLS_DATA.find((s) => s.cat === cat);
    setActiveSkillName(firstMatch ? firstMatch.name : null);
  }, []);

  const openSkillInstance = useCallback((skill) => {
    if (typeof skill.projectIndex === 'number' && projects[skill.projectIndex]) {
      setActiveProject(projects[skill.projectIndex]);
      return;
    }
    if (skill.trackId) {
      selectTrack(skill.trackId);
    }
    if (skill.href) {
      const target = document.querySelector(skill.href);
      target?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [selectTrack]);

  const currentTrackObj = CREDENTIAL_TRACKS.find((t) => t.id === activeTrack) || CREDENTIAL_TRACKS[0];
  const guidedTrackIds = ['highlights', 'cloud-security', 'ai-coding', 'business-analytics', 'languages-experience'];
  const exploredCount = guidedTrackIds.filter((id) => visitedTracks.has(id)).length;
  const currentTrackIndex = CREDENTIAL_TRACKS.findIndex((t) => t.id === activeTrack);
  const prevTrack = currentTrackIndex > 0 ? CREDENTIAL_TRACKS[currentTrackIndex - 1] : null;
  const nextTrack = currentTrackIndex >= 0 && currentTrackIndex < CREDENTIAL_TRACKS.length - 1
    ? CREDENTIAL_TRACKS[currentTrackIndex + 1]
    : CREDENTIAL_TRACKS[0];

  const visibleCredentials = useMemo(() => {
    if (activeBrand) return credentials.filter((c) => c.brand === activeBrand);
    if (activeTrack === 'all') return credentials;
    if (activeTrack === 'highlights') return credentials.filter((c) => c.featured);
    return credentials.filter((c) => c.track === activeTrack);
  }, [activeBrand, activeTrack]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#home" aria-label="Ayan Bhatia, back to top">
            <svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">
              <rect x="1" y="1" width="38" height="38" rx="9" className="brand-bg" />
              <text x="8" y="26" className="brand-text">AB</text>
              <rect x="29" y="27" width="5" height="5" rx="1" className="brand-dot" />
            </svg>
          </a>
          <div className="header-signature">
            <strong>AYAN BHATIA</strong>
            <span>BACKEND <i>·</i> APPLIED AI <i>·</i> CLOUD</span>
          </div>
          <button className="menu-toggle" onClick={() => setMenuOpen((o) => !o)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="primary-nav">
            {menuOpen ? <X /> : <Menu />}
          </button>
          <nav id="primary-nav" aria-label="Primary" className={menuOpen ? 'open' : ''}>
            {NAV.map(([id, label]) => (
              <a key={id} href={'#' + id} className={activeSection === id ? 'active' : ''} onClick={closeMenu}>
                {label}
                {id === 'credentials' && <span className="nav-count">{credentials.length}</span>}
              </a>
            ))}
            <button className="theme-toggle" onClick={toggleTheme} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} title={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
              {dark ? <Sun size={16} /> : <Moon size={16} />}<span>{dark ? 'Light' : 'Dark'}</span>
            </button>
            <a className="nav-contact" href="#contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={15} /></a>
          </nav>
        </div>
        <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />
      </header>

      <main id="main">
        <section className="hero wrap" id="home">
          <div className="hero-copy">
            <div className="hero-kicker">
              <span className="hero-kicker-role">BACKEND SYSTEMS &amp; APPLIED AI</span>
              <span className="hero-kicker-meta">EX-PRODINIT · KIIT CS ’26</span>
            </div>
            <h1>Building useful<br /><em>things with</em><br />code &amp; curiosity<span className="period">.</span></h1>
            <p className="hero-lead">I’m Ayan Bhatia, a software engineer exploring the space where <strong>backend systems, AI, and real-world problems</strong> meet.</p>
            <div className="hero-actions">
              <a className="button dark" href="#work">Explore my work <ArrowDownRight size={17} /></a>
              <a
                className="text-link"
                href="/Ayan-Bhatia-Resume.pdf"
                download
                onClick={() => showToast('Downloading résumé PDF…')}
              >
                Download resume <Download size={15} />
              </a>
            </div>
            <div className="hero-meta"><span><MapPin size={14} /> Hisar, India</span><span>B.Tech CS ’26 · Open to SWE &amp; AI roles</span></div>
            <div className="hero-proof" aria-label="Quick portfolio highlights">
              <a className="proof-pill" href="#credentials">
                <strong>{credentials.length} Verified Credentials</strong>
                <span>AWS · Cisco · Palo Alto · Anthropic</span>
                <ArrowUpRight size={14} />
              </a>
              <a className="proof-pill" href="#work">
                <strong>{projects.length} Shipped Builds</strong>
                <span>90%+ ATS accuracy · 4× SRGAN</span>
                <ArrowUpRight size={14} />
              </a>
              <a className="proof-pill" href="#experience">
                <strong>Prodinit Intern</strong>
                <span>15+ REST APIs · Multi-tenant backend</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-grid" /><div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="art-core"><span>AB</span><small>BUILD / LEARN / SHIP</small></div>
            <div className="float-card card-code"><Code2 /><span>Backend<br />engineering</span></div>
            <div className="float-card card-ai"><BrainCircuit /><span>Applied<br />AI &amp; ML</span></div>
            <div className="float-card card-cloud"><Cloud /><span>Cloud<br />foundations</span></div>
          </div>
          <a className="scroll-cue" href="#work"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
        </section>

        <section className="ticker" aria-hidden="true">
          <div>{[...TICKER, ...TICKER].map((t, i) => <span key={i}>{t}<b>✳</b></span>)}</div>
        </section>

        <section className="section wrap reveal-section" id="work" data-reveal>
          <div className="section-head">
            <div><div className="eyebrow">SELECTED BUILDS</div><h2>Curiosity, <em>in practice.</em></h2></div>
            <p>A few projects where I’ve been learning by building, from intelligent applications to machine learning systems.</p>
          </div>
          {showFilters && (
            <div className="filters">
              {FILTERS.map((x) => <button key={x} className={filter === x ? 'active' : ''} onClick={() => setFilter(x)}>{x}</button>)}
            </div>
          )}
          <div className="project-grid">
            {shown.map((p) => (
              <article
                className={'project ' + p.tone}
                key={p.n}
                role="button"
                tabIndex={0}
                onClick={() => setActiveProject(p)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActiveProject(p); } }}
                aria-label={'Open case study: ' + p.title}
              >
                <div className={'project-visual' + (p.image ? ' has-image' : '')}>
                  <ProjectVisual project={p} srSplit={srSplit} onSrMove={handleSrMove} />
                  <span className="project-arrow"><ArrowUpRight /></span>
                </div>
                <div className="project-body">
                  <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <div className="project-foot"><span>{p.result}</span><span className="project-open">Case study <ArrowUpRight size={15} /></span></div>
                </div>
              </article>
            ))}
          </div>
          <div className="work-note">
            <span className="note-mark">✳</span>
            <p>More experiments are taking shape. I’m always building, testing, and learning what’s next.</p>
            <a
              href={GITHUB}
              target="_blank"
              rel="noreferrer"
              onClick={() => copyText(GITHUB, 'work-github', 'GitHub URL copied & opened')}
              title="Opens GitHub & copies URL"
            >
              Find me on GitHub <ArrowUpRight size={15} />
            </a>
          </div>
        </section>

        <section className="about-band reveal-section" id="about" data-reveal>
          <div className="wrap about-layout">
            <div className="about-stamp" aria-hidden="true"><span>CURIOUS<br />BY DESIGN</span><div className="stamp-orbit" /></div>
            <div className="about-copy">
              <div className="eyebrow">A LITTLE ABOUT ME</div>
              <h2>Engineer by training.<br /><em>Builder by nature.</em></h2>
              <p>I studied Computer Science at KIIT, with a hands-on interest in building dependable software and intelligent tools. I enjoy moving between the details (APIs, data, model behavior) and the bigger question: how can technology make a real task easier?</p>
              <p>My path so far has taken me from multi-tenant backend systems to AI-assisted products and deep learning experiments. I’m looking for opportunities to keep contributing, learning, and shipping with thoughtful teams.</p>
              <div className="skills-head">
                <span className="skills-label">SKILLS · HOVER OR CLICK FOR PROOF</span>
                <div className="skill-tabs" role="group" aria-label="Filter skills by category">
                  {SKILL_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className={'skill-tab' + (skillCat === cat ? ' active' : '')}
                      onClick={() => selectSkillCategory(cat)}
                      aria-pressed={skillCat === cat}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
              <div className="skill-cloud">
                {shownSkills.map((s) => (
                  <button
                    key={s.name}
                    type="button"
                    className={'skill-pill' + (activeSkill?.name === s.name ? ' active' : '')}
                    onMouseEnter={() => setActiveSkillName(s.name)}
                    onFocus={() => setActiveSkillName(s.name)}
                    onClick={() => setActiveSkillName(s.name)}
                    aria-pressed={activeSkill?.name === s.name}
                  >
                    {s.name}
                  </button>
                ))}
              </div>
              <div className="skill-peek" aria-live="polite">
                {activeSkill ? (
                  <>
                    <div className="skill-peek-copy">
                      <div className="skill-peek-head">
                        <strong>{activeSkill.name}</strong>
                        <span>{activeSkill.where}</span>
                      </div>
                      <p>{activeSkill.proof}</p>
                    </div>
                    <button
                      type="button"
                      className="skill-peek-link"
                      onClick={() => openSkillInstance(activeSkill)}
                    >
                      <span>{typeof activeSkill.projectIndex === 'number' ? 'Case study' : 'See instance'}</span>
                      <ArrowUpRight size={14} />
                    </button>
                  </>
                ) : (
                  <>
                    <div className="skill-peek-copy">
                      <div className="skill-peek-head">
                        <strong>All {SKILLS_DATA.length} Skills</strong>
                        <span>Backend · AI &amp; Data · Cloud · Web &amp; CS</span>
                      </div>
                      <p>Hover or click any skill above to inspect a project, internship module, or credential where it was applied.</p>
                    </div>
                    <a className="skill-peek-link" href="#work">
                      <span>See builds</span>
                      <ArrowUpRight size={14} />
                    </a>
                  </>
                )}
              </div>
              <a href="#experience" className="inline-link">See my experience <ArrowRight size={15} /></a>
            </div>
            <div className="about-side">
              <p>“The best way to learn a system is to build one, question it, and make it better.”</p>
              <div className="side-rule" />
              <span>ALWAYS LEARNING · ALWAYS ITERATING</span>
            </div>
          </div>
        </section>

        <section className="section wrap reveal-section" id="experience" data-reveal>
          <div className="section-head">
            <div><div className="eyebrow">WHERE I’VE BEEN</div><h2>Experience &amp; <em>education.</em></h2></div>
            <p>Foundations from classrooms, teams, and the habit of making things.</p>
          </div>
          <div className="timeline">
            <div className="timeline-row">
              <div className="timeline-date">DEC 2025 · FEB 2026</div><div className="timeline-dot" />
              <div className="timeline-content">
                <div className="timeline-title"><div><span className="overline">PRODINIT · DELHI, INDIA</span><h3>Software Engineer Intern</h3></div><BriefcaseBusiness /></div>
                <p>Architected <strong>4 backend modules</strong> (auth, organizations, jobs, emails) for the AI Circle platform using Python, Django REST Framework, and PostgreSQL, with normalized schemas and multi-tenant data isolation. Built <strong>15+ secure REST APIs</strong> with JWT authentication, OTP password reset, and role-based access across 3 user tiers. Integrated Celery and Redis for async email and AWS S3 for media storage, and validated every endpoint with structured Postman regression test suites.</p>
                <div className="timeline-foot">
                  <div className="mini-tags"><span>Backend APIs</span><span>PostgreSQL</span><span>Async tasks</span><span>AWS</span><span>Postman testing</span></div>
                  <a className="timeline-proof" href={INTERNSHIP_CERT} target="_blank" rel="noreferrer">
                    View internship certificate <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </div>
            <div className="timeline-row">
              <div className="timeline-date">2024</div><div className="timeline-dot" />
              <div className="timeline-content">
                <div className="timeline-title"><div><span className="overline">REMOTASKS · REMOTE</span><h3>Freelance AI Trainer</h3></div><BrainCircuit /></div>
                <p>Annotated <strong>500+ NLP and computer vision samples</strong>, giving structured quality feedback that supported iterative model training.</p>
                <div className="mini-tags"><span>Data annotation</span><span>NLP</span><span>Computer vision</span></div>
              </div>
            </div>
            <div className="timeline-row">
              <div className="timeline-date">2022 · 2026</div><div className="timeline-dot" />
              <div className="timeline-content">
                <div className="timeline-title"><div><span className="overline">KIIT · BHUBANESWAR, INDIA</span><h3>B.Tech, Computer Science</h3></div><GraduationCap /></div>
                <p>A broad computer science foundation, with a focus on software engineering, data, and machine learning built through projects and hands-on work.</p>
                <div className="mini-tags"><span>CGPA 7.5</span><span>Class of 2026</span></div>
              </div>
            </div>
          </div>
          <div className="section-next">
            <span>Next: verified proof across cloud, security, AI, and analytics</span>
            <a className="inline-link" href="#credentials">Explore {credentials.length} credentials <ArrowRight size={15} /></a>
          </div>
        </section>

        <section className="credential-section reveal-section" id="credentials" data-reveal>
          <div className="wrap">
            <div className="section-head">
              <div><div className="eyebrow">LEARNING, VERIFIED</div><h2>Credentials &amp; <em>curiosity.</em></h2></div>
              <p>Step through each track one by one or filter by company to inspect verified credentials and direct certificate PDFs.</p>
            </div>
            <div className="credential-stats">
              <div><strong>{credentials.length}</strong><span>CREDENTIALS</span></div>
              <div><strong>{String(credentialAreas).padStart(2, '0')}</strong><span>LEARNING AREAS</span></div>
              <div><strong>{exploredCount}/{guidedTrackIds.length}</strong><span>TRACKS VIEWED</span></div>
              <div className="credential-legend"><Award /><span>Click any track on the left, or a company pill below, to inspect certificates one group at a time.</span></div>
            </div>

            <div className="issuer-strip" role="group" aria-label="Filter credentials by organization">
              <span className="issuer-label">BY ISSUER</span>
              {ISSUER_CHIPS.map((brand) => (
                <button
                  key={brand}
                  type="button"
                  className={'issuer-chip' + (activeBrand === brand ? ' active' : '')}
                  onClick={() => toggleBrand(brand)}
                  aria-pressed={activeBrand === brand}
                >
                  <span>{brand}</span>
                  <small>{brandCounts[brand] || 0}</small>
                </button>
              ))}
              {activeBrand && (
                <button type="button" className="issuer-clear" onClick={() => setActiveBrand('')}>
                  Reset filter <X size={13} />
                </button>
              )}
            </div>

            <div className="credential-explorer">
              <aside className="track-pane" role="tablist" aria-label="Credential tracks">
                {CREDENTIAL_TRACKS.map((track, idx) => {
                  const isSelected = !activeBrand && activeTrack === track.id;
                  const isVisited = visitedTracks.has(track.id);
                  return (
                    <button
                      key={track.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      className={'track-tab' + (isSelected ? ' active' : '')}
                      onClick={() => selectTrack(track.id)}
                      onKeyDown={(e) => handleTrackKeyDown(e, idx)}
                    >
                      <div className="track-tab-main">
                        <span className="track-num">{track.num} / {track.title}</span>
                        <small>{track.subtitle}</small>
                      </div>
                      <span className="track-meta">
                        {isVisited && !isSelected && <Check size={13} className="track-visited" aria-hidden="true" />}
                        <span className="track-count">{String(trackCounts[track.id] || 0).padStart(2, '0')}</span>
                      </span>
                    </button>
                  );
                })}
              </aside>

              <div className="credential-feed" role="tabpanel">
                <div className="feed-head">
                  <div>
                    <div className="feed-kicker">
                      {activeBrand ? `ISSUER FILTER · ${activeBrand.toUpperCase()}` : `TRACK ${currentTrackObj.num} · ${currentTrackObj.subtitle}`}
                    </div>
                    <h3>{activeBrand ? `${activeBrand} Credentials` : currentTrackObj.title}</h3>
                    <p className="feed-takeaway">
                      {activeBrand
                        ? `Showing all ${visibleCredentials.length} credential${visibleCredentials.length === 1 ? '' : 's'} from ${activeBrand}.`
                        : currentTrackObj.takeaway}
                    </p>
                  </div>
                  <span className="feed-badge">
                    {visibleCredentials.length} of {credentials.length}
                  </span>
                </div>

                <div className="credential-list">
                  {visibleCredentials.map((c) => {
                    const href = c.url || c.fileUrl || CERT_FOLDER;
                    const isOfficial = Boolean(c.url);
                    const isDirectFile = !isOfficial && Boolean(c.fileUrl);
                    const label = isOfficial
                      ? 'Verify ' + c.title + ' (opens in a new tab)'
                      : isDirectFile
                        ? 'Open ' + c.title + ' certificate (opens in a new tab)'
                        : 'Open certificate folder for ' + c.title + ' (Google Drive, new tab)';
                    const title = isOfficial
                      ? 'Official verification'
                      : isDirectFile
                        ? 'View certificate PDF'
                        : 'Certificate files in Google Drive';
                    return (
                      <a
                        className="credential"
                        key={c.title}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={label}
                        title={title}
                      >
                        <div className="credential-icon"><Award size={18} /></div>
                        <div className="credential-name">
                          <span>{c.group}</span>
                          <h3>{c.title}</h3>
                          <p>{c.issuer}</p>
                        </div>
                        <time>{c.date || 'Completed'}</time>
                        <span className="credential-open" aria-hidden="true">
                          {isOfficial ? <ExternalLink size={16} /> : isDirectFile ? <FileText size={16} /> : <FolderOpen size={16} />}
                        </span>
                      </a>
                    );
                  })}
                </div>

                <div className="feed-stepper">
                  {activeBrand ? (
                    <>
                      <button type="button" className="step-btn" onClick={() => setActiveBrand('')}>
                        <ArrowLeft size={14} /> Back to {currentTrackObj.title}
                      </button>
                      <button type="button" className="step-btn next" onClick={() => selectTrack('all')}>
                        View all {credentials.length} credentials <ArrowRight size={14} />
                      </button>
                    </>
                  ) : (
                    <>
                      {prevTrack ? (
                        <button type="button" className="step-btn" onClick={() => selectTrack(prevTrack.id)}>
                          <ArrowLeft size={14} /> {prevTrack.num} / {prevTrack.title}
                        </button>
                      ) : <span />}
                      <button type="button" className="step-btn next" onClick={() => selectTrack(nextTrack.id)}>
                        <span>
                          {currentTrackIndex === CREDENTIAL_TRACKS.length - 1
                            ? `Restart: ${nextTrack.num} / ${nextTrack.title}`
                            : `Next: ${nextTrack.num} / ${nextTrack.title} (${trackCounts[nextTrack.id]})`}
                        </span>
                        <ArrowRight size={14} />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
            <p className="credential-footnote">The external-link icon opens official verification. The document icon opens the certificate PDF directly on Google Drive.</p>
          </div>
        </section>

        <section className="contact-section reveal-section" id="contact" data-reveal>
          <div className="wrap contact-wrap">
            <div className="eyebrow">HAVE SOMETHING IN MIND?</div>
            <h2>Let’s make<br /><em>something matter.</em></h2>
            <p>Open to software engineering, AI/ML, and early-career opportunities. If you’re building something interesting, I’d be glad to hear about it.</p>
            <a
              className="button light"
              href={'mailto:' + EMAIL}
              onClick={() => copyText(EMAIL, '', `Copied ${EMAIL}`)}
            >
              Start a conversation <ArrowUpRight size={17} />
            </a>
            <div className="contact-links">
              <button
                type="button"
                className={'contact-smart-link' + (copiedKey === 'email' ? ' is-copied' : '')}
                data-tip={copiedKey === 'email' ? 'Copied ✓' : 'Click to copy email'}
                onClick={() => copyText(EMAIL, 'email', `Copied ${EMAIL}`)}
                aria-label={`Copy email address ${EMAIL}`}
              >
                {copiedKey === 'email' ? <Check size={15} /> : <Mail size={15} />}
                <span>{EMAIL}</span>
              </button>
              <a
                className={'contact-smart-link' + (copiedKey === 'linkedin' ? ' is-copied' : '')}
                data-tip={copiedKey === 'linkedin' ? 'Copied ✓' : 'Opens & copies link'}
                href={LINKEDIN}
                target="_blank"
                rel="noreferrer"
                onClick={() => copyText(LINKEDIN, 'linkedin', 'LinkedIn URL copied & opened')}
              >
                <Linkedin size={15} /> LinkedIn <ArrowUpRight size={13} />
              </a>
              <a
                className={'contact-smart-link' + (copiedKey === 'github' ? ' is-copied' : '')}
                data-tip={copiedKey === 'github' ? 'Copied ✓' : 'Opens & copies link'}
                href={GITHUB}
                target="_blank"
                rel="noreferrer"
                onClick={() => copyText(GITHUB, 'github', 'GitHub URL copied & opened')}
              >
                <Github size={15} /> GitHub <ArrowUpRight size={13} />
              </a>
            </div>
            <div className="contact-index">LET’S BUILD SOMETHING USEFUL · 2026</div>
          </div>
          <div className="contact-orb" aria-hidden="true"><span>OPEN<br />TO WHAT’S<br />NEXT</span></div>
        </section>
      </main>

      {activeProject && (
        <CaseStudy
          project={activeProject}
          projects={shown}
          onSelect={setActiveProject}
          onClose={closeCase}
        />
      )}

      <footer className="footer wrap">
        <a className="brand" href="#home" aria-label="Back to top">AB<span>.</span></a>
        <span>Designed for curiosity. Built to keep growing.</span>
        <span className="footer-year">AYAN BHATIA · 2026</span>
      </footer>

      {scrollProgress > 14 && !activeProject && (
        <a className="back-to-top" href="#home" aria-label="Back to top" title="Back to top">
          <ArrowUp size={15} />
          <span>Top</span>
        </a>
      )}

      {toast && (
        <div className="smart-toast" role="status" aria-live="polite">
          <Check size={14} />
          <span>{toast}</span>
        </div>
      )}
    </>
  );
}
