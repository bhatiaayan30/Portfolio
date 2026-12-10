// Single source of truth for the "Ask Ayan" hero.
// Used by the browser (instant fallback answers) and by api/ask.mjs (grounding for the AI).
// Keep every statement here true and provable from the rest of the site.
// Plain ESM with no imports so both Vite and Vercel's Node runtime can load it.

export const FACTS = [
  {
    id: 'about',
    text: 'Ayan Bhatia is a software engineer with a B.Tech in Computer Science from KIIT, Bhubaneswar (2022 to 2026, CGPA 7.5). His work focuses on backend systems, applied AI/ML, and cloud foundations.',
    keywords: ['who', 'about ayan', 'about him', 'yourself', 'ayan', 'background', 'kiit', 'degree', 'study', 'college', 'university', 'graduate', 'intro', 'profile', 'software engineer'],
    link: { label: 'About Ayan', href: '#about' },
  },
  {
    id: 'education',
    text: 'Ayan is pursuing Advanced Computing at C-DAC from September 2026 to February 2027. He studied B.Tech Computer Science at KIIT, Bhubaneswar (2022 to 2026), with a CGPA of 7.5. He completed Class XII at Siddhartha Public School (CBSE, 2022) with 78%, and Class X at O.P. Jindal Modern School (CBSE, 2020) with 93%.',
    keywords: ['education', 'grade', 'grades', 'mark', 'marks', 'percentage', 'cgpa', 'class of 2026', 'class of 2027', 'class xii', 'class 12', 'class x', 'class 10', 'school', 'btech', 'b.tech', 'computer science', 'advanced computing', 'cdac', 'c-dac'],
    link: { label: 'Education', href: '#education' },
  },
  {
    id: 'advanced-computing',
    text: 'Ayan is studying Advanced Computing at C-DAC (CDAC). The program runs from September 2026 through February 2027.',
    keywords: ['advanced computing', 'computing program', 'computing course', 'cdac', 'c-dac', 'class of 2027'],
    link: { label: 'Advanced Computing', href: '#education-advanced' },
  },
  {
    id: 'internship',
    text: 'As a Software Engineer Intern at Prodinit Software Solutions (Delhi, Dec 2025 to Feb 2026), Ayan built backend services for the AI Circle platform: 15+ secure REST APIs with JWT auth, OTP password reset, and 3-tier role-based access, plus 4 tenant-isolated modules (auth, organizations, jobs, emails) using Django REST Framework and PostgreSQL.',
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
    text: 'Resume Analyzer AI is a recruiting workflow built with Python, Django, Groq-hosted Llama, and Google Cloud. It compares resume skills and experience with a job description, asynchronously parses 100+ candidate profiles with a 95% parsing success rate, and reports 90%+ ATS match accuracy, 40% less manual review, and 99.9% reliability. The product also includes a 9-step resume wizard with 10 templates, a mock-interview simulator, OTP verification, and subscription payments.',
    keywords: ['resume', 'analyzer', 'ats', 'llm', 'llama', 'groq', 'hiring', 'recruit', 'project', 'built', 'build', 'demo', 'payment', 'proud', 'best', 'ai', 'wizard'],
    link: { label: 'Resume Analyzer case study', href: '/work/resume-analyzer-ai/' },
  },
  {
    id: 'movie',
    text: 'Movie Recommendation System is a Python, Scikit-learn, and Pandas project built on MovieLens 100K ratings and movie metadata. It prepares a user-item ratings matrix, uses cosine similarity to find related viewers and titles, combines user-based collaborative filtering with content-based signals, and returns ranked personalized film suggestions.',
    keywords: ['movie', 'recommend', 'movielens', 'cosine', 'scikit', 'pandas', 'machine learning', 'ml', 'collaborative', 'project'],
    link: { label: 'Movie recommender case study', href: '/work/movie-recommendation-system/' },
  },
  {
    id: 'srgan',
    text: 'Super-Resolution GAN is a Python and PyTorch computer-vision experiment trained on 800 DIV2K images. Its residual generator expands low-resolution inputs to 4× resolution; adversarial and VGG perceptual losses guide reconstruction. Ayan compared the outputs with bicubic interpolation and reports sharper visual fidelity.',
    keywords: ['gan', 'srgan', 'super-resolution', 'super resolution', 'pytorch', 'deep learning', 'image', 'vision', 'div2k', 'bicubic', '4x', 'project'],
    link: { label: 'Super-Resolution GAN case study', href: '/work/super-resolution-gan/' },
  },
  {
    id: 'project-overview',
    text: 'Ayan’s three featured projects are Resume Analyzer AI (Django, Groq-hosted Llama, and Google Cloud; 90%+ ATS match accuracy), Movie Recommendation System (MovieLens 100K, collaborative and content-based filtering), and Super-Resolution GAN (PyTorch, DIV2K, 4x image upscaling).',
    keywords: ['projects', 'project list', 'which projects', 'what projects', 'what did you build', 'what have you built', 'portfolio builds', 'featured work'],
    link: { label: 'Browse all projects', href: '#work' },
  },
  {
    id: 'problem-solving',
    text: 'A project-based summary of Ayan’s problem-solving approach: clarify the task and success criteria, build a focused workflow, and evaluate it against measurable results or a baseline. The Resume Analyzer reports parsing success and ATS match accuracy; the Movie Recommendation System combines collaborative and content-based signals; and the Super-Resolution GAN compares 4x outputs with bicubic interpolation. This approach is synthesized from the listed project work, rather than quoted from a separate formal methodology.',
    keywords: ['problem', 'problems', 'problem statement', 'problem solving', 'problem-solving', 'approach', 'process', 'challenge', 'solve', 'solving', 'methodology', 'workflow', 'think through', 'tackle'],
    link: { label: 'Explore project work', href: '#work' },
  },
  {
    id: 'cloud',
    text: 'Ayan holds 22 verified credentials (9 professional certifications, 12 courses, 1 internship certificate), including AWS Academy Graduate (Cloud Architecting), Cisco CCNA (Introduction to Networks; Switching, Routing, and Wireless Essentials), and 4 Palo Alto Networks apprentice cybersecurity certificates.',
    keywords: ['aws', 'cloud', 'cisco', 'ccna', 'network', 'palo', 'security', 'cyber', 'certificate', 'certification', 'credential', 'gcp', 'google cloud'],
    link: { label: 'Browse credentials', href: '#credentials' },
  },
  {
    id: 'credentials-list',
    text: 'The portfolio lists 22 credentials: AWS Academy Graduate - Cloud Architecting; Cisco CCNA: Introduction to Networks; Cisco CCNA: Switching, Routing, and Wireless Essentials; Cisco Introduction to Cybersecurity; Cisco Python Essentials 2; Palo Alto Networks Cloud Security Fundamentals, Cybersecurity Fundamentals, Network Security Fundamentals, and Security Operations Fundamentals (all Apprentice courses); Anthropic Claude Code 101 and Claude 101; IIM Ahmedabad Strategy and Game Theory for Management; University of Colorado Boulder Business Analytics for Decision Making; University of Illinois Urbana-Champaign Entrepreneurship I and II; Physics Wallah Software Testing with AI Bootcamp, Generative AI with Microsoft 365 and Copilot, and Basics of Data Analytics; Busuu Spanish A1 and A2; Be10x AI Tools & Claude Workshop; and the Prodinit Software Engineer Intern certificate.',
    keywords: ['all certificates', 'all credentials', 'list of credentials', 'list certificates', 'course list', 'certification list', 'every certificate', 'credential explorer'],
    link: { label: 'See the full credential list', href: '#credentials' },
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
    text: 'The portfolio lists C++, Java, SQL, PostgreSQL, Python, Django, Django REST Framework, JavaScript, React.js, Servlets, JSP, Data Structures and Algorithms, AWS Cloud Architecting, Google Cloud, Celery, Redis, Postman API Testing, Tableau, Power BI, Scikit-learn, LLM integration, PyTorch, and GANs. Evidence includes 15+ REST APIs and multi-tenant PostgreSQL modules at Prodinit; Django and async profile parsing in Resume Analyzer AI; Scikit-learn and cosine similarity in the Movie Recommendation System; PyTorch SRGAN training; Celery and Redis email queues; AWS S3; and Tableau/Power BI analytics dashboards.',
    keywords: ['skill', 'skills', 'stack', 'technology', 'technologies', 'language', 'python', 'java', 'react', 'javascript', 'sql', 'tool', 'know', 'strong', 'c++', 'dsa', 'servlets', 'jsp', 'tableau', 'power bi', 'pytorch', 'django', 'postgresql', 'celery', 'redis'],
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
    text: 'Ayan is open to software engineering, backend, AI/ML, and early-career roles. Contact him at Bhatiaayan30@gmail.com or +91 8685091209, connect on LinkedIn (linkedin.com/in/bhatiaayan30) or GitHub (github.com/bhatiaayan30), or download his resume from the site.',
    keywords: ['contact', 'email', 'reach', 'phone', 'call', 'hire', 'hiring', 'linkedin', 'github', 'resume', 'cv', 'available', 'opportunit', 'open', 'job', 'role', 'talk', 'join', 'position'],
    link: { label: 'Contact Ayan', href: '#contact' },
  },
  {
    id: 'resume',
    text: 'Ayan’s resume is available as a downloadable PDF at /Ayan-Bhatia-Resume.pdf. The portfolio links to it from the home hero and contact section.',
    keywords: ['resume download', 'download resume', 'cv', 'resume pdf'],
    link: { label: 'Download Ayan’s resume', href: '/Ayan-Bhatia-Resume.pdf' },
  },
  {
    id: 'site-guide',
    text: 'This portfolio covers Ayan’s background and education, software engineering internship and freelance AI training, skills, three project case studies, 22 credentials, and contact details. The projects are Resume Analyzer AI, Movie Recommendation System, and Super-Resolution GAN. His resume PDF is available from the home hero and contact section.',
    keywords: ['what can i ask', 'what is on this site', 'website', 'portfolio', 'what does this site show', 'what is here', 'topics', 'site content'],
    link: { label: 'Explore the portfolio', href: '#work' },
  },
];

export const SUGGESTIONS = [
  'What did I build at Prodinit?',
  'Which AI project stands out?',
  'What is my education?',
  'How do I solve problems?',
];

export const MAX_QUESTION = 160;

const BY_ID = new Map(FACTS.map((fact) => [fact.id, fact]));

const STOP_WORDS = new Set(['a', 'an', 'and', 'are', 'about', 'ayan', 'can', 'did', 'does', 'for', 'from', 'has', 'have', 'he', 'his', 'how', 'i', 'in', 'is', 'it', 'me', 'of', 'on', 'or', 'please', 'tell', 'the', 'to', 'what', 'which', 'who', 'why', 'with']);
const normalizeQuestion = (value) => String(value).toLowerCase().replace(/[^a-z0-9+#\s]/g, ' ').replace(/\s+/g, ' ').trim();

const INTENT_HINTS = [
  { pattern: /\b(education|school|grade|grades|marks?|percentage|cgpa|class xii|class 12|class x|class 10|b\.?tech|study|studied|degree|university)\b/, ids: ['education', 'advanced-computing', 'about'] },
  { pattern: /\b(advanced computing|computing program|computing course)\b/, ids: ['advanced-computing'] },
  { pattern: /\b(intern|internship|prodinit|django rest|rest api|backend|postgres|jwt|celery|redis|aws s3)\b/, ids: ['internship', 'async', 'testing'] },
  { pattern: /\b(test|testing|qa|postman|regression)\b/, ids: ['testing'] },
  { pattern: /\b(resume analyzer|ats|hiring|recruit|llama|groq)\b/, ids: ['resume-analyzer'] },
  { pattern: /\b(movie|recommend|movielens|cosine)\b/, ids: ['movie'] },
  { pattern: /\b(srgan|super.?resolution|gan|div2k|image reconstruction)\b/, ids: ['srgan'] },
  { pattern: /\b(ai|machine learning|ml|llm|generative ai|applied ai)\b/, ids: ['resume-analyzer', 'movie', 'srgan', 'ai-credentials'] },
  { pattern: /\b(projects|project list|featured work|what did you build|what have you built)\b/, ids: ['project-overview'] },
  { pattern: /\b(problem statement|problem solving|problem-solving|approach (?:a )?(?:problem|challenge)|solve (?:a )?(?:problem|challenge)|how (?:do|would) you (?:think|approach|solve))\b/, ids: ['problem-solving', 'project-overview'] },
  { pattern: /\b(aws|cloud|cisco|ccna|palo alto|security|certificate|certification|credential)\b/, ids: ['cloud', 'ai-credentials'] },
  { pattern: /\b(all credentials|all certificates|list of credentials|list certificates|course list|every certificate)\b/, ids: ['credentials-list'] },
  { pattern: /\b(skill|skills|stack|python|java|javascript|react|sql|pytorch|tableau|power bi|c\+\+|dsa)\b/, ids: ['skills'] },
  { pattern: /\b(remotasks|annotat|freelance|trainer)\b/, ids: ['freelance'] },
  { pattern: /\b(analytics|business|iim|coursera|spanish|busuu|entrepreneur)\b/, ids: ['analytics-business'] },
  { pattern: /\b(contact|email|linkedin|github|hire|hiring|opportunit|role|job|available)\b/, ids: ['contact'] },
  { pattern: /\b(who are you|what do you do|what does ayan do|what is your work|your background|what can i ask|what is on this site|what does this site show)\b/, ids: ['site-guide', 'about'] },
  { pattern: /\b(best project|strongest (?:ai )?project|ai project|resume analyzer)\b/, ids: ['resume-analyzer', 'movie', 'srgan'] },
  { pattern: /\b(why hire|why choose|good fit|bring to (?:a )?team|strengths|about yourself|tell me about|summari[sz]e|overview)\b/, ids: ['about', 'internship', 'resume-analyzer'] },
];

// Curated phrasings improve retrieval for common visitor questions without
// treating aliases as extra personal facts or training data.
const QUESTION_GROUPS = [
  { ids: ['about'], questions: [
    'Who is Ayan?', 'Tell me about Ayan.', 'What does Ayan do?', 'What is Ayan’s background?',
    'What are Ayan’s career interests?', 'What is Ayan focused on?',
  ] },
  { ids: ['education', 'advanced-computing'], questions: [
    'Where did he study?', 'What degree did Ayan earn?', 'What did Ayan study at KIIT?',
    'What is his CGPA?', 'What was his Class XII score?', 'What was his Class X score?',
    'What year is he graduating?', 'What are his grades?', 'What did he study?',
    'What is his education?', 'Can you tell me all about his education?',
    'What did Ayan study?', 'Where did Ayan study?', 'What are all of Ayan’s education details?',
    'What is my education?',
  ] },
  { ids: ['advanced-computing'], questions: [
    'What is Advanced Computing?', 'Where is he studying Advanced Computing?',
    'When does the C-DAC program run?', 'What is the Advanced Computing program timeline?',
  ] },
  { ids: ['internship'], questions: [
    'Where did Ayan intern?', 'What did he do at Prodinit?', 'When did he work at Prodinit?',
    'What did I build at Prodinit?', 'How many APIs did he build?', 'What technology did he use at Prodinit?', 'What is AI Circle?',
    'How did he secure the APIs?', 'What backend experience does he have?',
  ] },
  { ids: ['async'], questions: [
    'Did he use Celery and Redis?', 'How did he handle background email?',
    'Did he use AWS S3?', 'How did he store media?',
  ] },
  { ids: ['testing'], questions: [
    'How did he test the APIs?', 'Did he use Postman?', 'What testing experience does Ayan have?',
    'Does he have QA experience?',
  ] },
  { ids: ['resume-analyzer'], questions: [
    'What is Resume Analyzer AI?', 'How does Ayan’s resume project work?',
    'What technologies power Resume Analyzer?', 'What ATS accuracy does it report?',
    'How much review time does it save?', 'How many profiles can it parse?',
    'What features does the resume analyzer include?',
  ] },
  { ids: ['resume-analyzer', 'movie', 'srgan'], questions: [
    'What is his strongest AI project?', 'Which AI project stands out?',
    'Which of his projects is strongest?',
  ] },
  { ids: ['resume'], questions: ['Where can I find his resume?'] },
  { ids: ['movie'], questions: [
    'What is the movie recommendation project?', 'How does the movie recommender work?',
    'What dataset did it use?', 'What methods does it use to recommend films?',
    'What is cosine similarity used for in the project?',
  ] },
  { ids: ['srgan'], questions: [
    'What is SRGAN?', 'What does the Super-Resolution GAN do?', 'How much can it upscale images?',
    'What dataset did he train it on?', 'What framework did he use for the GAN?',
  ] },
  { ids: ['project-overview'], questions: [
    'What projects has Ayan built?', 'Can you summarize his portfolio projects?',
    'What are the featured projects?', 'Which projects are in Ayan’s portfolio?',
    'What project work can I explore?',
  ] },
  { ids: ['problem-solving', 'project-overview'], questions: [
    'How do you approach a problem statement?', 'How do you approach a problem?',
    'How do you solve problems?', 'How do I solve problems?',
    'What is your problem-solving approach?', 'What is your problem solving process?',
    'How do you approach a technical challenge?', 'How do you think through a project?',
  ] },
  { ids: ['cloud'], questions: [
    'Does Ayan have cloud certifications?', 'What AWS certification does he have?',
    'Which Cisco courses has he completed?', 'Does he have cybersecurity certificates?',
    'How many credentials does he have?',
  ] },
  { ids: ['credentials-list'], questions: [
    'Can you list all of Ayan’s credentials?', 'What courses are listed on his portfolio?',
    'Which certificates does Ayan hold?', 'What training certificates does he have?',
    'Show me his credentials list.', 'Where can I view his certificates?',
  ] },
  { ids: ['ai-credentials'], questions: [
    'What AI courses has Ayan completed?', 'Has he studied Anthropic Claude?',
    'Does he have any generative AI credentials?', 'Has he completed Claude Code 101?',
  ] },
  { ids: ['freelance'], questions: [
    'What was Ayan’s freelance job?', 'What did he do for Remotasks?',
    'How many samples did he annotate?', 'What kind of data did he label?',
  ] },
  { ids: ['skills'], questions: [
    'What skills does Ayan have?', 'Which programming languages does he know?',
    'Can Ayan work with Python?', 'Does he know Django?', 'What databases has he used?',
    'Does he know React?', 'What AI or ML tools has he used?', 'Which cloud platforms does he know?',
  ] },
  { ids: ['analytics-business'], questions: [
    'Has Ayan studied business analytics?', 'What business courses has he completed?',
    'Does he know Tableau and Power BI?', 'What Spanish credentials does he have?',
  ] },
  { ids: ['contact'], questions: [
    'How can I contact Ayan?', 'What is Ayan’s email address?', 'What is his phone number?',
    'Can I connect with Ayan on LinkedIn?', 'What is his GitHub?', 'Is Ayan open to jobs?',
    'How do I contact him?',
  ] },
  { ids: ['site-guide'], questions: [
    'What can I ask Ayan?', 'What information is on this portfolio?',
    'What topics does this website cover?',
  ] },
];

const QUESTION_ALIASES = QUESTION_GROUPS.flatMap(({ ids, questions }) =>
  questions.map((question) => ({ question: normalizeQuestion(question), ids })),
);

const QUICK_ANSWERS = {
  about: 'I studied Computer Science at KIIT (2022–2026, CGPA 7.5) and focus on backend systems, applied AI/ML, and cloud foundations.',
  education: 'I’m pursuing Advanced Computing at C-DAC (September 2026–February 2027). I completed a B.Tech in Computer Science at KIIT, Bhubaneswar (2022–2026, CGPA 7.5). I scored 78% in Class XII CBSE at Siddhartha Public School (2022) and 93% in Class X CBSE at O.P. Jindal Modern School (2020).',
  'problem-solving': 'From the projects shown, I start by clarifying the goal and how success will be measured. Then I build a focused workflow and compare its results with metrics or a baseline, such as ATS match quality, recommendation relevance, or bicubic image upscaling.',
  'advanced-computing': 'I’m studying Advanced Computing at C-DAC, with a September 2026 to February 2027 timeline.',
  internship: 'At Prodinit, I built 15+ secure Django REST APIs and four tenant-isolated modules for AI Circle, using JWT, OTP reset, and PostgreSQL.',
  async: 'At Prodinit, I added Celery and Redis for asynchronous email, AWS S3 for media storage, and Postman regression coverage for the APIs.',
  testing: 'Yes. I validated every API endpoint at Prodinit with structured Postman regression suites.',
  'resume-analyzer': 'Resume Analyzer AI compares resumes with job descriptions using Django and Groq-hosted Llama. It parses 100+ profiles at 95% success, reports 90%+ ATS match accuracy and 40% less manual review, and includes a 9-step wizard, 10 templates, mock interviews, OTP verification, and subscription payments.',
  movie: 'The Movie Recommendation System uses Pandas and Scikit-learn with MovieLens 100K ratings. It forms a user-item matrix, applies cosine similarity, and combines user-based collaborative filtering with content signals to rank personalized film suggestions.',
  srgan: 'The PyTorch SRGAN uses 800 DIV2K images, residual generator blocks, adversarial training, and VGG perceptual loss to upscale images 4×. Its results are compared with bicubic interpolation and have sharper visual detail.',
  'project-overview': 'I’ve built three featured projects: an AI resume analyzer, a MovieLens recommendation system, and a 4× Super-Resolution GAN.',
  cloud: 'My credentials include AWS Academy Cloud Architecting, Cisco CCNA coursework, and Palo Alto Networks cybersecurity certificates.',
  'ai-credentials': 'My AI credentials include Anthropic Claude 101 and Claude Code 101, plus Generative AI with Microsoft 365 and Copilot.',
  freelance: 'At Remotasks, I annotated 500+ NLP and computer-vision samples with structured quality feedback.',
  skills: 'My listed skills are C++, Java, SQL, PostgreSQL, Python, Django, Django REST Framework, JavaScript, React.js, Servlets, JSP, data structures and algorithms, AWS Cloud Architecting, Google Cloud, Celery, Redis, Postman API Testing, Tableau, Power BI, Scikit-learn, LLM integration, PyTorch, and GANs.',
  'analytics-business': 'My portfolio includes courses in IIM Ahmedabad strategy and game theory, CU Boulder business analytics, UIUC entrepreneurship, Physics Wallah data analytics, and Busuu Spanish A1 and A2.',
  contact: 'I’m open to software engineering, backend, and AI/ML opportunities. You can reach me at Bhatiaayan30@gmail.com.',
  resume: 'The resume PDF is available from the home hero and contact section, or directly at /Ayan-Bhatia-Resume.pdf.',
  'credentials-list': 'My 22 listed credentials are AWS Academy Cloud Architecting; Cisco CCNA Introduction to Networks; Cisco CCNA Switching, Routing, and Wireless Essentials; Cisco Introduction to Cybersecurity; Cisco Python Essentials 2; Palo Alto Cloud Security, Cybersecurity, Network Security, and Security Operations Fundamentals; Anthropic Claude Code 101 and Claude 101; IIM Ahmedabad Strategy and Game Theory; CU Boulder Business Analytics; UIUC Entrepreneurship I and II; Physics Wallah Software Testing with AI, Generative AI with Microsoft 365 and Copilot, and Basics of Data Analytics; Busuu Spanish A1 and A2; Be10x AI Tools & Claude Workshop; and the Prodinit internship certificate.',
  'site-guide': 'You can ask about my education, internship, freelance AI work, skills, three projects, credentials, or contact details.',
};

export function smallTalkAnswer(question) {
  const q = String(question).toLowerCase().replace(/[.,!?]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (/^(hi|hello|hey|howdy|good morning|good afternoon|good evening)( ayan)?$/.test(q)) {
    return { answer: 'Hi! I’m Ayan. Ask me about my projects, backend work, education, skills, or credentials.', links: linksFor(['site-guide', 'about']) };
  }
  if (/^(how are you|how are you doing|how is it going|what is up)$/.test(q)) {
    return { answer: 'Doing well, thanks for asking. What would you like to know about my work?', links: linksFor(['site-guide']) };
  }
  if (/^(what is your name|what is your name ayan|who are you)$/.test(q)) {
    return { answer: 'I’m Ayan Bhatia, a software engineer focused on backend systems and applied AI/ML.', links: linksFor(['about']) };
  }
  if (/^(thanks|thank you|thank you ayan|thanks ayan)$/.test(q)) {
    return { answer: 'You’re welcome. Feel free to ask me anything about the portfolio.', links: linksFor(['site-guide']) };
  }
  if (/^(bye|goodbye|see you)$/.test(q)) {
    return { answer: 'Thanks for stopping by. You can reach me through the contact section anytime.', links: linksFor(['contact']) };
  }
  return null;
}

export function factsFor(question, limit = 5) {
  const q = String(question).toLowerCase().replace(/[^a-z0-9+#.\s-]/g, ' ').replace(/\s+/g, ' ').trim();
  const normalized = normalizeQuestion(question);
  const matchedAlias = QUESTION_ALIASES.find((alias) => normalized === alias.question || normalized.includes(alias.question));
  if (matchedAlias) return matchedAlias.ids.map((id) => BY_ID.get(id)).filter(Boolean).slice(0, limit);
  const tokens = new Set(q.split(/[^a-z0-9+#]+/).filter((token) => token.length > 2 && !STOP_WORDS.has(token)));
  const scores = new Map(FACTS.map((fact) => [fact.id, 0]));

  for (const fact of FACTS) {
    for (const keyword of fact.keywords) {
      const term = keyword.toLowerCase();
      if (term.length > 2 && q.includes(term)) scores.set(fact.id, scores.get(fact.id) + (term.includes(' ') ? 4 : 2));
    }
    const factTokens = new Set(`${fact.text} ${fact.keywords.join(' ')}`.toLowerCase().split(/[^a-z0-9+#]+/).filter((token) => token.length > 3));
    for (const token of tokens) if (factTokens.has(token)) scores.set(fact.id, scores.get(fact.id) + 1);
  }

  for (const hint of INTENT_HINTS) {
    if (!hint.pattern.test(q)) continue;
    hint.ids.forEach((id, index) => scores.set(id, scores.get(id) + (index === 0 ? 6 : 2)));
  }

  return FACTS
    .map((fact) => ({ fact, score: scores.get(fact.id) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.fact);
}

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
  const normalized = normalizeQuestion(question);
  const social = smallTalkAnswer(question);
  if (social) return social;
  const matched = factsFor(q, 3);

  if (!matched.length) {
    return {
      answer: "I don't have that detail on this site yet. Try asking about my projects, internship, education, skills, or certificates.",
      links: linksFor(['contact']),
    };
  }

  const skillQuestion = matched.some((fact) => fact.id === 'skills') && /\b(does|do|can|is|has)\b/.test(q);
  if (skillQuestion) {
    const skill = ['Python', 'Java', 'C++', 'SQL', 'PostgreSQL', 'Django', 'React', 'PyTorch', 'AWS', 'Tableau', 'Power BI']
      .find((name) => q.includes(name.toLowerCase()));
    if (skill) {
      const answers = {
        Python: 'Yes. I use Python for backend APIs, resume analysis, movie recommendations, and the SRGAN experiment.',
        Java: 'Yes. I have basic Java experience, including Servlet and JSP foundations.',
        'C++': 'Yes. I have used C++ for academic computer-science and algorithm work.',
        SQL: 'Yes. I use SQL and PostgreSQL for relational data and multi-tenant backend modules.',
        PostgreSQL: 'Yes. I built PostgreSQL-backed, tenant-isolated modules at Prodinit.',
        Django: 'Yes. I used Django for the Resume Analyzer and Django REST Framework at Prodinit.',
        React: 'Yes. React.js powers this portfolio’s interactive interface.',
        PyTorch: 'Yes. I used PyTorch to train the Super-Resolution GAN.',
        AWS: 'Yes. My work includes AWS S3 media storage and an AWS Academy Cloud Architecting credential.',
        Tableau: 'Yes. Tableau is part of my data-visualization toolkit for dashboards and KPIs.',
        'Power BI': 'Yes. Power BI is part of my business-intelligence and reporting toolkit.',
      };
      const answer = answers[skill];
      return { answer, links: linksFor(['skills']) };
    }
  }

  if (normalized === normalizeQuestion('Where can I view his certificates?')) {
    return { answer: 'Open the Credentials section to browse Ayan’s 22 certificates and courses.', links: linksFor(['credentials-list']) };
  }

  const wantsOverview = /\b(about yourself|tell me about|summari[sz]e|overview|strongest|why hire|why choose|good fit)\b/.test(q);
  if (wantsOverview && /\b(strongest|best)\b/.test(q) && matched.some((fact) => fact.id === 'resume-analyzer')) {
    return {
      answer: 'Among the featured projects, Resume Analyzer AI makes the clearest end-to-end applied-AI case: it combines Django, Groq-hosted Llama, asynchronous profile parsing, and a resume toolkit with measurable hiring-workflow results.',
      links: linksFor(['resume-analyzer']),
    };
  }
  const primary = matched[0];
  const answer = wantsOverview && primary.id === 'about'
    ? 'I focus on backend engineering and applied AI/ML, with hands-on experience building secure APIs at Prodinit and projects spanning recruiting AI, recommendations, and computer vision.'
    : QUICK_ANSWERS[primary.id] || primary.text;
  return {
    answer,
    links: linksFor(matched.slice(0, 2).map((fact) => fact.id)),
  };
}
