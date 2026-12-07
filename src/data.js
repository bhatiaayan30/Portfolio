// All editable site content lives here. Edit this file, not the components.
import { BrainCircuit, Layers, Sparkles } from 'lucide-react';

export const GITHUB = 'https://github.com/bhatiaayan30';
export const LINKEDIN = 'https://linkedin.com/in/bhatiaayan30';
export const EMAIL = 'Bhatiaayan30@gmail.com';
export const CERT_FOLDER = 'https://drive.google.com/drive/folders/1o4eNbciFXJcDEMFm48yROsI_vHNxtV7L?usp=sharing';
const driveFile = (id) => `https://drive.google.com/file/d/${id}/view?usp=sharing`;
export const INTERNSHIP_CERT = driveFile('1tBHYd_puYU6IulE9uFtbO4vMlZas9dst');

// Project preview assets live in public/projects/ and are referenced by each project below.
export const projects = [
  {
    n: '01',
    slug: 'resume-analyzer-ai',
    title: 'Resume Analyzer AI',
    image: '/projects/resume-analyzer-preview.svg',
    imageAlt: 'Resume Analyzer interface showing an example candidate review.',
    relatedCredentials: ['Claude Code 101', 'Claude 101'],
    problemLine: 'Hiring teams drown in resumes.',
    category: 'AI · Full-stack',
    tags: ['Python', 'Django', 'LLMs', 'GCP'],
    desc: 'Reached 90%+ ATS match accuracy and cut manual review by 40%. The Django and Groq-hosted Llama workflow compares resumes with job descriptions to help teams review candidates faster.',
    result: '90%+ ATS match accuracy · 40% faster review',
    icon: BrainCircuit,
    visualType: 'ats',
    tone: 'lavender',
    repo: 'https://github.com/bhatiaayan30/Resume_Analyzer',
    demo: 'https://best-resume-analyzer.vercel.app',
    details: {
      overview: 'An AI-assisted recruiting toolkit that compares a resume with a job description, surfaces fit signals, and streamlines candidate review.',
      problem: 'Manually comparing many resumes against a role is repetitive and makes it hard to apply a consistent evaluation rubric.',
      approach: 'Built a Django application that calls Groq-hosted Llama models to score resumes against a job description, with asynchronous profile parsing supporting the evaluation workflow.',
      contribution: 'Designed and built the analyzer, the job-description matching flow, the profile-parsing workflow, and supporting features: a 9-step resume wizard with 10 templates, a mock-interview simulator, OTP verification, and subscription payments.',
      pipeline: [
        { step: '01', title: 'Resume Intake', tech: 'Candidate Inputs', detail: 'Collects resume and job-description inputs for a consistent evaluation workflow.' },
        { step: '02', title: 'Async Scraper', tech: '95% Parse Rate', detail: 'Concurrently ingests and structures 100+ candidate profiles without blocking.' },
        { step: '03', title: 'Django + Groq Llama', tech: '90%+ ATS Match', detail: 'Scores resume keywords, experience, and fit signals against job descriptions.' },
        { step: '04', title: 'Hiring Toolkit', tech: '99.9% Uptime', detail: 'Delivers ranked shortlists, a 9-step resume wizard, and mock-interview prep.' },
      ],
      results: [
        'Reached 90%+ ATS match accuracy when scoring resumes against job descriptions.',
        'Cut manual review time by 40%.',
        'Processes and ranks 100+ candidate profiles with a 95% data-parsing success rate.',
        'Operated the full-stack workflow (including a 9-step wizard and subscription payments) at 99.9% reliability.',
      ],
      stack: 'Python · Django · Groq Llama · Google Cloud',
    },
  },
  {
    n: '02',
    slug: 'movie-recommendation-system',
    title: 'Movie Recommendation System',
    image: '/projects/movie-recommender-preview.svg',
    imageAlt: 'Movie recommendation interface showing a sample set of film suggestions.',
    relatedCredentials: ['Business Analytics for Decision Making'],
    problemLine: '100K ratings, one question: what should this user watch next?',
    category: 'Machine learning',
    tags: ['Python', 'Scikit-learn', 'Pandas'],
    desc: 'Generates personalized movie suggestions from MovieLens 100K ratings, combining user-based and content-based filtering with cosine similarity.',
    result: 'User- and content-based recommendations',
    icon: Sparkles,
    visualType: 'matrix',
    tone: 'mint',
    repo: 'https://github.com/bhatiaayan30/Movie_recommendation_system',
    details: {
      overview: 'A movie discovery prototype that recommends titles from patterns in user ratings and movie attributes.',
      problem: 'People often miss films they would enjoy; ratings can reveal similarities between viewers and titles.',
      approach: 'Used the MovieLens 100K ratings dataset to build user-item matrices and cosine similarity for collaborative filtering, then combined user-based recommendations with content signals.',
      contribution: 'Built the recommendation workflow, transformed the ratings data, and compared recommendation approaches through iterative tuning.',
      pipeline: [
        { step: '01', title: 'MovieLens 100K', tech: 'Ratings Dataset', detail: 'Loads and cleans user ratings, genres, and title metadata using Pandas.' },
        { step: '02', title: 'User-Item Matrix', tech: 'Feature Prep', detail: 'Builds normalized sparse interaction vectors across viewers and films.' },
        { step: '03', title: 'Cosine Similarity', tech: 'Hybrid Filtering', detail: 'Combines user-based collaborative neighbors with content-based similarity.' },
        { step: '04', title: 'Top-N Ranker', tech: 'Recommendations', detail: 'Outputs tailored movie suggestions ranked by predicted affinity.' },
      ],
      results: [
        'Generates personalized suggestions from rating patterns.',
        'Combines user-based and content-based filtering to improve recommendation relevance.',
        'Built on the MovieLens 100K ratings dataset.',
      ],
      stack: 'Python · Scikit-learn · Pandas · Cosine similarity',
    },
  },
  {
    n: '03',
    slug: 'super-resolution-gan',
    title: 'Super-Resolution GAN',
    imageBefore: '/projects/div2k-before.svg',
    imageAfter: '/projects/div2k-after.svg',
    relatedCredentials: [],
    problemLine: '4× resolution from a single low-res input.',
    category: 'Deep learning',
    tags: ['PyTorch', 'GANs', 'Computer vision'],
    desc: 'Produces 4× super-resolution outputs from DIV2K inputs using a residual GAN and perceptual loss to reconstruct sharper imagery.',
    result: '4× image super-resolution',
    icon: Layers,
    visualType: 'srgan',
    tone: 'peach',
    repo: 'https://github.com/bhatiaayan30/SR_GAN',
    details: {
      overview: 'A deep learning experiment that reconstructs a higher-resolution image from a lower-resolution input.',
      problem: 'Simple upscaling makes images larger without restoring convincing visual detail.',
      approach: 'Trained a Super-Resolution GAN on the 800-image DIV2K dataset, using residual blocks and perceptual loss to encourage visually coherent reconstruction.',
      contribution: 'Developed and trained the SRGAN model, then compared its output with bicubic interpolation.',
      pipeline: [
        { step: '01', title: 'DIV2K Dataset', tech: '800 Image Pairs', detail: 'Prepares aligned low-resolution inputs and high-resolution target patches.' },
        { step: '02', title: 'Generator Net', tech: 'Residual Blocks', detail: 'Extracts deep spatial features and upsamples via sub-pixel convolution.' },
        { step: '03', title: 'Perceptual Loss', tech: 'GAN + VGG Loss', detail: 'Balances adversarial realism with perceptual feature consistency.' },
        { step: '04', title: '4× Reconstruction', tech: 'Outperforms Bicubic', detail: 'Restores sharper textures and edges compared to bicubic interpolation.' },
      ],
      results: [
        'Produces 4× super-resolution outputs.',
        'Outperforms the bicubic interpolation baseline in visual fidelity.',
        'Explored perceptual loss and residual architecture for image reconstruction.',
      ],
      stack: 'Python · PyTorch · GANs · DIV2K · Perceptual loss',
    },
  },
];

// [title, issuer, date, group, featured, direct Drive file url (fallback), track, brand]
// Ordered by issuer recognition & credential importance (featured rows appear in Top Highlights).
const rows = [
  ['AWS Academy Graduate - Cloud Architecting', 'AWS Academy', '04 May 2025', 'Cloud', true, driveFile('1wwOZRo_XsbDK6Yywrx1aLfmfSVd7v3HK'), 'cloud-security', 'AWS'],
  ['CCNA: Introduction to Networks', 'Cisco Networking Academy · KiiT University', '03 Jun 2025', 'Networking', true, driveFile('1x9qE6--8aG7ie4eRnXOslBuOBHxIOyOI'), 'cloud-security', 'Cisco'],
  ['CCNA: Switching, Routing, and Wireless Essentials', 'Cisco Networking Academy · KiiT University', '04 Jun 2025', 'Networking', true, driveFile('1kWU-LcgB4eYtIV1NbIV0A1wXYxzccT7R'), 'cloud-security', 'Cisco'],
  ['Introduction to Cybersecurity', 'Cisco Networking Academy · KiiT University', '08 Jun 2025', 'Security', true, driveFile('1rXoJ91_lW34RJfX2lGTMnFH3yIw7t1w6'), 'cloud-security', 'Cisco'],
  ['Cloud Security Fundamentals: Apprentice', 'Palo Alto Networks', '15 Jul 2025', 'Security', true, driveFile('1M-Rr-mcfb4X8yU_NHLiSaCre_zCCXLH8'), 'cloud-security', 'Palo Alto'],
  ['Claude Code 101', 'Anthropic · Claude Academy', '21 Oct 2026', 'AI', true, '', 'ai-coding', 'Anthropic'],
  ['Claude 101', 'Anthropic · Claude Academy', '19 Oct 2026', 'AI', false, '', 'ai-coding', 'Anthropic'],
  ['Cybersecurity Fundamentals: Apprentice', 'Palo Alto Networks', '15 Jul 2025', 'Security', false, driveFile('1djqvgu8Sd1hwuJYS4joP5frmkKkaVFsj'), 'cloud-security', 'Palo Alto'],
  ['Network Security Fundamentals: Apprentice', 'Palo Alto Networks', '15 Jul 2025', 'Security', false, driveFile('1F-U1V3LVCFvAhmgvtjmlMQ-6VSesBb9m'), 'cloud-security', 'Palo Alto'],
  ['Security Operations Fundamentals: Apprentice', 'Palo Alto Networks', '15 Jul 2025', 'Security', false, driveFile('12D9oA1SBewuzrnaqLxBMUibIgxJNRUzO'), 'cloud-security', 'Palo Alto'],
  ['Python Essentials 2', 'Cisco Networking Academy', '10 Jun 2025', 'Python', false, driveFile('138Kz0bbPZIc3oCnsF8mwASba8EcFQokr'), 'ai-coding', 'Cisco'],
  ['Strategy and Game Theory for Management', 'IIM Ahmedabad · Coursera', '19 Mar 2025', 'Business', false, '', 'business-analytics', 'Top Universities'],
  ['Business Analytics for Decision Making', 'University of Colorado Boulder · Coursera', '19 Mar 2025', 'Analytics', false, '', 'business-analytics', 'Top Universities'],
  ['Entrepreneurship I: Laying the Foundation', 'University of Illinois Urbana-Champaign · Coursera', '09 Aug 2025', 'Business', false, '', 'business-analytics', 'Top Universities'],
  ['Entrepreneurship II: Preparing for Launch', 'University of Illinois Urbana-Champaign · Coursera', '24 Aug 2025', 'Business', false, '', 'business-analytics', 'Top Universities'],
  ['Software Testing with AI Bootcamp', 'Physics Wallah', '12 Jul 2026', 'Testing', false, driveFile('1CRjygGv0P0UXhGZrfBVAq_dOqyFoi7FG'), 'beyond-tech', 'Physics Wallah'],
  ['Generative AI with Microsoft 365 and Copilot', 'Physics Wallah', '12 Jul 2026', 'AI', false, driveFile('10BjlhzuCn_ZAYhQIiAOc-LAOkrItQYYf'), 'beyond-tech', 'Physics Wallah'],
  ['Basics of Data Analytics', 'Physics Wallah', '19 May 2026', 'Analytics', false, driveFile('14BA_58wYoygtFiMz2wbcFM14GRxlfIpW'), 'business-analytics', 'Physics Wallah'],
  ['A2_Spanish', 'Busuu', '02 Dec 2026', 'Language', false, driveFile('1FZxfkJ-Ieme2jDkR6owQrj_ADLzcuQIz'), 'beyond-tech', 'Busuu'],
  ['A1_Spanish', 'Busuu', '18 Sep 2025', 'Language', false, driveFile('1Zkn5clvsrhCIideInn691s3XbtbyB2lF'), 'beyond-tech', 'Busuu'],
  ['AI Tools & Claude Workshop', 'Be10x', '20 Oct 2026', 'AI', false, driveFile('11WmlSAJ2NdHwCnFuF8eQbI6NlWxBI6Nl'), 'beyond-tech', 'Be10x'],
  ['Software Engineer Intern', 'Prodinit Software Solutions', '23 Feb 2026', 'Experience', false, INTERNSHIP_CERT, 'ai-coding', 'Prodinit'],
];

export const credentials = rows
  .map(([title, issuer, date, group, featured, fileUrl, track, brand]) => ({
    title,
    issuer,
    date,
    fileUrl: fileUrl || '',
    group,
    featured: !!featured,
    track,
    brand,
    type: ['AWS', 'Cisco', 'Palo Alto', 'Anthropic'].includes(brand) ? 'professional' : brand === 'Prodinit' ? 'experience' : 'course',
  }))
  .sort((a, b) => Number(b.featured) - Number(a.featured));

export const TESTIMONIAL = null;

export const CREDENTIAL_TRACKS = [
  {
    id: 'highlights',
    num: '01',
    title: 'Top Highlights',
    subtitle: 'AWS · Cisco · Palo Alto · Anthropic',
    takeaway: 'Start here: flagship credentials from globally recognized cloud, networking, security, and AI leaders.',
  },
  {
    id: 'cloud-security',
    num: '02',
    title: 'Cloud, Networking & Security',
    subtitle: 'AWS · Cisco CCNA · Palo Alto Networks',
    takeaway: 'Cloud architecture, CCNA routing & switching, and enterprise cybersecurity fundamentals.',
  },
  {
    id: 'ai-coding',
    num: '03',
    title: 'AI & Software Engineering',
    subtitle: 'Anthropic · Cisco Python · Prodinit',
    takeaway: 'Claude learning, Python foundations, and a software engineering internship certificate.',
  },
  {
    id: 'business-analytics',
    num: '04',
    title: 'Business & Analytics',
    subtitle: 'IIM-A · UIUC · CU Boulder · Physics Wallah',
    takeaway: 'Strategic decision-making, business analytics, data foundations, and venture building.',
  },
  {
    id: 'beyond-tech',
    num: '05',
    title: 'Beyond Tech & Languages',
    subtitle: 'Busuu · Physics Wallah · Be10x',
    takeaway: 'Language and productivity courses alongside learning records from Physics Wallah and Be10x.',
  },
];

export const ISSUER_CHIPS = [
  'AWS',
  'Cisco',
  'Palo Alto',
  'Anthropic',
  'Top Universities',
  'Physics Wallah',
  'Busuu',
  'Be10x',
  'Prodinit',
];

export const SKILL_CATEGORIES = ['All', 'Backend', 'AI & Data', 'Cloud', 'Web & CS'];

export const SKILLS_DATA = [
  { name: 'C++', cat: 'Web & CS', where: 'KIIT B.Tech CS', proof: 'Object-oriented systems programming and algorithmic problem solving.', href: '#experience' },
  { name: 'Java', cat: 'Web & CS', where: 'Academic & Web Stack', proof: 'Core OOP foundations paired with Servlets and JSP server-side web apps.', href: '#experience' },
  { name: 'SQL', cat: 'Backend', where: 'Prodinit & Analytics', proof: 'Relational schema design, multi-table joins, aggregations, and query tuning.', href: '#experience' },
  { name: 'PostgreSQL', cat: 'Backend', where: 'Prodinit Intern', proof: 'Normalized multi-tenant schemas with strict data isolation across organizations and jobs.', href: '#experience' },
  { name: 'Python', cat: 'Backend', where: 'Prodinit & All 3 Projects', proof: 'Primary language across 4 Django backend modules, Groq Llama pipelines, Scikit-learn, and PyTorch.', projectIndices: [0, 1, 2] },
  { name: 'Django', cat: 'Backend', where: 'Prodinit & Resume Analyzer AI', proof: 'Built production recruiting toolkit and 4 modular backend services with ORM migrations.', projectIndex: 0 },
  { name: 'Django REST Framework', cat: 'Backend', where: 'Prodinit Intern', proof: 'Architected 15+ secure RESTful APIs with JWT auth, OTP reset, and 3-tier RBAC.', href: '#experience' },
  { name: 'JavaScript', cat: 'Web & CS', where: 'Resume Analyzer & Portfolio', proof: 'Interactive UI logic across the resume analyzer and this portfolio.', projectIndex: 0 },
  { name: 'React.js', cat: 'Web & CS', where: 'Portfolio Website', proof: 'Component architecture powering live scrollspy, case studies, and credential explorer.', href: '#work' },
  { name: 'Servlets', cat: 'Web & CS', where: 'Java Web Foundations', proof: 'Server-side HTTP request/response handling and session management.', href: '#experience' },
  { name: 'JSP', cat: 'Web & CS', where: 'Java Web Foundations', proof: 'Dynamic server-rendered views connected to Java servlet controllers.', href: '#experience' },
  { name: 'Data Structures & Algorithms', cat: 'Web & CS', where: 'KIIT B.Tech CS', proof: 'Algorithmic efficiency behind sparse similarity matrices and multi-tenant queries.', projectIndices: [0, 1], href: '#experience' },
  { name: 'AWS Cloud Architecting', cat: 'Cloud', where: 'AWS Academy & Prodinit', proof: '60-hour AWS Academy Graduate credential plus AWS S3 media storage at Prodinit.', trackId: 'cloud-security', href: '#credentials' },
  { name: 'Google Cloud', cat: 'Cloud', where: 'Resume Analyzer AI', proof: 'Cloud deployment and infrastructure for the AI-assisted hiring toolkit.', projectIndex: 0 },
  { name: 'Celery', cat: 'Backend', where: 'Prodinit Intern', proof: 'Asynchronous email dispatch and background task processing outside request cycles.', href: '#experience' },
  { name: 'Redis', cat: 'Backend', where: 'Prodinit Intern', proof: 'Message broker backing Celery async queues for dependable background delivery.', href: '#experience' },
  { name: 'Postman API Testing', cat: 'Backend', where: 'Prodinit Intern', proof: 'Validated every REST endpoint with structured regression test suites.', href: '#experience' },
  { name: 'Tableau', cat: 'AI & Data', where: 'Data Analytics', proof: 'Interactive KPI dashboards and visual exploration of structured datasets.', trackId: 'business-analytics', href: '#credentials' },
  { name: 'Power BI', cat: 'AI & Data', where: 'Business Analytics', proof: 'Business intelligence reporting, KPI tracking, and decision-making visuals.', trackId: 'business-analytics', href: '#credentials' },
  { name: 'Scikit-learn', cat: 'AI & Data', where: 'Movie Recommendation System', proof: 'Cosine similarity collaborative and content-based filtering on 100K MovieLens ratings.', projectIndex: 1 },
  { name: 'LLM Integration', cat: 'AI & Data', where: 'Resume Analyzer AI & Anthropic Certs', proof: 'Groq-hosted Llama scoring for 90%+ ATS match accuracy and Claude Code workflows.', projectIndex: 0, trackId: 'ai-coding' },
];

export const credentialAreas = new Set(credentials.map((c) => c.group)).size;

// Hero "request trace" (see HeroTrace.jsx): one span per area of work.
// from/to place each bar on the PLAN → BUILD → TEST → SHIP axis (0-100).
export const TRACE_SPANS = [
  { id: 'api', label: 'Backend', sub: 'Django REST · PostgreSQL', from: 0, to: 46, proof: '15+ secure REST APIs with JWT auth, OTP password reset and 3-tier role-based access, built during my Prodinit internship.', cta: 'See the internship', href: '#experience-apis' },
  { id: 'ai', label: 'Applied AI', sub: 'Groq Llama · Scikit-learn · PyTorch', from: 22, to: 74, proof: 'Resume Analyzer AI scores resumes against job descriptions, reaching 90%+ ATS match accuracy and cutting manual review by 40%.', cta: 'Open the case study', href: '/work/resume-analyzer-ai/' },
  { id: 'cloud', label: 'Cloud', sub: 'AWS · Cisco CCNA · Palo Alto', from: 48, to: 100, proof: 'AWS Academy Graduate in Cloud Architecting, plus Cisco CCNA coursework and Palo Alto Networks security certificates.', cta: 'Browse the credentials', href: '#credentials' },
  { id: 'qa', label: 'Testing', sub: 'Postman · Regression suites', from: 8, to: 100, proof: 'Every endpoint I built at Prodinit was validated with Postman regression suites, backed by a Software Testing with AI bootcamp.', cta: 'See how I test', href: '#experience-async' },
];
