import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Award, BrainCircuit, BriefcaseBusiness, Check,
  Download, FileText, Github, GraduationCap, Linkedin, Mail, Menu, Moon, PhoneCall, Send, Sun, X,
} from 'lucide-react';
import {
  CREDENTIAL_TRACKS, EMAIL, GITHUB, INTERNSHIP_CERT, ISSUER_CHIPS, LINKEDIN, PHONE, SKILL_CATEGORIES, SKILLS_DATA,
  TESTIMONIAL, credentialAreas, credentials, projects,
} from './data.js';
import CaseStudyPage from './CaseStudyPage.jsx';
import HeroAsk from './HeroAsk.jsx';
import { track } from './analytics.js';

const NAV = [['work', 'Work'], ['about', 'About'], ['skills', 'Skills'], ['education', 'Education'], ['experience', 'Experience'], ['credentials', 'Credentials']];
const TICKER = ['PYTHON', 'DJANGO REST', 'AWS CLOUD ARCHITECT', 'CCNA', 'PALO ALTO SECURITY', 'CLAUDE CODE', 'POSTGRESQL', 'PYTORCH'];
const EXPERIENCE_SKILL_TARGETS = {
  'Django REST Framework': ['experience-apis', '15+ secure REST APIs'],
  SQL: ['experience-modules', 'Tenant-isolated data modules'],
  PostgreSQL: ['experience-modules', 'PostgreSQL backend modules'],
  Django: ['experience-modules', 'Django REST Framework modules'],
  Python: ['experience-modules', 'Python backend modules'],
  Celery: ['experience-async', 'Celery and Redis async email'],
  Redis: ['experience-async', 'Celery and Redis async email'],
  'AWS Cloud Architecting': ['experience-async', 'AWS S3 media storage'],
  'Postman API Testing': ['experience-async', 'Postman regression suites'],
  'Data Structures & Algorithms': ['education-btech', 'KIIT Computer Science education'],
  'C++': ['education-btech', 'KIIT Computer Science education'],
};

function recordOncePerSession(key) {
  try {
    if (window.sessionStorage.getItem(key) === '1') return false;
    window.sessionStorage.setItem(key, '1');
  } catch {
    // Keep the interaction usable when session storage is unavailable.
  }
  return true;
}

function handleContactSubmit(event) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const name = String(formData.get('name') || '').trim();
  const senderEmail = String(formData.get('email') || '').trim();
  const message = String(formData.get('message') || '').trim();
  const subject = `Portfolio message from ${name}`;
  const body = `Hi Ayan,\n\n${message}\n\n${name}\n${senderEmail}`;
  track('cta_click', { name: 'send_message', section: 'contact' });
  track('contact_start', { method: 'mailto_form' });
  window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function ProjectVisual({ project, srSplit, onSrMove, onSrKeyDown }) {
  if (project.visualType === 'ats') {
    return (
      <>
        <span className="project-no">PROJECT / {project.n}</span>
        <div className="project-preview ats-preview" aria-label="ATS matching score preview">
          <div className="preview-heading"><span>ATS MATCH</span><strong>92% FIT</strong></div>
          <div className="preview-meter"><span /></div>
          <div className="preview-tags"><span>Django ✓</span><span>Llama-3 ✓</span><span>GCP ✓</span></div>
          <p>100+ profiles · 40% faster review</p>
        </div>
        <span className="project-category">AI · FULL-STACK</span>
      </>
    );
  }

  if (project.visualType === 'matrix') {
    return (
      <>
        <span className="project-no">PROJECT / {project.n}</span>
        <div className="project-preview similarity-preview">
          <div className="preview-heading"><span>COSINE SIMILARITY</span><strong>100K RATINGS</strong></div>
          <div className="matrix-rows">
            <div><span>User × Item #14</span><b>0.94</b><i style={{ width: '88%' }} /></div>
            <div><span>User × Item #08</span><b>0.89</b><i style={{ width: '76%' }} /></div>
            <div><span>Content Signal</span><b>0.84</b><i style={{ width: '67%' }} /></div>
          </div>
        </div>
        <span className="project-category">MACHINE LEARNING</span>
      </>
    );
  }

  if (project.visualType === 'srgan') {
    return (
      <>
        <span className="project-no">PROJECT / {project.n}</span>
        <div
          className="srgan-slider"
          role="slider"
          tabIndex={0}
          aria-label="Drag to compare"
          aria-valuemin={18}
          aria-valuemax={82}
          aria-valuenow={srSplit}
          aria-valuetext={`${srSplit}% comparison split`}
          onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); onSrMove(e); }}
          onPointerMove={onSrMove}
          onKeyDown={onSrKeyDown}
        >
          <div className="srgan-compare" aria-label="Bicubic and SRGAN comparison preview">
            <div className="srgan-low" style={{ width: `${srSplit}%` }}><span>1× BICUBIC</span></div>
            <div className="srgan-high"><span>4× SRGAN</span></div>
            <span className="srgan-handle" style={{ left: `${srSplit}%` }} aria-hidden="true"><span /></span>
          </div>
          <span className="srgan-instructions">Drag to compare · DIV2K perceptual loss</span>
        </div>
      </>
    );
  }

  return null;
}

function CredentialItem({ credential }) {
  return (
    <article className={'credential' + (credential.fileUrl ? ' has-pdf' : '')} id={'credential-' + credential.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}>
      <div className="credential-icon" aria-hidden="true"><Award size={18} /></div>
      <div className="credential-name">
        <span>{credential.group}</span>
        <h3>{credential.title}</h3>
        <p>{credential.issuer}</p>
      </div>
      <time>{credential.date || 'Completed'}</time>
      {credential.fileUrl && (
        <div className="credential-actions" role="group" aria-label={credential.title + ' links'}>
          <a className="credential-action" href={credential.fileUrl} target="_blank" rel="noopener noreferrer" aria-label={'View PDF for ' + credential.title + ' (opens in a new tab)'} onClick={() => { track('certificate_open', { credential: credential.title, type: 'pdf' }); track('outbound_click', { destination: 'certificate_pdf' }); }}>
            View PDF <FileText size={14} aria-hidden="true" />
          </a>
        </div>
      )}
    </article>
  );
}

export default function App({ initialPath = '/' } = {}) {
  const match = initialPath.match(/^\/work\/([^/]+)\/?$/);
  const project = match && projects.find((item) => item.slug === match[1]);
  if (project) return <CaseStudyPage project={project} />;
  return <PortfolioApp />;
}

function PortfolioApp() {
  const [skillCat, setSkillCat] = useState('All');
  const [activeSkillName, setActiveSkillName] = useState('Django REST Framework');
  const [activeTrack, setActiveTrack] = useState('highlights');
  const [activeBrand, setActiveBrand] = useState('');
  const [activePreset, setActivePreset] = useState('');
  const [showAllCredentials, setShowAllCredentials] = useState(false);
  const [visitedTracks, setVisitedTracks] = useState(() => new Set(['highlights']));
  const [activeSection, setActiveSection] = useState('home');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [srSplit, setSrSplit] = useState(52);
  const [copiedKey, setCopiedKey] = useState('');
  const [toast, setToast] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const scrollProgressRef = useRef(null);
  const copyTimerRef = useRef(null);
  const toastTimerRef = useRef(null);
  const skillPulseTimerRef = useRef(null);

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === 'dark');
  }, []);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const updateScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      setShowBackToTop((prev) => {
        const next = y > 600;
        return prev === next ? prev : next;
      });
      const percent = total > 0 ? Math.min(100, Math.max(0, (y / total) * 100)) : 0;
      if (scrollProgressRef.current) {
        scrollProgressRef.current.style.width = `${percent}%`;
      }
      [25, 50, 75, 100].forEach((depth) => {
        if (percent >= depth && recordOncePerSession(`ayan-scroll-depth-${depth}`)) {
          track('scroll_depth', { percent: depth });
        }
      });
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (skillPulseTimerRef.current) clearTimeout(skillPulseTimerRef.current);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.add('has-js-reveal');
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

    const observedSections = Array.from(document.querySelectorAll('main > section[id]'));
    const sectionOrder = new Map(observedSections.map((section, index) => [section.id, index]));
    const visibleRatios = new Map();
    const viewTimers = new Map();
    const sectionViewObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const id = entry.target.id;
        const ratio = entry.isIntersecting ? entry.intersectionRatio : 0;
        visibleRatios.set(id, ratio);
        const minRatio = window.innerWidth < 768 ? 0.25 : 0.45;
        if (ratio >= minRatio) {
          if (viewTimers.has(id)) continue;
          const timer = setTimeout(() => {
            viewTimers.delete(id);
            if ((visibleRatios.get(id) || 0) < minRatio || !recordOncePerSession(`ayan-section-view-${id}`)) return;
            track('section_view', {
              section_id: id,
              order_index: sectionOrder.get(id),
              device: window.innerWidth < 768 ? 'mobile' : 'desktop',
            });
          }, 1000);
          viewTimers.set(id, timer);
        } else if (viewTimers.has(id)) {
          clearTimeout(viewTimers.get(id));
          viewTimers.delete(id);
        }
      }
    }, { threshold: [0, 0.25, 0.45, 1] });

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

    observedSections.forEach((el) => {
      sectionObserver.observe(el);
      sectionViewObserver.observe(el);
    });
    document.querySelectorAll('[data-reveal]').forEach((el) => revealObserver.observe(el));

    return () => {
      sectionObserver.disconnect();
      sectionViewObserver.disconnect();
      viewTimers.forEach((timer) => clearTimeout(timer));
      revealObserver.disconnect();
    };
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? 'dark' : 'light';
    try { localStorage.setItem('ayan-theme', next ? 'dark' : 'light'); } catch { /* ignore */ }
  }

  const closeMenu = () => setMenuOpen(false);
  const shown = projects;

  const trackCounts = useMemo(() => {
    const counts = {
      highlights: credentials.filter((c) => c.featured).length,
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
    setActivePreset('');
    setShowAllCredentials(false);
    setActiveTrack(trackId);
    setVisitedTracks((prev) => {
      if (prev.has(trackId)) return prev;
      const next = new Set(prev);
      next.add(trackId);
      return next;
    });
  }, []);

  const toggleBrand = useCallback((brand) => {
    setShowAllCredentials(false);
    setActivePreset('');
    setActiveBrand((prev) => (prev === brand ? '' : brand));
  }, []);

  const followSkillProof = useCallback((e, targetId, trackId) => {
    e.preventDefault();
    if (trackId) selectTrack(trackId);
    const target = document.getElementById(targetId);
    if (!target) return;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
    if (reducedMotion) return;
    target.classList.remove('skill-proof-pulse');
    void target.offsetWidth;
    target.classList.add('skill-proof-pulse');
    if (skillPulseTimerRef.current) clearTimeout(skillPulseTimerRef.current);
    skillPulseTimerRef.current = setTimeout(() => target.classList.remove('skill-proof-pulse'), 1400);
  }, [selectTrack]);

  const handleSrMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width) return;
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    setSrSplit(Math.max(18, Math.min(82, Math.round(pct))));
  }, []);

  const handleSrKeyDown = useCallback((e) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    setSrSplit((value) => e.key === 'Home' ? 18 : e.key === 'End' ? 82 : Math.max(18, Math.min(82, value + (e.key === 'ArrowRight' ? 4 : -4))));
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
    const isHome = e.key === 'Home';
    const isEnd = e.key === 'End';
    if (!isNext && !isPrev && !isHome && !isEnd) return;
    e.preventDefault();
    const nextIndex = isHome
      ? 0
      : isEnd
        ? CREDENTIAL_TRACKS.length - 1
        : isNext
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
  const activeSkillProjectIndices = useMemo(() => {
    if (!activeSkill) return [];
    const indices = activeSkill.projectIndices || (typeof activeSkill.projectIndex === 'number' ? [activeSkill.projectIndex] : []);
    return [...new Set(indices)].filter((index) => projects[index]);
  }, [activeSkill]);

  const selectSkillCategory = useCallback((cat) => {
    setSkillCat(cat);
    if (cat === 'All') {
      setActiveSkillName('Django REST Framework');
      track('skill_proof_view', { skill: 'Django REST Framework', filter_tab: cat });
      return;
    }
    const firstMatch = SKILLS_DATA.find((s) => s.cat === cat);
    setActiveSkillName(firstMatch ? firstMatch.name : null);
    if (firstMatch) track('skill_proof_view', { skill: firstMatch.name, filter_tab: cat });
  }, []);

  const selectSkill = useCallback((skill) => {
    setActiveSkillName(skill.name);
    track('skill_proof_view', { skill: skill.name, filter_tab: skillCat });
  }, [skillCat]);

  const selectCredentialPreset = useCallback((preset) => {
    const next = activePreset === preset ? '' : preset;
    setActiveBrand('');
    setShowAllCredentials(false);
    setActivePreset(next);
    track('credential_filter', { filter_type: 'role_preset', value: next || 'cleared' });
  }, [activePreset]);

  const currentTrackObj = CREDENTIAL_TRACKS.find((t) => t.id === activeTrack) || CREDENTIAL_TRACKS[0];
  const guidedTrackIds = ['highlights', 'cloud-security', 'ai-coding', 'business-analytics', 'beyond-tech'];
  const exploredCount = guidedTrackIds.filter((id) => visitedTracks.has(id)).length;
  const currentTrackIndex = CREDENTIAL_TRACKS.findIndex((t) => t.id === activeTrack);
  const prevTrack = currentTrackIndex > 0 ? CREDENTIAL_TRACKS[currentTrackIndex - 1] : null;
  const nextTrack = currentTrackIndex >= 0 && currentTrackIndex < CREDENTIAL_TRACKS.length - 1
    ? CREDENTIAL_TRACKS[currentTrackIndex + 1]
    : CREDENTIAL_TRACKS[0];

  useEffect(() => {
    if (recordOncePerSession(`ayan-credential-track-view-${activeTrack}`)) {
      track('credential_track_view', { track: activeTrack, tracks_viewed: exploredCount });
    }
  }, [activeTrack, exploredCount]);

  const visibleCredentials = useMemo(() => {
    if (activeBrand) return credentials.filter((c) => c.brand === activeBrand);
    if (activePreset === 'swe') return credentials.filter((c) => ['AWS Academy Graduate - Cloud Architecting', 'Python Essentials 2', 'Claude Code 101'].includes(c.title));
    if (activePreset === 'ai') return credentials.filter((c) => ['Claude Code 101', 'Claude 101', 'Generative AI with Microsoft 365 and Copilot', 'Software Testing with AI Bootcamp'].includes(c.title));
    if (activeTrack === 'highlights') return credentials.filter((c) => c.featured);
    return credentials.filter((c) => c.track === activeTrack);
  }, [activeBrand, activePreset, activeTrack]);

  const credentialKinds = useMemo(() => ({
    professional: credentials.filter((credential) => credential.type === 'professional').length,
    courses: credentials.filter((credential) => credential.type === 'course').length,
    experience: credentials.filter((credential) => credential.type === 'experience').length,
  }), []);
  const allCredentialGroups = useMemo(
    () => CREDENTIAL_TRACKS.filter((track) => track.id !== 'highlights').map((track) => ({
      track,
      items: credentials.filter((credential) => credential.track === track.id),
    })),
    [],
  );

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#home" aria-label="Ayan Bhatia, back to top" onClick={() => track('nav_click', { target: 'home', source: 'brand' })}>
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
          <div className="header-quick-actions">
            <span className="mobile-status">Reading <strong>{NAV.find(([id]) => id === activeSection)?.[1] || 'Top'}</strong></span>
            <a className="mobile-contact" href="#contact" onClick={() => { track('nav_click', { target: 'contact', source: 'mobile_header' }); closeMenu(); }}>Contact <ArrowUpRight size={14} /></a>
            <button className="menu-toggle" onClick={() => setMenuOpen((o) => !o)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="primary-nav">
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
          <nav id="primary-nav" aria-label="Primary" className={menuOpen ? 'open' : ''}>
            {NAV.map(([id, label]) => (
              <a key={id} href={'#' + id} className={activeSection === id ? 'active' : ''} aria-current={activeSection === id ? 'location' : undefined} onClick={() => { track('nav_click', { target: id, source: 'primary_nav' }); closeMenu(); }}>
                {label}
                {id === 'credentials' && <span className="nav-count">{credentials.length}</span>}
              </a>
            ))}
            <button className="theme-toggle" onClick={toggleTheme} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} title={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
              {dark ? <Sun size={16} /> : <Moon size={16} />}<span>{dark ? 'Light' : 'Dark'}</span>
            </button>
            <a className="nav-contact" href="#contact" onClick={() => { track('nav_click', { target: 'contact', source: 'primary_nav' }); closeMenu(); }}>Let’s talk <ArrowUpRight size={15} /></a>
          </nav>
        </div>
        <div className="scroll-progress" ref={scrollProgressRef} aria-hidden="true" />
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
              <a className="button dark" href="#work" onClick={() => { track('hero_cta_click', { which: 'builds' }); track('cta_click', { name: 'see_builds', section: 'hero' }); }}>See the builds <ArrowDownRight size={17} /></a>
              <a
                className="text-link"
                href="/Ayan-Bhatia-Resume.pdf"
                download
                onClick={() => { track('hero_cta_click', { which: 'resume' }); track('resume_download'); showToast('Downloading resume…'); }}
              >
                Download resume <Download size={15} />
              </a>
            </div>
            <div className="hero-proof" aria-label="Quick portfolio highlights">
              <a className="proof-pill" href="#credentials" onClick={() => track('nav_click', { target: 'credentials', source: 'hero_proof' })}>
                <strong>{credentials.length} Credentials</strong>
                <ArrowRight size={14} aria-hidden="true" />
              </a>
              <a className="proof-pill" href="#work" onClick={() => track('nav_click', { target: 'work', source: 'hero_proof' })}>
                <strong>{projects.length} Shipped Builds</strong>
                <ArrowRight size={14} aria-hidden="true" />
              </a>
              <a className="proof-pill" href="#experience" onClick={() => track('nav_click', { target: 'experience', source: 'hero_proof' })}>
                <strong>Prodinit Intern</strong>
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="hero-art">
            <div className="art-grid" aria-hidden="true" />
            <HeroAsk />
          </div>
        </section>

        <section className="ticker" aria-label="Selected technologies">
          <div>{TICKER.map((t) => <span key={t}>{t}<b aria-hidden="true">✳</b></span>)}<div className="ticker-duplicate" aria-hidden="true">{TICKER.map((t) => <span key={t}>{t}<b>✳</b></span>)}</div></div>
        </section>

        <section className="section wrap reveal-section" id="work" data-reveal>
          <div className="section-head">
            <div><div className="eyebrow">SELECTED BUILDS</div><h2>Curiosity, <em>in practice.</em></h2></div>
            <p>A few projects where I’ve been learning by building, from intelligent applications to machine learning systems.</p>
          </div>
          <div className="project-grid">
            {shown.map((p) => (
              <article className={'project ' + p.tone} key={p.n}>
                <a className="project-hit-area" href={'/work/' + p.slug + '/'} aria-label={'Open case study: ' + p.title} onClick={() => track('case_study_open', { project: p.slug, source: 'project_card' })} />
                <div className={'project-visual' + (p.image ? ' has-image' : '') + (p.visualType === 'srgan' ? ' srgan-visual' : '')}>
                  <ProjectVisual project={p} srSplit={srSplit} onSrMove={handleSrMove} onSrKeyDown={handleSrKeyDown} />
                  <span className="project-arrow" aria-hidden="true"><ArrowUpRight /></span>
                </div>
                <div className="project-body">
                  <div className="project-result">{p.result}</div>
                  <h3>{p.title}</h3>
                  <p className="project-problem">{p.problemLine}</p>
                  <p className="project-description">{p.desc}</p>
                  <div className="project-tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
                  <div className="project-foot">
                    <a className="project-open" href={'/work/' + p.slug + '/'} onClick={() => track('case_study_open', { project: p.slug, source: 'project_button' })}>View case study <ArrowRight size={15} /></a>
                    {p.repo && <a className="project-code" href={p.repo} target="_blank" rel="noopener noreferrer" aria-label={'Code for ' + p.title + ' (opens in a new tab)'} onClick={() => track('outbound_click', { destination: 'github_project' })}>Code ↗</a>}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="work-note">
            <span className="note-mark">✳</span>
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" onClick={() => track('outbound_click', { destination: 'github_profile' })}>Want the code? Everything is on GitHub <ArrowUpRight size={15} /></a>
          </div>
          <div className="section-next"><a className="inline-link" href="#about" onClick={() => track('nav_click', { target: 'about', source: 'section_handoff' })}>Curious who’s behind these builds? ↓ <ArrowDown size={15} /></a></div>
        </section>

        <section className="about-band reveal-section" id="about" data-reveal>
          <div className="wrap">
            <div className="about-layout">
              <div className="about-copy">
                <div className="eyebrow">A LITTLE ABOUT ME</div>
                <h2>Engineer by training.<br /><em>Builder by nature.</em></h2>
                <p>I studied Computer Science at KIIT and like building dependable software and intelligent tools. I enjoy moving between the details (APIs, data, model behavior) and the bigger question: how can technology make a real task easier?</p>
                <p>My work so far spans backend systems, AI-assisted products, and deep learning experiments.</p>
                <div className="quick-facts" aria-label="A few facts">
                  <span>B.Tech, Computer Science · KIIT</span>
                  <span>Prodinit intern</span>
                  <span>AI trainer · 500+ samples</span>
                </div>
                <div className="build-chips" aria-label="Build, learn, ship">
                  <span>BUILD</span><span>LEARN</span><span>SHIP</span>
                </div>
              </div>
              <div className="about-side">
                <div className="about-photo">
                  <img src="/images/ayan-bhatia.jpg" alt="Ayan Bhatia in a navy suit and glasses, standing outdoors." width="720" height="900" loading="lazy" />
                </div>
              </div>
            </div>
            <div className="section-next"><a className="inline-link" href="#skills" onClick={() => track('nav_click', { target: 'skills', source: 'section_handoff' })}>Here’s the stack behind those builds ↓ <ArrowDown size={15} /></a></div>
          </div>
        </section>

        <section className="section wrap reveal-section" id="skills" data-reveal onKeyDown={(e) => { if (e.key === 'Escape') setActiveSkillName(null); }}>
          <div className="section-head">
            <div><div className="eyebrow">SKILLS · CROSS-LINKED PROOF</div><h2>Skills, <em>in context.</em></h2></div>
            <p>Tap any skill to see where I used it.</p>
          </div>
          <div className="skills-head">
            <span className="skills-label">{SKILLS_DATA.length} SKILLS</span>
            <div className="skill-tabs" role="group" aria-label="Filter skills by category">
              {SKILL_CATEGORIES.map((cat) => (
                <button key={cat} type="button" className={'skill-tab' + (skillCat === cat ? ' active' : '')} onClick={() => selectSkillCategory(cat)} aria-pressed={skillCat === cat}>
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="skill-groups">
            {(skillCat === 'All' ? SKILL_CATEGORIES.filter((cat) => cat !== 'All') : [skillCat]).map((cat) => {
              const groupSkills = shownSkills.filter((skill) => skill.cat === cat);
              if (!groupSkills.length) return null;
              return (
                <div className="skill-group" key={cat}>
                  <h3>{cat}</h3>
                  <div className="skill-cloud">
                    {groupSkills.map((skill) => (
                <button key={skill.name} type="button" className={'skill-pill' + (activeSkillName === skill.name ? ' active' : '')} onClick={() => selectSkill(skill)} aria-pressed={activeSkillName === skill.name}>
                        {skill.name}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="skill-peek" aria-live="polite" aria-atomic="true">
            {activeSkill ? (
              <div className="skill-peek-copy">
                <div className="skill-peek-head"><strong>{activeSkill.name}</strong><span>{activeSkill.where}</span></div>
                <p>{activeSkill.proof}</p>
                <div className="skill-proof-links">
                  {activeSkillProjectIndices.map((index) => {
                    const project = projects[index];
                    return <a className="skill-proof-link" key={project.slug} href={'/work/' + project.slug + '/'} onClick={() => track('case_study_open', { project: project.slug, source: 'skill_proof' })}>Project · {project.title} <ArrowUpRight size={14} /></a>;
                  })}
                  {(EXPERIENCE_SKILL_TARGETS[activeSkill.name] || (activeSkill.href === '#experience' ? ['education-btech', 'KIIT education'] : null)) && (() => {
                    const [targetId, targetLabel] = EXPERIENCE_SKILL_TARGETS[activeSkill.name] || ['education-btech', 'KIIT education'];
                    return <a className="skill-proof-link" href={'#' + targetId} onClick={(e) => { track('nav_click', { target: 'experience', source: 'skill_proof' }); followSkillProof(e, targetId); }}>Experience · {targetLabel} <ArrowUpRight size={14} /></a>;
                  })()}
                  {activeSkill.href === '#work' && <a className="skill-proof-link" href="#work" onClick={(e) => { track('nav_click', { target: 'work', source: 'skill_proof' }); followSkillProof(e, 'work'); }}>Portfolio · selected builds <ArrowUpRight size={14} /></a>}
                  {activeSkill.trackId && <a className="skill-proof-link" href="#credentials" onClick={(e) => { track('nav_click', { target: 'credentials', source: 'skill_proof' }); followSkillProof(e, 'credentials', activeSkill.trackId); }}>Credentials · {CREDENTIAL_TRACKS.find((track) => track.id === activeSkill.trackId)?.title} <ArrowUpRight size={14} /></a>}
                </div>
              </div>
            ) : (
              <div className="skill-peek-copy"><div className="skill-peek-head"><strong>Choose a skill</strong><span>Keyboard: focus a skill and press Enter · Esc clears</span></div><p>The proof links show related projects, experience, and credentials when available.</p></div>
            )}
          </div>
          <div className="section-next"><a className="inline-link" href="#experience" onClick={() => track('nav_click', { target: 'experience', source: 'section_handoff' })}>See where I used these in the real world ↓ <ArrowDown size={15} /></a></div>
        </section>

        <section className="section wrap reveal-section" id="education" data-reveal>
          <div className="section-head">
            <div><div className="eyebrow">EDUCATION</div><h2>What I’ve <em>studied.</em></h2></div>
            <p>Computer science foundations and advanced computing.</p>
          </div>
          <div className="timeline">
            <div className="timeline-row education-row education-row-featured" id="education-advanced">
              <div className="timeline-date">Sep 2026 - Feb 2027</div><div className="timeline-dot" />
              <div className="timeline-content">
                <div className="timeline-title"><div><span className="overline">C-DAC · ADVANCED STUDIES</span><h3>Advanced Computing</h3></div><GraduationCap /></div>
              </div>
            </div>
            <div className="timeline-row education-row" id="education-btech">
              <div className="timeline-date">2022 - 2026</div><div className="timeline-dot" />
              <div className="timeline-content">
                <div className="timeline-title"><div><span className="overline">KIIT · BHUBANESWAR, INDIA</span><h3>B.Tech, Computer Science</h3></div><GraduationCap /></div>
                <p>Kalinga Institute of Industrial Technology · B.Tech in Computer Science.</p>
                <div className="education-metrics"><span>CGPA <strong>7.5</strong></span></div>
              </div>
            </div>
            <div className="timeline-row education-row" id="education-school">
              <div className="timeline-date">School</div><div className="timeline-dot" />
              <div className="timeline-content">
                <div className="timeline-title"><div><span className="overline">EARLIER EDUCATION</span><h3>School grades</h3></div><GraduationCap /></div>
                <div className="education-records" aria-label="School grades">
                  <div><span>CLASS XII · CBSE</span><strong>Siddhartha Public School</strong><small>2022 · 78%</small></div>
                  <div><span>CLASS X · CBSE</span><strong>O.P. Jindal Modern School</strong><small>2020 · 93%</small></div>
                </div>
              </div>
            </div>
          </div>
          <div className="section-next"><a className="inline-link" href="#experience" onClick={() => track('nav_click', { target: 'experience', source: 'section_handoff' })}>Next: professional experience <ArrowDown size={15} /></a></div>
        </section>

        <section className="section wrap reveal-section" id="experience" data-reveal>
          <div className="section-head">
            <div><div className="eyebrow">EXPERIENCE</div><h2>Work in <em>practice.</em></h2></div>
            <p>Software engineering and freelance AI training.</p>
          </div>
          <div className="timeline">
            <div className="timeline-row timeline-featured">
              <div className="timeline-date">Dec 2025 - Feb 2026</div><div className="timeline-dot" />
              <div className="timeline-content">
                <div className="timeline-title"><div><span className="overline">PRODINIT · DELHI, INDIA</span><h3>Software Engineer Intern</h3></div><BriefcaseBusiness /></div>
                <p className="role-summary">Built secure, tenant-isolated backend services for the AI Circle platform.</p>
                <ul className="experience-bullets">
                  <li id="experience-apis"><strong>15+ secure REST APIs</strong> with JWT authentication, OTP password reset, and role-based access across 3 user tiers.</li>
                  <li id="experience-modules"><strong>4 tenant-isolated backend modules</strong> for auth, organizations, jobs, and emails, using Django REST Framework and PostgreSQL.</li>
                  <li id="experience-async">Celery / Redis asynchronous email and AWS S3 media storage; every endpoint validated with Postman regression suites.</li>
                </ul>
                <div className="timeline-foot">
                  <div className="mini-tags"><span>Backend APIs</span><span>PostgreSQL</span><span>Async tasks</span><span>AWS</span><span>Postman testing</span></div>
                  <a className="timeline-proof" href={INTERNSHIP_CERT} target="_blank" rel="noopener noreferrer" onClick={() => { track('certificate_open', { credential: 'Software Engineer Intern', type: 'pdf' }); track('outbound_click', { destination: 'certificate_pdf' }); }}>
                    View internship certificate <ArrowUpRight size={14} />
                  </a>
                </div>
                <a className="experience-cross-link" href="/work/resume-analyzer-ai/" onClick={() => track('case_study_open', { project: 'resume-analyzer-ai', source: 'experience' })}>Related build: Resume Analyzer AI <ArrowUpRight size={14} /></a>
              </div>
            </div>
            <div className="timeline-row" id="experience-remotasks">
              <div className="timeline-date">2024</div><div className="timeline-dot" />
              <div className="timeline-content">
                <div className="timeline-title"><div><span className="overline">REMOTASKS · REMOTE</span><h3>Freelance AI Trainer</h3></div><BrainCircuit /></div>
                <p>Annotated <strong>500+ NLP and computer vision samples</strong>, giving structured quality feedback that supported iterative model training.</p>
                <div className="mini-tags"><span>Data annotation</span><span>NLP</span><span>Computer vision</span></div>
              </div>
            </div>
          </div>
          <div className="section-next"><a className="inline-link" href="#credentials" onClick={() => track('nav_click', { target: 'credentials', source: 'section_handoff' })}>Explore credentials across cloud, security, AI and analytics <ArrowRight size={15} /></a></div>
        </section>

        {TESTIMONIAL?.quote && (
          <blockquote className="testimonial-slot">
            <p>“{TESTIMONIAL.quote}”</p><footer>{TESTIMONIAL.name} · {TESTIMONIAL.role}</footer>
            {TESTIMONIAL.link && <a href={TESTIMONIAL.link} target="_blank" rel="noopener noreferrer">Source <ArrowUpRight size={14} /></a>}
          </blockquote>
        )}

        <div className="mid-cta wrap" aria-label="Contact Ayan">
          <strong>Like what you see?</strong>
          <div><a href={'mailto:' + EMAIL} onClick={() => { track('cta_click', { name: 'email', section: 'experience' }); track('contact_start', { method: 'mailto' }); }}>Email <ArrowUpRight size={14} /></a><a href={LINKEDIN} target="_blank" rel="noopener noreferrer" onClick={() => track('outbound_click', { destination: 'linkedin' })}>LinkedIn <ArrowUpRight size={14} /></a></div>
        </div>

        <section className="credential-section reveal-section" id="credentials" data-reveal>
          <div className="wrap">
            <div className="section-head">
              <div><div className="eyebrow">COURSES, CERTIFICATIONS &amp; EXPERIENCE</div><h2>{credentials.length} credentials</h2></div>
              <p>{credentialKinds.professional} professional certifications · {credentialKinds.courses} further courses{credentialKinds.experience ? ` · ${credentialKinds.experience} internship certificate` : ''}. Browse the five tracks or open the complete grouped list.</p>
            </div>
            <div className="credential-stats">
              <div><strong>{credentials.length}</strong><span>CREDENTIALS</span></div>
              <div><strong>{String(credentialAreas).padStart(2, '0')}</strong><span>LEARNING AREAS</span></div>
              <div><strong>{exploredCount}/{guidedTrackIds.length}</strong><span aria-live="polite">TRACKS VIEWED</span></div>
              <div className="credential-legend"><Award aria-hidden="true" /><span>Open a certificate PDF when available.</span></div>
            </div>

            <div className="credential-controls" aria-label="Credential shortcuts">
              <div className="credential-presets">
                <button type="button" className={'preset-chip' + (activePreset === 'swe' ? ' active' : '')} aria-pressed={activePreset === 'swe'} onClick={() => selectCredentialPreset('swe')}>For backend/SWE roles</button>
                <button type="button" className={'preset-chip' + (activePreset === 'ai' ? ' active' : '')} aria-pressed={activePreset === 'ai'} onClick={() => selectCredentialPreset('ai')}>For AI roles</button>
              </div>
              <button type="button" className="view-all-toggle" aria-expanded={showAllCredentials} aria-controls="credential-results" onClick={() => { const next = !showAllCredentials; setShowAllCredentials(next); if (next) { setActiveBrand(''); setActivePreset(''); track('credential_view_all', { credential_count: credentials.length }); } }}>
                {showAllCredentials ? 'Show Top Highlights' : `View all ${credentials.length}`}
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>

            <div className="issuer-strip" role="group" aria-label="Filter credentials by organization">
              <span className="issuer-label">BY ISSUER</span>
              {ISSUER_CHIPS.map((brand) => (
                <button
                  key={brand}
                  type="button"
                  className={'issuer-chip' + (activeBrand === brand ? ' active' : '')}
                  onClick={() => { toggleBrand(brand); track('credential_filter', { filter_type: 'issuer', value: activeBrand === brand ? 'cleared' : brand }); }}
                  aria-pressed={activeBrand === brand}
                >
                  <span>{brand}</span>
                  <small>{brandCounts[brand] || 0}</small>
                </button>
              ))}
              {activeBrand && (
                <button type="button" className="issuer-clear" onClick={() => { setActiveBrand(''); track('credential_filter', { filter_type: 'issuer', value: 'cleared' }); }}>
                  Reset filter <X size={13} />
                </button>
              )}
            </div>

            <div id="credential-results">
            {showAllCredentials ? (
              <div className="all-credentials" aria-label="All credentials grouped by track">
                {allCredentialGroups.map(({ track, items }) => {
                  const groupItems = activeBrand ? items.filter((credential) => credential.brand === activeBrand) : items;
                  if (!groupItems.length) return null;
                  return (
                    <section className="all-credential-group" key={track.id}>
                      <div className="all-credential-heading"><span>{track.num}</span><h3>{track.title}</h3><small>{groupItems.length} credentials</small></div>
                      <div className="credential-list">{groupItems.map((credential) => <CredentialItem key={credential.title} credential={credential} />)}</div>
                    </section>
                  );
                })}
              </div>
            ) : <div className="credential-explorer">
              <aside className="track-pane" role="tablist" aria-label="Credential tracks">
                {CREDENTIAL_TRACKS.map((track, idx) => {
                  const isSelected = activeTrack === track.id;
                  const isVisited = visitedTracks.has(track.id);
                  return (
                    <button
                      key={track.id}
                      type="button"
                      role="tab"
                      id={'credential-track-' + track.id}
                      aria-selected={isSelected}
                      aria-controls="credential-panel"
                      tabIndex={isSelected ? 0 : -1}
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

              <div className="credential-feed" id="credential-panel" role="tabpanel" aria-labelledby={activeBrand || activePreset ? 'credential-panel-title' : 'credential-track-' + activeTrack}>
                <div className="feed-head">
                  <div>
                    <div className="feed-kicker">
                      {activePreset ? `ROLE PRESET · ${activePreset === 'swe' ? 'BACKEND / SWE' : 'AI'}` : activeBrand ? `ISSUER FILTER · ${activeBrand.toUpperCase()}` : `TRACK ${currentTrackObj.num} · ${currentTrackObj.subtitle}`}
                    </div>
                    <h3 id="credential-panel-title">{activePreset ? (activePreset === 'swe' ? 'Backend / SWE picks' : 'AI role picks') : activeBrand ? `${activeBrand} Credentials` : currentTrackObj.title}</h3>
                    <p className="feed-takeaway">
                      {activePreset === 'swe'
                        ? 'AWS Cloud Architecting, Python Essentials 2, and Claude Code 101: cloud architecture, Python, and a current coding assistant workflow.'
                        : activePreset === 'ai'
                          ? 'Claude Code 101, Claude 101, Generative AI with Microsoft 365 and Copilot, and Software Testing with AI Bootcamp: LLM tools, generative AI, and AI-assisted testing.'
                          : activeBrand
                        ? `Showing all ${visibleCredentials.length} credential${visibleCredentials.length === 1 ? '' : 's'} from ${activeBrand}.`
                        : currentTrackObj.takeaway}
                    </p>
                  </div>
                  <span className="feed-badge">{visibleCredentials.length} of {credentials.length}</span>
                </div>

                <div className="credential-list">
                  {visibleCredentials.map((credential) => <CredentialItem key={credential.title} credential={credential} />)}
                </div>

                <div className="feed-stepper">
                  {activeBrand || activePreset ? (
                    <>
                      <button type="button" className="step-btn" onClick={() => { setActiveBrand(''); setActivePreset(''); }}>
                        <ArrowLeft size={14} /> Back to {currentTrackObj.title}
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
            </div>}
            </div>
            <div className="section-next"><a className="inline-link" href="#contact" onClick={() => track('nav_click', { target: 'contact', source: 'section_handoff' })}>Seen enough proof? Let’s talk → <ArrowDown size={15} /></a></div>
          </div>
        </section>

        <section className="contact-section reveal-section" id="contact" data-reveal>
          <div className="wrap contact-shell">
            <div className="contact-intro">
              <div className="eyebrow">HAVE SOMETHING IN MIND?</div>
              <h2>Let’s make<br /><em>something matter.</em></h2>
              <p>Open to software engineering, AI/ML, and early-career opportunities. If you’re building something interesting, I’d be glad to hear about it.</p>
            </div>
            <div className="contact-wrap">
              <form className="contact-form" onSubmit={handleContactSubmit}>
                <label htmlFor="contact-name">Your name</label>
                <input id="contact-name" name="name" type="text" autoComplete="name" placeholder="Your name" required />
                <label htmlFor="contact-email">Email address</label>
                <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
                <label htmlFor="contact-message">Your message</label>
                <textarea id="contact-message" name="message" rows="4" placeholder="Tell me what you’re working on…" required />
                <button className="contact-submit" type="submit">Send message <Send size={17} aria-hidden="true" /></button>
                <small>Opens a message in your email app. The site does not store your message.</small>
              </form>
              <aside className="contact-aside" aria-label="Other ways to contact Ayan">
                <button className="contact-info-card" type="button" onClick={() => { navigator.clipboard.writeText(EMAIL); setCopiedKey('contact-email'); setToast('Email copied'); window.setTimeout(() => { setCopiedKey(''); setToast(''); }, 1800); track('contact_copy', { method: 'email' }); }} aria-label="Copy email address">
                  <span className="contact-icon"><Mail size={22} aria-hidden="true" /></span>
                  <strong>{copiedKey === 'contact-email' ? 'Email copied' : 'Email me'}</strong>
                  <span>{EMAIL}</span>
                </button>
                <button className="contact-info-card" type="button" onClick={() => { navigator.clipboard.writeText(PHONE); setCopiedKey('contact-phone'); setToast('Phone number copied'); window.setTimeout(() => { setCopiedKey(''); setToast(''); }, 1800); track('contact_copy', { method: 'phone' }); }} aria-label="Copy phone number">
                  <span className="contact-icon"><PhoneCall size={22} aria-hidden="true" /></span>
                  <strong>{copiedKey === 'contact-phone' ? 'Phone copied' : 'Phone'}</strong>
                  <span>{PHONE}</span>
                </button>
                <div className="contact-social-block">
                  <h3>Connect with me</h3>
                  <div className="contact-socials">
                    <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" onClick={() => track('outbound_click', { destination: 'linkedin', source: 'contact' })}><Linkedin size={19} /></a>
                    <a href={GITHUB} target="_blank" rel="noopener noreferrer" aria-label="GitHub" onClick={() => track('outbound_click', { destination: 'github_profile', source: 'contact' })}><Github size={19} /></a>
                    <a href="/Ayan-Bhatia-Resume.pdf" download aria-label="Download resume" onClick={() => { track('resume_download'); track('outbound_click', { destination: 'resume_pdf' }); }}><Download size={18} /></a>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <a className="brand" href="#home" aria-label="Back to top">AB<span>.</span></a>
        <span>Designed for curiosity. Built to keep growing.</span>
        <span className="footer-year">AYAN BHATIA · 2026</span>
      </footer>

      {showBackToTop && (
        <a className="back-to-top" href="#home" aria-label="Back to top" title="Back to top" onClick={() => track('nav_click', { target: 'home', source: 'back_to_top' })}>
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
