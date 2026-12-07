// Single source of truth for the "Ask Ayan" hero.
// Used by the browser (instant fallback answers) and by api/ask.mjs (grounding for the AI).
// Keep every statement here true and provable from the rest of the site.
// Plain ESM with no imports so both Vite and Vercel's Node runtime can load it.

export const FACTS = [
  {
    id: 'about',
    text: 'Ayan Bhatia is a software engineer who studied B.Tech Computer Science at KIIT (2022 to 2026, CGPA 7.5, class of 2026). He works across backend systems, applied AI and cloud.',
    keywords: ['who', 'about ayan', 'about him', 'yourself', 'ayan', 'background', 'kiit', 'education', 'degree', 'study', 'cgpa', 'college', 'university', 'graduat', 'intro'],
    link: { label: 'About Ayan', href: '#about' },
  },
  {
    id: 'internship',
    text: 'At Prodinit (Delhi, Dec 2025 to Feb 2026) he built 15+ secure REST APIs with JWT authentication, OTP password reset and 3-tier role-based access, plus 4 tenant-isolated backend modules (auth, organizations, jobs, emails) with Django REST Framework and PostgreSQL.',
    keywords: ['prodinit', 'intern', 'experience', 'django', 'rest', 'api', 'jwt', 'postgres', 'backend', 'work', 'rbac', 'tenant', 'employ', 'drf', 'sql'],
    link: { label: 'Internship details', href: '#experience-apis' },
  },
  {
    id: 'async',
    text: 'He added Celery and Redis for asynchronous email, used AWS S3 for media storage, and validated every endpoint with Postman regression suites.',
    keywords: ['celery', 'redis', 'async', 'queue', 'background', 'email', 'storage', 'media'],
    link: { label: 'See the details', href: '#experience-async' },
  },
  {
    id: 'testing',
    text: 'On testing: every endpoint he built at Prodinit was validated with Postman regression suites, and he completed the Software Testing with AI Bootcamp (Physics Wallah, July 2026).',
    keywords: ['test', 'testing', 'tester', 'qa', 'quality', 'postman', 'regression', 'bug', 'automation', 'sdet', 'validate'],
    link: { label: 'Testing credential', href: '#credentials' },
  },
  {
    id: 'resume-analyzer',
    text: 'Resume Analyzer AI uses Django and Groq-hosted Llama models to score resumes against job descriptions. It reached 90%+ ATS match accuracy and cut manual review time by 40%. It also includes a 9-step resume wizard, a mock-interview simulator, OTP verification and subscription payments.',
    keywords: ['resume', 'analyzer', 'ats', 'llm', 'llama', 'groq', 'hiring', 'recruit', 'project', 'built', 'build', 'demo', 'payment', 'proud', 'best', 'ai'],
    link: { label: 'Resume Analyzer case study', href: '/work/resume-analyzer-ai/' },
  },
  {
    id: 'movie',
    text: 'The Movie Recommendation System uses the MovieLens 100K ratings with cosine similarity, combining user-based and content-based filtering in Python with Scikit-learn and Pandas.',
    keywords: ['movie', 'recommend', 'movielens', 'cosine', 'scikit', 'pandas', 'machine learning', 'ml', 'collaborative', 'project'],
    link: { label: 'Movie recommender case study', href: '/work/movie-recommendation-system/' },
  },
  {
    id: 'srgan',
    text: 'The Super-Resolution GAN is a PyTorch project that produces 4x upscaling on the DIV2K dataset using residual blocks and perceptual loss, and it beats the bicubic baseline in visual fidelity.',
    keywords: ['gan', 'srgan', 'super-resolution', 'super resolution', 'pytorch', 'deep learning', 'image', 'vision', 'div2k', 'bicubic', '4x', 'project'],
    link: { label: 'Super-Resolution GAN case study', href: '/work/super-resolution-gan/' },
  },
  {
    id: 'cloud',
    text: 'His cloud and security credentials include AWS Academy Graduate (Cloud Architecting), Cisco CCNA coursework (Introduction to Networks, plus Switching, Routing and Wireless Essentials) and four Palo Alto Networks apprentice certificates.',
    keywords: ['aws', 'cloud', 'cisco', 'ccna', 'network', 'palo', 'security', 'cyber', 'certificate', 'certification', 'credential', 'gcp', 'google cloud'],
    link: { label: 'Browse credentials', href: '#credentials' },
  },
  {
    id: 'ai-credentials',
    text: 'On the AI side he completed Claude Code 101 and Claude 101 (Anthropic Claude Academy), Generative AI with Microsoft 365 and Copilot, and an AI Tools and Claude workshop.',
    keywords: ['claude', 'anthropic', 'generative', 'copilot', 'genai', 'llm', 'prompt'],
    link: { label: 'Browse credentials', href: '#credentials' },
  },
  {
    id: 'freelance',
    text: 'In 2024 he worked as a freelance AI trainer on Remotasks, annotating 500+ NLP and computer vision samples with structured quality feedback.',
    keywords: ['remotasks', 'annotat', 'freelance', 'trainer', 'nlp', 'data'],
    link: { label: 'Experience', href: '#experience-remotasks' },
  },
  {
    id: 'skills',
    text: 'His main skills are Python, Django and Django REST Framework, PostgreSQL and SQL, JavaScript and React, Java, C++, Celery and Redis, Postman, Scikit-learn and PyTorch, plus AWS and Google Cloud.',
    keywords: ['skill', 'stack', 'tech', 'language', 'python', 'java', 'react', 'javascript', 'sql', 'tool', 'know', 'strong', 'c++'],
    link: { label: 'Skills with proof', href: '#skills' },
  },
  {
    id: 'analytics-business',
    text: 'He also holds business and analytics credentials from IIM Ahmedabad, CU Boulder, UIUC, and Physics Wallah, uses Tableau and Power BI for KPI dashboards, and is learning Spanish (Busuu A1 and A2).',
    keywords: ['analytics', 'tableau', 'power bi', 'business', 'iim', 'coursera', 'spanish', 'busuu', 'entrepreneur', 'game theory', 'dashboard'],
    link: { label: 'Business & analytics track', href: '#credentials' },
  },
  {
    id: 'contact',
    text: 'Ayan is open to software engineering, AI/ML and early-career opportunities. The quickest way to reach him is Bhatiaayan30@gmail.com. He is also on LinkedIn (linkedin.com/in/bhatiaayan30) and GitHub (github.com/bhatiaayan30), and his resume is a PDF download on this site.',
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
  return links.slice(0, 2);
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
