// Single source of truth for the "Ask Ayan" hero.
// Used by the browser (instant fallback answers) and by api/ask.mjs (grounding for the AI).
// Keep every statement here true and provable from the rest of the site.
// Plain ESM with no imports so both Vite and Vercel's Node runtime can load it.

export const FACTS = [
  {
    id: 'about',
    text: 'Ayan Bhatia is a software engineer completing his B.Tech in Computer Science at KIIT, Bhubaneswar (2022–2026, CGPA 7.5). He specializes in backend systems, applied AI/ML, and cloud foundations.',
    keywords: ['who', 'about ayan', 'about him', 'yourself', 'ayan', 'background', 'kiit', 'education', 'degree', 'study', 'cgpa', 'college', 'university', 'graduat', 'intro'],
    link: { label: 'About Ayan', href: '#about' },
  },
  {
    id: 'internship',
    text: 'As a Software Engineer Intern at Prodinit Software Solutions (Delhi, Dec 2025–Feb 2026), Ayan built backend services for the AI Circle platform: 15+ secure REST APIs with JWT auth, OTP password reset, and 3-tier role-based access, plus 4 tenant-isolated modules (auth, organizations, jobs, emails) using Django REST Framework and PostgreSQL.',
    keywords: ['prodinit', 'intern', 'experience', 'django', 'rest', 'api', 'jwt', 'postgres', 'backend', 'work', 'rbac', 'tenant', 'employ', 'drf', 'sql', 'ai circle'],
    link: { label: 'Internship details', href: '#experience-apis' },
  },
  {
    id: 'async',
    text: 'At Prodinit, he engineered Celery and Redis asynchronous email pipelines, integrated AWS S3 for media storage, and validated every REST endpoint with Postman regression suites.',
    keywords: ['celery', 'redis', 'async', 'queue', 'background', 'email', 'storage', 'media', 's3'],
    link: { label: 'Async & storage stack', href: '#experience-async' },
  },
  {
    id: 'testing',
    text: 'Every API endpoint Ayan built at Prodinit was validated with structured Postman regression test suites, backed by a Software Testing with AI Bootcamp (Physics Wallah, Jul 2026).',
    keywords: ['test', 'testing', 'tester', 'qa', 'quality', 'postman', 'regression', 'bug', 'automation', 'sdet', 'validate'],
    link: { label: 'Testing & QA proof', href: '#experience-async' },
  },
  {
    id: 'resume-analyzer',
    text: 'Resume Analyzer AI (Django, Groq-hosted Llama, Google Cloud) scores resumes against job descriptions with 90%+ ATS match accuracy, cuts manual review time by 40%, parses 100+ profiles at a 95% success rate, and runs at 99.9% reliability with a 9-step resume wizard (10 templates), mock-interview simulator, OTP verification, and subscription payments.',
    keywords: ['resume', 'analyzer', 'ats', 'llm', 'llama', 'groq', 'hiring', 'recruit', 'project', 'built', 'build', 'demo', 'payment', 'proud', 'best', 'ai', 'wizard'],
    link: { label: 'Resume Analyzer case study', href: '/work/resume-analyzer-ai/' },
  },
  {
    id: 'movie',
    text: 'Movie Recommendation System (Python, Scikit-learn, Pandas) generates personalized film suggestions from the MovieLens 100K dataset by combining user-based collaborative filtering and content-based signals via cosine similarity.',
    keywords: ['movie', 'recommend', 'movielens', 'cosine', 'scikit', 'pandas', 'machine learning', 'ml', 'collaborative', 'project'],
    link: { label: 'Movie recommender case study', href: '/work/movie-recommendation-system/' },
  },
  {
    id: 'srgan',
    text: 'Super-Resolution GAN (Python, PyTorch) produces 4x image upscaling on the 800-image DIV2K dataset using residual generator blocks, adversarial loss, and VGG perceptual loss, outperforming bicubic interpolation in visual fidelity.',
    keywords: ['gan', 'srgan', 'super-resolution', 'super resolution', 'pytorch', 'deep learning', 'image', 'vision', 'div2k', 'bicubic', '4x', 'project'],
    link: { label: 'Super-Resolution GAN case study', href: '/work/super-resolution-gan/' },
  },
  {
    id: 'cloud',
    text: 'Ayan holds 22 verified credentials (9 professional certifications, 12 courses, 1 internship certificate), including AWS Academy Graduate (Cloud Architecting), Cisco CCNA (Introduction to Networks; Switching, Routing, and Wireless Essentials), and 4 Palo Alto Networks apprentice cybersecurity certificates.',
    keywords: ['aws', 'cloud', 'cisco', 'ccna', 'network', 'palo', 'security', 'cyber', 'certificate', 'certification', 'credential', 'gcp', 'google cloud'],
    link: { label: 'Browse credentials', href: '#credentials' },
  },
  {
    id: 'ai-credentials',
    text: 'His AI and programming credentials include Claude Code 101 and Claude 101 (Anthropic Claude Academy), Cisco Python Essentials 2, Generative AI with Microsoft 365 and Copilot, and an AI Tools & Claude Workshop.',
    keywords: ['claude', 'anthropic', 'generative', 'copilot', 'genai', 'llm', 'prompt'],
    link: { label: 'AI & SWE credentials', href: '#credentials' },
  },
  {
    id: 'freelance',
    text: 'In 2024, Ayan worked as a Freelance AI Trainer at Remotasks, annotating 500+ NLP and computer vision samples with structured quality feedback for iterative model training.',
    keywords: ['remotasks', 'annotat', 'freelance', 'trainer', 'nlp', 'data'],
    link: { label: 'Remotasks experience', href: '#experience-remotasks' },
  },
  {
    id: 'skills',
    text: 'His core stack spans Python, Django, Django REST Framework, PostgreSQL, SQL, Celery, Redis, Postman, JavaScript, React.js, Java (Servlets, JSP), C++, Data Structures & Algorithms, Scikit-learn, PyTorch, LLM integration, Tableau, Power BI, AWS, and Google Cloud.',
    keywords: ['skill', 'stack', 'tech', 'language', 'python', 'java', 'react', 'javascript', 'sql', 'tool', 'know', 'strong', 'c++', 'dsa', 'servlets', 'jsp'],
    link: { label: 'Skills with proof', href: '#skills' },
  },
  {
    id: 'analytics-business',
    text: 'Beyond engineering, he completed Strategy and Game Theory for Management (IIM Ahmedabad), Business Analytics for Decision Making (CU Boulder), Entrepreneurship I & II (UIUC), Basics of Data Analytics (Physics Wallah), uses Tableau and Power BI, and holds Busuu A1 and A2 Spanish certificates.',
    keywords: ['analytics', 'tableau', 'power bi', 'business', 'iim', 'coursera', 'spanish', 'busuu', 'entrepreneur', 'game theory', 'dashboard'],
    link: { label: 'Business & analytics track', href: '#credentials' },
  },
  {
    id: 'contact',
    text: 'Ayan is open to software engineering, backend, AI/ML, and early-career roles. Reach him at Bhatiaayan30@gmail.com, LinkedIn (linkedin.com/in/bhatiaayan30), GitHub (github.com/bhatiaayan30), or download his resume PDF directly on this site.',
    keywords: ['contact', 'email', 'reach', 'hire', 'hiring', 'linkedin', 'github', 'resume', 'cv', 'available', 'opportunit', 'open', 'job', 'role', 'talk', 'join', 'position'],
    link: { label: 'Contact Ayan', href: '#contact' },
  },
];

export const SUGGESTIONS = [
  'What has he built with Django?',
  'Does he test his work?',
  'Which cloud certificates does he have?',
  'Is he open to opportunities?',
];

export const MAX_QUESTION = 160;

const BY_ID = new Map(FACTS.map((fact) => [fact.id, fact]));

export function linksFor(ids = []) {
  const seen = new Set();
  const links = [];
  for (const id of ids) {
    const fact = BY_ID.get(id);
    if (fact && !seen.has(fact.link.href)) {
      seen.add(fact.link.href);
      links.push(fact.link);
    }
  }
  return links.slice(0, 3);
}

// Offline answer: score each fact by keyword hits and return the best match.
export function localAnswer(question) {
  const q = String(question).toLowerCase();
  const tokens = new Set(q.split(/[^a-z0-9+#]+/).filter(Boolean));
  const scored = FACTS.map((fact) => {
    let score = 0;
    for (const kw of fact.keywords) {
      if (kw.length <= 3 ? tokens.has(kw) : q.includes(kw)) score += kw.length >= 5 ? 2 : 1;
    }
    return { fact, score };
  }).filter((item) => item.score > 0).sort((a, b) => b.score - a.score);

  if (!scored.length) {
    return {
      answer: "That isn't covered on this site yet. Try asking about projects, the internship, testing, certificates or how to reach Ayan.",
      links: linksFor(['contact']),
    };
  }
  return {
    answer: scored[0].fact.text,
    links: linksFor(scored.slice(0, 2).map((item) => item.fact.id)),
  };
}
