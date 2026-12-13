// All editable site content lives here. Edit this file, not the components.
import { BrainCircuit, Layers, Sparkles } from 'lucide-react';

export const GITHUB = 'https://github.com/bhatiaayan30';
export const LINKEDIN = 'https://linkedin.com/in/bhatiaayan30';
export const EMAIL = 'Bhatiaayan30@gmail.com';
export const PHONE = '+91 8685091209';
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
    problemLine: 'Help hiring teams review candidates with more focus.',
    category: 'AI · Full-stack',
    tags: ['Python', 'Django', 'LLMs', 'GCP'],
    desc: 'Scores resumes against job descriptions with 90%+ ATS match accuracy and cuts manual review by 40%, using Django, Groq-hosted Llama, and Google Cloud.',
    result: '90%+ ATS match accuracy · 40% faster review',
    icon: BrainCircuit,
    visualType: 'ats',
    tone: 'lavender',
    repo: 'https://github.com/bhatiaayan30/Resume_Analyzer',
    demo: 'https://best-resume-analyzer.vercel.app',
    details: {
      overview: 'A recruiting workflow that scores resume and job-description fit, parses candidate profiles, and gives reviewers a faster starting point for shortlisting.',
      problem: 'Comparing a large set of resumes against each job description takes time and makes it difficult to apply the same review criteria consistently.',
      approach: 'The Django app sends resume and role details to Groq-hosted Llama for fit scoring. An asynchronous scraper structures candidate profiles, while the product adds tools for preparing and managing applications.',
      contribution: 'Built the matching flow and asynchronous profile scraper, then extended the product with a 9-step resume wizard, 10 templates, a mock-interview simulator, OTP verification, and subscription payments.',
      pipeline: [
        { step: '01', title: 'Resume intake', tech: 'Resume + job description', detail: 'Collects the candidate resume and role requirements for a side-by-side fit review.' },
        { step: '02', title: 'Profile parsing', tech: '95% parse success', detail: 'Processes and structures more than 100 candidate profiles asynchronously.' },
        { step: '03', title: 'Fit scoring', tech: '90%+ ATS match accuracy', detail: 'Uses Groq-hosted Llama through Django to compare skills and experience with the role.' },
        { step: '04', title: 'Hiring workflow', tech: '40% less manual review', detail: 'Presents ranked candidate signals alongside resume-building and interview-prep tools.' },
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
    problemLine: 'Turn viewing patterns into a useful next recommendation.',
    category: 'Machine learning',
    tags: ['Python', 'Scikit-learn', 'Pandas'],
    desc: 'Uses patterns across 100,000 MovieLens ratings to recommend films with user-based and content-based filtering.',
    result: 'User- and content-based recommendations',
    icon: Sparkles,
    visualType: 'matrix',
    tone: 'mint',
    repo: 'https://github.com/bhatiaayan30/Movie_recommendation_system',
    details: {
      overview: 'A movie discovery prototype that combines viewer-rating patterns with movie attributes to suggest films a person may enjoy next.',
      problem: 'A large catalogue offers little guidance on its own. Past ratings provide signals about which viewers and titles are alike.',
      approach: 'Prepared the MovieLens 100K ratings as a user-item matrix, calculated cosine similarity, and combined collaborative recommendations with content signals.',
      contribution: 'Built the recommendation workflow, prepared the ratings data, and compared user-based and content-based approaches through iterative tuning.',
      pipeline: [
        { step: '01', title: 'Ratings data', tech: 'MovieLens 100K', detail: 'Loads viewer ratings and title metadata, then prepares the data with Pandas.' },
        { step: '02', title: 'Viewer profiles', tech: 'User-item matrix', detail: 'Represents each viewer through the films and ratings in their history.' },
        { step: '03', title: 'Similarity signals', tech: 'Cosine similarity', detail: 'Finds related viewers and titles, then adds content-based signals.' },
        { step: '04', title: 'Recommendations', tech: 'Ranked suggestions', detail: 'Combines the signals to return personalized film suggestions.' },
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
    problemLine: 'Recover image detail while scaling an image up by 4×.',
    category: 'Deep learning',
    tags: ['PyTorch', 'GANs', 'Computer vision'],
    desc: 'Upscales DIV2K images by 4× with a residual GAN and perceptual loss, producing sharper results than bicubic interpolation.',
    result: '4× image super-resolution',
    icon: Layers,
    visualType: 'srgan',
    tone: 'peach',
    repo: 'https://github.com/bhatiaayan30/SR_GAN',
    details: {
      overview: 'A computer-vision experiment that reconstructs a 4× higher-resolution image from a low-resolution input.',
      problem: 'Standard resizing increases pixel count but often leaves edges and textures soft.',
      approach: 'Trained a residual Super-Resolution GAN on the 800-image DIV2K dataset. Adversarial and VGG perceptual losses encourage sharper, more coherent output.',
      contribution: 'Developed and trained the SRGAN, then compared its reconstructions with bicubic interpolation.',
      pipeline: [
        { step: '01', title: 'Training images', tech: 'DIV2K · 800 images', detail: 'Prepares low-resolution inputs and their high-resolution targets.' },
        { step: '02', title: 'Generator', tech: 'Residual blocks', detail: 'Learns spatial features and expands the input to 4× its resolution.' },
        { step: '03', title: 'Perceptual training', tech: 'Adversarial + VGG loss', detail: 'Balances realistic texture generation with perceptual similarity to the target.' },
        { step: '04', title: 'Reconstruction', tech: 'Compared with bicubic', detail: 'Produces sharper edges and textures than the bicubic interpolation baseline.' },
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
  ['AWS Academy Graduate - Cloud Architecting', 'AWS Academy', '04 May 2025', 'Cloud', true, 'https://www.credly.com/go/QNB76ChN', 'cloud-security', 'AWS'],
  ['CCNA: Introduction to Networks', 'Cisco Networking Academy · KiiT University', '03 Jun 2025', 'Networking', true, 'https://www.credly.com/badges/4b1627f2-66f7-4e7a-b9b6-b2fce7a9c8c3', 'cloud-security', 'Cisco'],
  ['CCNA: Switching, Routing, and Wireless Essentials', 'Cisco Networking Academy · KiiT University', '04 Jun 2025', 'Networking', true, 'https://www.credly.com/badges/cad046af-fe9c-42a2-8dff-d278fb17d03b', 'cloud-security', 'Cisco'],
  ['Introduction to Cybersecurity', 'Cisco Networking Academy · KiiT University', '08 Jun 2025', 'Security', true, driveFile('1rXoJ91_lW34RJfX2lGTMnFH3yIw7t1w6'), 'cloud-security', 'Cisco'],
  ['Cloud Security Fundamentals: Apprentice', 'Palo Alto Networks', '15 Jul 2025', 'Security', true, driveFile('1M-Rr-mcfb4X8yU_NHLiSaCre_zCCXLH8'), 'cloud-security', 'Palo Alto'],
  ['Claude Code 101', 'Anthropic · Claude Academy', '21 Oct 2026', 'AI', true, 'https://academy.claude.com/verify/9f225fb50d3ed5fc0183ef79d773b69b', 'ai-coding', 'Anthropic'],
  ['Claude 101', 'Anthropic · Claude Academy', '19 Oct 2026', 'AI', false, 'https://academy.claude.com/verify/70dd446d8f5d090fb4dee8c710879394', 'ai-coding', 'Anthropic'],
  ['Cybersecurity Fundamentals: Apprentice', 'Palo Alto Networks', '15 Jul 2025', 'Security', false, driveFile('1djqvgu8Sd1hwuJYS4joP5frmkKkaVFsj'), 'cloud-security', 'Palo Alto'],
  ['Network Security Fundamentals: Apprentice', 'Palo Alto Networks', '15 Jul 2025', 'Security', false, driveFile('1F-U1V3LVCFvAhmgvtjmlMQ-6VSesBb9m'), 'cloud-security', 'Palo Alto'],
  ['Security Operations Fundamentals: Apprentice', 'Palo Alto Networks', '15 Jul 2025', 'Security', false, driveFile('12D9oA1SBewuzrnaqLxBMUibIgxJNRUzO'), 'cloud-security', 'Palo Alto'],
  ['Python Essentials 2', 'Cisco Networking Academy', '10 Jun 2025', 'Python', false, 'https://www.credly.com/badges/6e9e6fab-91a1-4d36-85ad-2c79d139d970', 'ai-coding', 'Cisco'],
  ['Strategy and Game Theory for Management', 'IIM Ahmedabad · Coursera', '19 Mar 2025', 'Business', false, 'https://coursera.org/verify/F6X3G1TOZVQ7', 'business-analytics', 'Top Universities'],
  ['Business Analytics for Decision Making', 'University of Colorado Boulder · Coursera', '19 Mar 2025', 'Analytics', false, 'https://coursera.org/verify/DDXHQC0XC3JN', 'business-analytics', 'Top Universities'],
  ['Entrepreneurship I: Laying the Foundation', 'University of Illinois Urbana-Champaign · Coursera', '09 Aug 2025', 'Business', false, 'https://coursera.org/verify/S00APVRVXJQW', 'business-analytics', 'Top Universities'],
  ['Entrepreneurship II: Preparing for Launch', 'University of Illinois Urbana-Champaign · Coursera', '24 Aug 2025', 'Business', false, 'https://coursera.org/verify/T07RB9PEO3J4', 'business-analytics', 'Top Universities'],
  ['Software Testing with AI Bootcamp', 'Physics Wallah', '12 Jul 2026', 'Testing', false, 'https://pwskills.com/learn/certificate/8dc02b92-8109-409a-8a09-ad5264e78786', 'beyond-tech', 'Physics Wallah'],
  ['Generative AI with Microsoft 365 and Copilot', 'Physics Wallah', '12 Jul 2026', 'AI', false, 'https://pwskills.com/learn/certificate/099e7fc7-f91a-455e-825a-7267d03b8c78', 'beyond-tech', 'Physics Wallah'],
  ['Basics of Data Analytics', 'Physics Wallah', '19 May 2026', 'Analytics', false, 'https://pwskills.com/learn/certificate/34cbf959-62dd-4fc4-8de1-4e05387adc70', 'business-analytics', 'Physics Wallah'],
  ['A2_Spanish', 'Busuu', '02 Dec 2026', 'Language', false, driveFile('1FZxfkJ-Ieme2jDkR6owQrj_ADLzcuQIz'), 'beyond-tech', 'Busuu'],
  ['A1_Spanish', 'Busuu', '18 Sep 2025', 'Language', false, driveFile('1Zkn5clvsrhCIideInn691s3XbtbyB2lF'), 'beyond-tech', 'Busuu'],
  ['AI Tools & Claude Workshop', 'Be10x', '20 Oct 2026', 'AI', false, 'https://certx.in/certificate/0270772f-3809-4400-b29b-1e1c61cd09971871657', 'beyond-tech', 'Be10x'],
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

export const SKILL_CATEGORIES = ['All', 'Backend', 'Languages', 'Database', 'Cloud', 'AI & Data', 'Web & CS'];

export const SKILLS_DATA = [
  { name: 'C', cat: 'Languages', where: 'Languages', proof: 'Listed in my programming-language toolkit.' },
  { name: 'C++', cat: 'Languages', where: 'KIIT B.Tech CS', proof: 'Object-oriented systems programming and algorithmic problem solving.', href: '#experience' },
  { name: 'SQL', cat: 'Languages', where: 'Languages & Databases', proof: 'Relational query language used for schema design, joins, aggregations, and query tuning.', href: '#experience' },
  { name: 'Java', cat: 'Languages', where: 'Academic & Java Web Foundations', proof: 'Core OOP foundations paired with Servlets and JSP server-side web apps.', href: '#experience' },
  { name: 'Python', cat: 'Languages', where: 'Prodinit & All 3 Projects', proof: 'Primary language across 4 Django backend modules, Groq Llama pipelines, Scikit-learn, and PyTorch.', projectIndices: [0, 1, 2] },
  { name: 'JavaScript', cat: 'Languages', where: 'Resume Analyzer & Portfolio', proof: 'Interactive UI logic across the resume analyzer and this portfolio.', projectIndex: 0 },

  { name: 'Django', cat: 'Backend', where: 'Prodinit & Resume Analyzer AI', proof: 'Built production recruiting toolkit and 4 modular backend services with ORM migrations.', projectIndex: 0 },
  { name: 'Django REST Framework', cat: 'Backend', where: 'Prodinit Intern', proof: 'Architected 15+ secure RESTful APIs with JWT auth, OTP reset, and 3-tier RBAC.', href: '#experience' },
  { name: 'Servlets', cat: 'Backend', where: 'Java Web Foundations', proof: 'Server-side HTTP request/response handling and session management.', href: '#experience' },
  { name: 'JSP', cat: 'Backend', where: 'Java Web Foundations', proof: 'Dynamic server-rendered views connected to Java servlet controllers.', href: '#experience' },
  { name: 'Node.js', cat: 'Backend', where: 'Backend toolkit', proof: 'Listed among my backend technologies.' },
  { name: 'Spring', cat: 'Backend', where: 'Java backend toolkit', proof: 'Listed among my Java backend technologies.' },
  { name: 'Spring Boot', cat: 'Backend', where: 'Java backend toolkit', proof: 'Listed among my Java backend technologies.' },
  { name: 'Celery', cat: 'Backend', where: 'Prodinit Intern', proof: 'Asynchronous email dispatch and background task processing outside request cycles.', href: '#experience' },
  { name: 'Redis', cat: 'Backend', where: 'Prodinit Intern', proof: 'Message broker backing Celery async queues for dependable background delivery.', href: '#experience' },
  { name: 'Postman API Testing', cat: 'Backend', where: 'Prodinit Intern', proof: 'Validated every REST endpoint with structured regression test suites.', href: '#experience' },

  { name: 'SQL', cat: 'Database', where: 'Prodinit & Analytics', proof: 'Relational schema design, multi-table joins, aggregations, and query tuning.', href: '#experience' },
  { name: 'PL/SQL', cat: 'Database', where: 'Database toolkit', proof: 'Procedural SQL for writing database-side logic, stored procedures, and reusable routines.' },
  { name: 'PostgreSQL', cat: 'Database', where: 'Prodinit Intern', proof: 'Normalized multi-tenant schemas with strict data isolation across organizations and jobs.', href: '#experience' },
  { name: 'MySQL', cat: 'Database', where: 'Database toolkit', proof: 'Listed among my relational database technologies.' },
  { name: 'MongoDB', cat: 'Database', where: 'Database toolkit', proof: 'Listed among my database technologies for working with document-oriented data.' },

  { name: 'AWS', cat: 'Cloud', where: 'AWS Academy & Prodinit', proof: 'AWS Academy Graduate credential in Cloud Architecting plus AWS S3 media storage at Prodinit.', trackId: 'cloud-security', href: '#credentials' },
  { name: 'Google Cloud (GCP)', cat: 'Cloud', where: 'Resume Analyzer AI', proof: 'Cloud deployment and infrastructure for the AI-assisted hiring toolkit.', projectIndex: 0 },

  { name: 'PyTorch', cat: 'AI & Data', where: 'Super-Resolution GAN', proof: 'Used to train the Super-Resolution GAN on DIV2K images.', projectIndex: 2 },
  { name: 'RAG', cat: 'AI & Data', where: 'AI & data toolkit', proof: 'Listed among my applied-AI technologies.' },
  { name: 'LangChain', cat: 'AI & Data', where: 'AI & data toolkit', proof: 'Listed among my applied-AI technologies.' },
  { name: 'React.js', cat: 'Web & CS', where: 'Portfolio Website', proof: 'Component architecture powering live scrollspy, case studies, and credential explorer.', href: '#work' },
  { name: 'Data Structures & Algorithms', cat: 'Web & CS', where: 'KIIT B.Tech CS', proof: 'Algorithmic efficiency behind sparse similarity matrices and multi-tenant queries.', projectIndices: [0, 1], href: '#experience' },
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
