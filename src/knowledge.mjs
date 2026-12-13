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
    text: 'As a Software Engineer Intern at Prodinit Software Solutions (Delhi, Dec 2025 to Feb 2026), Ayan built backend services for the AI Circle platform: 15+ secure REST APIs with JWT auth, OTP password reset, and 3-tier role-based access, plus 4 tenant-isolated modules (auth, organizations, jobs, emails) using Django REST Framework and PostgreSQL. His resume adds normalized schemas and 6+ database migrations.',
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
    links: [
      { label: 'Resume Analyzer case study', href: '/work/resume-analyzer-ai/' },
      { label: 'GitHub repository', href: 'https://github.com/bhatiaayan30/Resume_Analyzer' },
      { label: 'Live demo', href: 'https://best-resume-analyzer.vercel.app' },
    ],
  },
  {
    id: 'resume-project-detail',
    text: 'My resume describes Resume Analyzer AI as a Python, Django, Groq (Llama-3), and GCP project. It says I developed a Chrome Extension and asynchronous profile scraper that concurrently processes and ranks 100+ candidate profiles with 95% parsing success. The resume also reports 90%+ ATS match accuracy, 40% less manual review, and 99.9% reliability; treat these as resume-reported results.',
    keywords: ['resume analyzer', 'chrome extension', 'browser extension', 'profile scraper', 'concurrent', 'rank candidates', 'candidate profiles', 'parsing success', '90% accuracy', '99.9%', 'resume pdf'],
    link: { label: 'Resume PDF', href: '/Ayan-Bhatia-Resume.pdf' },
  },
  {
    id: 'movie',
    text: 'Movie Recommendation System is a Python, Scikit-learn, and Pandas project built on MovieLens 100K ratings and movie metadata. It prepares a user-item ratings matrix, uses cosine similarity to find related viewers and titles, combines user-based collaborative filtering with content-based signals, and returns ranked personalized film suggestions. The resume says iterative model tuning improved recommendation relevance.',
    keywords: ['movie', 'recommend', 'movielens', 'cosine', 'scikit', 'pandas', 'machine learning', 'ml', 'collaborative', 'project'],
    link: { label: 'Movie recommender case study', href: '/work/movie-recommendation-system/' },
    links: [
      { label: 'Movie recommender case study', href: '/work/movie-recommendation-system/' },
      { label: 'GitHub repository', href: 'https://github.com/bhatiaayan30/Movie_recommendation_system' },
    ],
  },
  {
    id: 'srgan',
    text: 'Super-Resolution GAN is a Python and PyTorch computer-vision experiment trained on 800 DIV2K images. Its residual generator expands low-resolution inputs to 4× resolution; adversarial and VGG perceptual losses guide reconstruction. Ayan compared the outputs with bicubic interpolation and reports sharper visual fidelity.',
    keywords: ['gan', 'srgan', 'super-resolution', 'super resolution', 'pytorch', 'deep learning', 'image', 'vision', 'div2k', 'bicubic', '4x', 'project'],
    link: { label: 'Super-Resolution GAN case study', href: '/work/super-resolution-gan/' },
    links: [
      { label: 'Super-Resolution GAN case study', href: '/work/super-resolution-gan/' },
      { label: 'GitHub repository', href: 'https://github.com/bhatiaayan30/SR_GAN' },
    ],
  },
  {
    id: 'resume-analyzer-github',
    text: 'The public Resume_Analyzer GitHub README describes ATS parsing and formatting checks, live resume editing and rescoring, STAR/XYZ bullet suggestions, mock interviews, cover-letter generation, PDF exports, Google/Microsoft/Apple sign-in, SMS/email OTP, and Razorpay payments. Its README lists Python 3.12+, Django 5.1, Supabase PostgreSQL, Groq Llama 3, Django-Q, Fernet encryption, and Pytest, and states deployment to Google Cloud Run. The portfolio case study lists Google Cloud but does not name PostgreSQL. Report these as separate source descriptions; do not assume the hosting or database details were used together or are the current deployment.',
    keywords: ['resume analyzer', 'resume_analyzer', 'supabase', 'database', 'django-q', 'fernet', 'pytest', 'ats parser', 'formatting scanner', 'inline editor', 'bullet optimizer', 'star', 'xyz', 'cover letter', 'razorpay', 'oauth', 'cloud run', 'readme'],
    link: { label: 'Resume Analyzer GitHub README', href: 'https://github.com/bhatiaayan30/Resume_Analyzer#readme' },
    links: [
      { label: 'Resume Analyzer case study', href: '/work/resume-analyzer-ai/' },
      { label: 'GitHub repository', href: 'https://github.com/bhatiaayan30/Resume_Analyzer' },
      { label: 'Live demo', href: 'https://best-resume-analyzer.vercel.app' },
    ],
  },
  {
    id: 'github-public-work',
    text: 'Ayan’s public GitHub profile is github.com/bhatiaayan30. Beyond the portfolio’s three detailed case studies, the public AI_ML repository contains folders with a movie-recommendation notebook and data, a sentiment-analysis chatbot notebook and Streamlit-related UI file, and a stock-price-prediction notebook with datasets and results. Its root has no README, so these folder and file names are the available detail. The GitHub profile README self-lists TypeScript, TensorFlow, Keras, NLTK, OpenCV, Streamlit, NumPy, Matplotlib, SQLite, and Docker among its languages and tools.',
    keywords: ['github', 'repo', 'repository', 'repositories', 'source code', 'stock price', 'stock prediction', 'sentiment analysis', 'chatbot', 'streamlit', 'typescript', 'tensorflow', 'keras', 'nltk', 'opencv', 'numpy', 'matplotlib', 'sqlite', 'docker', 'public projects', 'other projects'],
    link: { label: 'Public GitHub profile', href: 'https://github.com/bhatiaayan30' },
    links: [
      { label: 'Public GitHub profile', href: 'https://github.com/bhatiaayan30' },
      { label: 'AI_ML repository', href: 'https://github.com/bhatiaayan30/AI_ML' },
    ],
  },
  {
    id: 'srgan-github',
    text: 'The portfolio case study describes Super-Resolution GAN with PyTorch. The public SR_GAN GitHub README describes a TensorFlow implementation, with 800 DIV2K training images, a pixel-loss stage followed by adversarial and VGG19 perceptual training, and no trained checkpoint in the repository. These are source-specific descriptions; do not merge PyTorch and TensorFlow into one implementation or infer that a checkpoint is available.',
    keywords: ['srgan', 'super-resolution', 'super resolution', 'tensorflow', 'pytorch', 'github', 'repository', 'readme', 'checkpoint', 'vgg19', 'pixel loss', 'adversarial', 'div2k'],
    link: { label: 'SR_GAN GitHub README', href: 'https://github.com/bhatiaayan30/SR_GAN#readme' },
    links: [
      { label: 'Super-Resolution GAN case study', href: '/work/super-resolution-gan/' },
      { label: 'SR_GAN GitHub README', href: 'https://github.com/bhatiaayan30/SR_GAN#readme' },
    ],
  },
  {
    id: 'personal',
    text: 'Ayan’s public GitHub profile README says that outside coding he enjoys chess, solving puzzles, and exploring challenging problems.',
    keywords: ['hobby', 'hobbies', 'chess', 'puzzles', 'outside coding', 'personal interests', 'free time'],
    link: { label: 'GitHub profile', href: 'https://github.com/bhatiaayan30' },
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
    text: 'In 2024, Ayan worked as a Freelance AI Trainer at Remotasks, annotating 500+ NLP and computer vision samples with structured quality feedback for iterative model training. His resume says the assessment aimed to improve model accuracy and supported training cycles across diverse datasets.',
    keywords: ['remotasks', 'annotat', 'freelance', 'trainer', 'nlp', 'data'],
    link: { label: 'Remotasks experience', href: '#experience-remotasks' },
  },
  {
    id: 'skills',
    text: 'Ayan’s portfolio lists programming languages C, C++, SQL, Java, Python, and JavaScript; backend technologies Django, Django REST Framework, Servlets, JSP, Node.js, Spring, Spring Boot, Celery, Redis, and Postman API Testing; databases SQL, PL/SQL, PostgreSQL, MySQL, and MongoDB; cloud technologies AWS and Google Cloud (GCP); and AI/data technologies RAG, LangChain, PyTorch, Scikit-learn, LLM integration, Tableau, and Power BI. React.js powers this portfolio’s interactive frontend. Project evidence includes 15+ REST APIs and multi-tenant PostgreSQL modules at Prodinit; Django and async profile parsing in Resume Analyzer AI; Scikit-learn and cosine similarity in the Movie Recommendation System; PyTorch SRGAN training; Celery and Redis email queues; AWS S3; and Tableau/Power BI analytics dashboards.',
    keywords: ['skill', 'skills', 'stack', 'technology', 'technologies', 'language', 'programming language', 'python', 'java', 'javascript', 'react', 'sql', 'pl/sql', 'plsql', 'pl sql', 'mongodb', 'mongo db', 'mongo', 'tool', 'know', 'strong', 'c', 'c++', 'dsa', 'servlets', 'jsp', 'tableau', 'power bi', 'pytorch', 'django', 'postgresql', 'mysql', 'node.js', 'spring', 'spring boot', 'rag', 'langchain', 'database', 'databases', 'aws', 'google cloud', 'gcp', 'celery', 'redis'],
    link: { label: 'Skills with proof', href: '#skills' },
  },
  {
    id: 'resume-profile',
    text: 'Ayan’s resume lists his location as Hisar, Haryana. Resume-listed tools include Excel (Pivot Tables, VLOOKUP, XLOOKUP), n8n, VS Code, PyCharm, and Google Colab; it marks Java as basic. Attribute these details to the resume.',
    keywords: ['location', 'based', 'hisar', 'haryana', 'excel', 'pivot tables', 'vlookup', 'xlookup', 'n8n', 'vs code', 'pycharm', 'google colab', 'java basic', 'resume details'],
    link: { label: 'Resume PDF', href: '/Ayan-Bhatia-Resume.pdf' },
  },
  {
    id: 'resume-languages',
    text: 'Ayan’s resume lists spoken languages as English (professional), Hindi (native), Punjabi (fluent), and Spanish (intermediate). His credentials separately include Busuu Spanish A1 and A2 certificates. Attribute the spoken-language levels to the resume and the course levels to the credentials list.',
    keywords: ['spoken language', 'languages spoken', 'english', 'hindi', 'punjabi', 'spanish', 'fluent', 'native', 'intermediate', 'language proficiency'],
    link: { label: 'Resume PDF', href: '/Ayan-Bhatia-Resume.pdf' },
  },
  {
    id: 'analytics-business',
    text: 'Beyond engineering, he completed Strategy and Game Theory for Management (IIM Ahmedabad), Business Analytics for Decision Making (CU Boulder), Entrepreneurship I & II (UIUC), Basics of Data Analytics (Physics Wallah), uses Tableau and Power BI, and holds Busuu A1 and A2 Spanish certificates.',
    keywords: ['analytics', 'tableau', 'power bi', 'business', 'iim', 'coursera', 'spanish', 'busuu', 'entrepreneur', 'game theory', 'dashboard'],
    link: { label: 'Business & analytics track', href: '#credentials' },
  },
  {
    id: 'availability',
    text: 'Ayan is open to software engineering, backend, AI/ML, and early-career roles.',
    keywords: ['hire', 'hiring', 'available', 'opportunity', 'opportunities', 'open', 'job', 'role', 'talk', 'join', 'position', 'career interest'],
    link: { label: 'Contact Ayan about a role', href: '#contact' },
  },
  {
    id: 'social-profiles',
    text: 'Ayan’s public profiles are LinkedIn at linkedin.com/in/bhatiaayan30 and GitHub at github.com/bhatiaayan30.',
    keywords: ['linkedin', 'github profile', 'social profile', 'online profile', 'professional profile', 'connect online'],
    links: [
      { label: 'LinkedIn', href: 'https://linkedin.com/in/bhatiaayan30' },
      { label: 'GitHub profile', href: 'https://github.com/bhatiaayan30' },
    ],
  },
  {
    id: 'contact-route',
    text: 'For direct contact about a role or an unlisted detail, use the Contact section of Ayan’s portfolio.',
    keywords: ['contact section', 'get in touch', 'contact route'],
    link: { label: 'Contact Ayan', href: '#contact' },
  },
  {
    id: 'contact',
    text: 'Ayan’s resume and portfolio list his email as Bhatiaayan30@gmail.com and phone number as +91 8685091209.',
    keywords: ['contact', 'email', 'email address', 'reach', 'phone', 'phone number', 'mobile', 'call', 'contact details', 'contact information'],
    links: [
      { label: 'Email Ayan', href: 'mailto:Bhatiaayan30@gmail.com' },
      { label: 'Call Ayan', href: 'tel:+918685091209' },
      { label: 'Contact form', href: '#contact' },
    ],
    link: { label: 'Contact Ayan', href: '#contact' },
  },
  {
    id: 'contact-email',
    text: 'Ayan’s resume and portfolio list his email address as Bhatiaayan30@gmail.com.',
    keywords: ['email address', 'ayan email', 'his email', 'email contact'],
    link: { label: 'Email Ayan', href: 'mailto:Bhatiaayan30@gmail.com' },
  },
  {
    id: 'contact-phone',
    text: 'Ayan’s resume and portfolio list his phone number as +91 8685091209.',
    keywords: ['phone number', 'mobile number', 'ayan phone', 'his phone', 'call ayan'],
    link: { label: 'Call Ayan', href: 'tel:+918685091209' },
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
  'What did he build at Prodinit?',
  'Which of his AI projects stands out, and why?',
  'What did he study, including his grades?',
  'Which technologies has he used in his work?',
  'What roles is he looking for?',
  'Would Ayan fit a backend-heavy SaaS role?',
  'Compare his projects by problem and results.',
  'What else is on Ayan’s public GitHub?',
];

export const MAX_QUESTION = 400;

const BY_ID = new Map(FACTS.map((fact) => [fact.id, fact]));

const STOP_WORDS = new Set(['a', 'an', 'and', 'are', 'about', 'ayan', 'can', 'could', 'did', 'do', 'does', 'for', 'from', 'has', 'have', 'he', 'her', 'his', 'how', 'i', 'in', 'is', 'it', 'me', 'my', 'of', 'on', 'or', 'please', 'tell', 'the', 'their', 'to', 'was', 'were', 'what', 'when', 'where', 'which', 'who', 'why', 'with', 'would', 'you', 'your']);
const normalizeQuestion = (value) => String(value).toLowerCase().replace(/[^a-z0-9+#\s]/g, ' ').replace(/\s+/g, ' ').trim();
const TECHNICAL_CONTACT_CONTEXT = /\b(?:email|phone|mobile) (?:address |number |)(?:pipeline|pipelines|job|jobs|queue|queues|processing|system|systems|workflow|workflows|service|services|api|apis|parser|parsers|validator|validation|field|fields|template|templates|notification|notifications|authentication|auth|otp|verification|verify|verified)\b/i;
const CONTACT_DETAILS_REQUEST = /\bcontact details|contact info(?:rmation)?\b/i;
const EXPLICIT_CONTACT_LOOKUP = /\b(?:(?:what(?: is|'s)|where|which) (?:ayan['’]s|his|your|my) (?:email(?: address)?|phone(?: number)?|mobile number?)|(?:share|send|give|provide|tell me) (?:me )?(?:(?:ayan['’]s|his|your|my) )?(?:email(?: address)?|phone(?: number)?|mobile number?)|contact details|contact info(?:rmation)?)\b(?!\s+(?:validator|validation|field|fields|parser|parsers|pipeline|pipelines|processing|api|apis|auth|authentication|otp|verification|workflow|workflows|system|systems))\b/i;
const EMAIL_CONTACT_REQUEST = /\bemail address|(?:his|your|my|ayan['’]s) email|(?:what|where|which) (?:is |are |was |were |'s )?(?:his|your|my|ayan['’]s|the) email|(?:show|share|send|give|provide|find|get|tell me) (?:me )?(?:(?:his|your|my|ayan['’]s) )?email|email ayan\b/i;
const PHONE_CONTACT_REQUEST = /\bphone(?: number)?|mobile(?: number)?|(?:his|your|my|ayan['’]s) (?:phone|mobile)|call (?:ayan|him|me)\b/i;

const INTENT_HINTS = [
  { pattern: /\b(location|based|hisar|haryana)\b/, ids: ['resume-profile'] },
  { pattern: /\b(speak|spoken languages?|language proficiency|fluent|native|intermediate)\b/, ids: ['resume-languages'] },
  { pattern: /\b(excel|pivot tables|vlookup|xlookup|n8n|google colab|vs code|pycharm)\b/, ids: ['resume-profile', 'skills'] },
  { pattern: /\b(chrome extension|browser extension|profile scraper|concurrently processes|6\+? migrations|normalized schemas)\b/, ids: ['resume-project-detail', 'internship'] },
  { pattern: /\b(resume.?analyzer|resume project)\b.{0,60}\b(readme|github|repository|repo|supabase|django.?q|razorpay|fernet)\b|\b(readme|github|repository|repo|supabase|django.?q|razorpay|fernet)\b.{0,60}\b(resume.?analyzer|resume project)\b/, ids: ['resume-analyzer-github', 'resume-analyzer'] },
  { pattern: /\b(linkedin|professional profile|social profile|connect online)\b/, ids: ['social-profiles'] },
  { pattern: /\b(srgan|super.?resolution|super resolution)\b.{0,60}\b(readme|github|repository|repo|tensorflow|pytorch|checkpoint|vgg19)\b|\b(readme|github|repository|repo|tensorflow|pytorch|checkpoint|vgg19)\b.{0,60}\b(srgan|super.?resolution|super resolution)\b/, ids: ['srgan-github', 'srgan'] },
  { pattern: /\b(public github|github profile|github repositories|github repos|other repos|other repositories|stock price|sentiment analysis|chatbot)\b/, ids: ['github-public-work', 'skills', 'personal'] },
  { pattern: /\b(educat(?:ion|ional)?|academ(?:ic|ics)|school(?:ing)?|grades?|marks?|scores?|percentage|gpa|cgpa|class xii|class 12|class x|class 10|b\.?tech|stud(?:y|ies|ied|ying)|degree|university|college|qualifications?|graduat(?:e|ed|ing|ion))\b/, ids: ['education', 'advanced-computing', 'about'] },
  { pattern: /\b(advanced computing|computing program|computing course|c-dac|cdac)\b/, ids: ['advanced-computing', 'education'] },
  { pattern: /\b(intern(?:ship)?|prodinit|django rest|rest api|backend|postgres(?:ql)?|jwt|rbac|tenant|otp|ai circle|responsibilit(?:y|ies)|module)\b/, ids: ['internship', 'async', 'testing'] },
  { pattern: /\b(work experience|professional experience|employment|career history|experience at prodinit)\b/, ids: ['internship', 'freelance'] },
  { pattern: /\b(test|testing|qa|postman|regression)\b/, ids: ['testing'] },
  { pattern: /\b(resume analyzer|ats|hiring|recruit(?:ing|ment)?|llama|groq|resume|job description|candidate profile)\b/, ids: ['resume-analyzer'] },
  { pattern: /\b(movie|recommend(?:ation|er|ations)?|movielens|cosine|film)\b/, ids: ['movie'] },
  { pattern: /\b(srgan|super.?resolution|gan|div2k|image reconstruction|upscal(?:e|ing))\b/, ids: ['srgan'] },
  { pattern: /\b(ai|machine learning|ml|llm|generative ai|applied ai|artificial intelligence)\b/, ids: ['resume-analyzer', 'movie', 'srgan', 'ai-credentials'] },
  { pattern: /\b(projects?|project list|featured work|builds?|built|applications?|products?|systems?)\b/, ids: ['project-overview'] },
  { pattern: /\b(problem statement|problem solving|problem-solving|approach.{0,18}(?:problem|challenge|task)|solve.{0,18}(?:problem|challenge|task)|break down|success criteria|measure success|technical challenge)\b/, ids: ['problem-solving', 'project-overview'] },
  { pattern: /\b(aws|cloud|cisco|ccna|palo alto|security|certificate|certification|credential|course|training|workshop|badge)\b/, ids: ['cloud', 'ai-credentials'] },
  { pattern: /\b(all|every|list|name|which).{0,28}(credential|certificate|certification|course|training)|\b(credentials|certificates|certifications).{0,20}(list|all|every)\b/, ids: ['credentials-list'] },
  { pattern: /\b(skill|skills|stack|technology|technologies|programming languages?|coding languages?|frameworks?|databases?|developer tools|python|java|javascript|react|pl\s*\/?\s*sql|mongo\s?db|mysql|postgresql|node\.?js|spring(?: boot)?|servlets?|jsp|rag|langchain|pytorch|tableau|power bi|c\+\+|dsa)\b/, ids: ['skills'] },
  { pattern: /\b(remotasks|annotat\w*|freelance|trainer|label(?:ing|led) data|computer vision samples|nlp samples)\b/, ids: ['freelance'] },
  { pattern: /\b(analytics|business|iim|coursera|spanish|busuu|entrepreneur|game theory|dashboard)\b/, ids: ['analytics-business'] },
  { pattern: /\b(email address|(?:his|ayan['’]s) email)\b/, ids: ['contact-email'] },
  { pattern: /\b(phone number|mobile number|(?:his|ayan['’]s) phone|call ayan)\b/, ids: ['contact-phone'] },
  { pattern: /\bcontact details|contact info(?:rmation)?\b/, ids: ['contact'] },
  { pattern: /\b(linkedin|github profile|social profile|connect online)\b/, ids: ['social-profiles'] },
  { pattern: /\b(contact|call|reach|get in touch)\b/, ids: ['contact-route'] },
  { pattern: /\b(hire|hiring|opportunit\w*|role|job|available|open to work|position)\b/, ids: ['availability'] },
  { pattern: /\b(who are you|what do you do|what does ayan do|what is your work|your background|what can i ask|what is on this site|what does this site show)\b/, ids: ['site-guide', 'about'] },
  { pattern: /\b(best project|strongest (?:ai )?project|ai project|resume analyzer|stands out|most impressive project)\b/, ids: ['resume-analyzer', 'movie', 'srgan'] },
  { pattern: /\b(compare|comparison|trade.?off|difference|differentiate)\b/, ids: ['project-overview', 'resume-analyzer', 'movie', 'srgan'] },
  { pattern: /\b(fit|suitable|role|position|job|team|hire|hiring|recruit\w*|strength\w*|saas|startup|front.?end|full.?stack|back.?end|scal\w*)\b/, ids: ['about', 'internship', 'skills', 'project-overview', 'availability'] },
  { pattern: /\b(why hire|why choose|good fit|bring to (?:a )?team|strengths|about yourself|tell me about|summari[sz]e|overview|introduce yourself|professional profile)\b/, ids: ['about', 'internship', 'resume-analyzer'] },
];

// Curated phrasings improve retrieval for common visitor questions without
// treating aliases as extra personal facts or training data.
const QUESTION_GROUPS = [
  { ids: ['about'], questions: [
    'Who is Ayan?', 'Tell me about Ayan.', 'What does Ayan do?', 'What is Ayan’s background?',
    'What are Ayan’s career interests?', 'What is Ayan focused on?',
    'Tell me about yourself.', 'Can you introduce yourself?', 'What kind of engineer are you?',
    'What do you do?', 'What can you do?',
    'What do you specialize in?', 'What are your main areas of interest?',
    'What is your professional background?', 'What does Ayan do professionally?',
    'What kind of work does Ayan want to do?', 'What are Ayan’s strengths?',
    'Summarize Ayan’s profile.', 'Give me a short introduction to Ayan.',
  ] },
  { ids: ['education', 'advanced-computing'], questions: [
    'Where did he study?', 'What degree did Ayan earn?', 'What did Ayan study at KIIT?',
    'What is his CGPA?', 'What was his Class XII score?', 'What was his Class X score?',
    'What year is he graduating?', 'What are his grades?', 'What did he study?',
    'What is his education?', 'Can you tell me all about his education?',
    'What did Ayan study?', 'Where did Ayan study?', 'What are all of Ayan’s education details?',
    'What is my education?', 'What did I study?', 'Where did I go to college?',
    'What schools and colleges did I attend?', 'What are my academic qualifications?',
    'Tell me my full academic background.', 'What are my school marks?',
    'What was my Class 10 percentage?', 'What was my Class 12 percentage?',
    'What is my college CGPA?', 'What grade did I get in college?',
    'What did I score in school?', 'What is my education history?',
    'Can you list my education and grades?', 'What is Ayan’s academic history?',
    'What are Ayan’s qualifications and grades?', 'What is his GPA?',
    'What is his academic background?', 'Which university did he attend?',
    'What did he study before Advanced Computing?',
  ] },
  { ids: ['resume-profile'], questions: [
    'Where is Ayan based according to his resume?',
    'What location is listed on Ayan’s resume?',
    'Where does the resume say Ayan is located?',
    'Does Ayan list Excel on his resume?',
    'What Excel tools does Ayan list on his resume?',
    'Does his resume list VLOOKUP and XLOOKUP?',
    'Which tools like n8n and Google Colab are on his resume?',
    'What level of Java does Ayan list?',
  ] },
  { ids: ['resume-languages'], questions: [
    'Which languages does Ayan speak?',
    'What spoken languages and proficiency levels are on his resume?',
    'Does Ayan speak Punjabi or Spanish?',
  ] },
  { ids: ['advanced-computing'], questions: [
    'What is Advanced Computing?', 'Where is he studying Advanced Computing?',
    'When does the C-DAC program run?', 'What is the Advanced Computing program timeline?',
    'What course is Ayan taking at C-DAC?', 'What is he studying at CDAC now?',
    'When did the Advanced Computing course start?', 'When will the C-DAC course finish?',
    'What is the duration of his C-DAC program?', 'What is C-DAC Advanced Computing?',
    'Which class is Ayan in at C-DAC?', 'What is his class of 2027 course?',
  ] },
  { ids: ['internship'], questions: [
    'Where did Ayan intern?', 'What did he do at Prodinit?', 'When did he work at Prodinit?',
    'What did I build at Prodinit?', 'How many APIs did he build?', 'What technology did he use at Prodinit?', 'What is AI Circle?',
    'How did he secure the APIs?', 'What backend experience does he have?',
    'What were Ayan’s internship responsibilities?', 'What did he build during his internship?',
    'What was his role at Prodinit?', 'What did he work on as a software engineer intern?',
    'When was Ayan’s software engineering internship?', 'Which company did he intern with?',
    'How many backend modules did he build?', 'What were the modules in AI Circle?',
    'How many database migrations did he complete?',
    'How did the internship use Django REST Framework?', 'Did he use PostgreSQL at Prodinit?',
    'What authentication did he implement?', 'How did he handle password reset?',
    'What role-based permissions did he add?', 'Where was Prodinit based?',
  ] },
  { ids: ['async'], questions: [
    'Did he use Celery and Redis?', 'How did he handle background email?',
    'Did he use AWS S3?', 'How did he store media?',
    'What did he use for asynchronous tasks?', 'How were emails sent in the background?',
    'Which cloud storage did he use at Prodinit?', 'How did he process email jobs?',
  ] },
  { ids: ['testing'], questions: [
    'How did he test the APIs?', 'Did he use Postman?', 'What testing experience does Ayan have?',
    'Does he have QA experience?',
    'How did Ayan validate the backend?', 'Did he write regression tests?',
    'What did he test during his internship?', 'Which tool did he use to test APIs?',
    'Does Ayan have software testing experience?',
  ] },
  { ids: ['resume-analyzer'], questions: [
    'What is Resume Analyzer AI?', 'How does Ayan’s resume project work?',
    'What technologies power Resume Analyzer?', 'What ATS accuracy does it report?',
    'How much review time does it save?', 'How many profiles can it parse?',
    'What features does the resume analyzer include?',
    'What problem does Resume Analyzer AI solve?', 'Who is the resume analyzer for?',
    'How does it compare a resume with a job description?', 'What AI model does the project use?',
    'What does the resume wizard do?', 'How many resume templates are included?',
    'Does the project include mock interviews?', 'Does it support payments and verification?',
    'What are the Resume Analyzer’s reported results?', 'What makes the resume project useful?',
  ] },
  { ids: ['resume-project-detail', 'resume-analyzer'], questions: [
    'Does Resume Analyzer include a Chrome Extension?',
    'What did Ayan build for the Resume Analyzer browser extension?',
    'How does the profile scraper work according to his resume?',
    'What Resume Analyzer details are listed on his resume?',
    'Which Resume Analyzer metrics are reported in the resume?',
  ] },
  { ids: ['resume-analyzer-github', 'resume-analyzer'], questions: [
    'What does the Resume Analyzer GitHub README list?',
    'What stack does the Resume Analyzer repository README describe?',
    'Does the README mention Supabase or PostgreSQL for Resume Analyzer?',
    'What features are documented in the Resume Analyzer repository?',
    'How does the GitHub README stack differ from the portfolio case study?',
    'What does the Resume Analyzer README say about hosting and its database?',
  ] },
  { ids: ['resume-analyzer', 'movie', 'srgan'], questions: [
    'What is his strongest AI project?', 'Which AI project stands out?',
    'Which of his projects is strongest?',
    'What is Ayan’s best project?', 'Which project should I look at first?',
    'What project best demonstrates his AI skills?', 'Which project has the most measurable results?',
    'Can you compare his three projects?', 'What are the differences between his projects?',
  ] },
  { ids: ['resume'], questions: [
    'Where can I find his resume?', 'Can I download Ayan’s CV?',
    'How do I view Ayan’s resume?', 'Is there a PDF resume?',
    'Where is the resume download?',
  ] },
  { ids: ['movie'], questions: [
    'What is the movie recommendation project?', 'How does the movie recommender work?',
    'What dataset did it use?', 'What methods does it use to recommend films?',
    'What is cosine similarity used for in the project?',
    'How does it personalize movie suggestions?', 'What is MovieLens 100K?',
    'What is collaborative filtering?', 'Does it use movie metadata?',
    'What signals does the movie recommender combine?', 'How does it rank movies?',
  ] },
  { ids: ['srgan'], questions: [
    'What is SRGAN?', 'What does the Super-Resolution GAN do?', 'How much can it upscale images?',
    'What dataset did he train it on?', 'What framework did he use for the GAN?',
    'How does the image upscaler work?', 'What is DIV2K?',
    'How does it compare with bicubic interpolation?', 'What losses are used to train the generator?',
    'What does 4x super resolution mean?', 'How many images were used for training?',
  ] },
  { ids: ['srgan-github', 'srgan'], questions: [
    'What framework does the SR_GAN GitHub README use?',
    'Which framework does the SR_GAN GitHub README use?',
    'Does the SR_GAN repository use TensorFlow or PyTorch?',
    'What does the SR_GAN README say about its checkpoint?',
    'How does the GitHub SR_GAN implementation differ from the portfolio case study?',
  ] },
  { ids: ['github-public-work'], questions: [
    'What else is on Ayan’s public GitHub?',
    'Which other public repositories does Ayan have?',
    'What projects are listed in the AI_ML repository?',
  ] },
  { ids: ['github-public-work', 'skills'], questions: [
    'What does Ayan’s GitHub profile list as technologies?',
    'Which tools are self-listed on his GitHub profile?',
  ] },
  { ids: ['personal'], questions: [
    'What are Ayan’s hobbies?',
  ] },
  { ids: ['project-overview'], questions: [
    'What projects has Ayan built?', 'Can you summarize his portfolio projects?',
    'What are the featured projects?', 'Which projects are in Ayan’s portfolio?',
    'What project work can I explore?',
    'What has Ayan built?', 'What applications has he made?',
    'Can you give me an overview of his projects?', 'What kind of products has he worked on?',
    'Which projects use machine learning?',
  ] },
  { ids: ['problem-solving', 'project-overview'], questions: [
    'How do you approach a problem statement?', 'How do you approach a problem?',
    'How do you solve problems?', 'How do I solve problems?',
    'What is your problem-solving approach?', 'What is your problem solving process?',
    'How do you approach a technical challenge?', 'How do you think through a project?',
    'How do you break down a difficult task?', 'How do you decide if a solution works?',
    'How does Ayan approach engineering problems?', 'What is his approach to building software?',
    'How does he handle a new project?', 'How does he measure project success?',
    'How do you go from an idea to a working project?',
  ] },
  { ids: ['cloud'], questions: [
    'Does Ayan have cloud certifications?', 'What AWS certification does he have?',
    'Which Cisco courses has he completed?', 'Does he have cybersecurity certificates?',
    'How many credentials does he have?',
    'What cloud training has he completed?', 'Does Ayan know AWS?',
    'What networking certificates does he have?', 'What cybersecurity training has he done?',
    'Which Palo Alto certificates does he have?', 'What certifications does Ayan have?',
  ] },
  { ids: ['credentials-list'], questions: [
    'Can you list all of Ayan’s credentials?', 'What courses are listed on his portfolio?',
    'Which certificates does Ayan hold?', 'What training certificates does he have?',
    'Show me his credentials list.', 'Where can I view his certificates?',
    'Can you list all of his certifications and courses?', 'How many certificates and courses are listed?',
    'What are all the courses he completed?', 'List his professional certifications.',
    'What training is on Ayan’s portfolio?', 'Which organizations issued his certificates?',
    'Can I see every certificate he has?', 'What learning tracks are on the portfolio?',
  ] },
  { ids: ['ai-credentials'], questions: [
    'What AI courses has Ayan completed?', 'Has he studied Anthropic Claude?',
    'Does he have any generative AI credentials?', 'Has he completed Claude Code 101?',
    'What AI certifications does Ayan have?', 'Which Claude courses has he taken?',
    'Has he studied Copilot?', 'What generative AI training has he completed?',
  ] },
  { ids: ['freelance'], questions: [
    'What was Ayan’s freelance job?', 'What did he do for Remotasks?',
    'How many samples did he annotate?', 'What kind of data did he label?',
    'What freelance experience does he have?', 'What AI training work did he do?',
    'What is data annotation?', 'What kinds of samples did he review?',
    'When did he work at Remotasks?',
  ] },
  { ids: ['skills'], questions: [
    'What skills does Ayan have?', 'Which programming languages does he know?',
    'Can Ayan work with Python?', 'Does he know Django?', 'What databases has he used?',
    'Does he know React?', 'What AI or ML tools has he used?', 'Which cloud platforms does he know?',
    'What technologies are in his stack?', 'What frameworks has he used?',
    'What backend technologies does he know?', 'Which data science libraries has he used?',
    'What tools does he use for analytics?', 'What are his strongest technical skills?',
    'Does Ayan know PostgreSQL?', 'Has he used PyTorch?',
    'Does he have Java experience?', 'What programming tools has he used?',
  ] },
  { ids: ['analytics-business'], questions: [
    'Has Ayan studied business analytics?', 'What business courses has he completed?',
    'Does he know Tableau and Power BI?', 'What Spanish credentials does he have?',
    'What analytics courses has he taken?', 'Has he studied entrepreneurship?',
    'What business schools or programs are listed?', 'What is his Spanish level?',
    'Which dashboard tools has he used?',
  ] },
  { ids: ['contact-route'], questions: [
    'How can I contact Ayan?', 'How do I contact him?', 'How can I reach Ayan?',
  ] },
  { ids: ['contact-email'], questions: [
    'What is Ayan’s email address?', 'What is his email?', 'How can I email Ayan?',
  ] },
  { ids: ['contact-phone'], questions: [
    'What is his phone number?', 'What is Ayan’s phone number?', 'Can I call Ayan?',
  ] },
  { ids: ['contact'], questions: [
    'What are Ayan’s contact details?', 'What is his contact information?',
  ] },
  { ids: ['social-profiles'], questions: [
    'Can I connect with Ayan on LinkedIn?', 'What is his LinkedIn profile?',
    'Where can I find Ayan online?',
  ] },
  { ids: ['availability'], questions: [
    'Is Ayan open to jobs?', 'Is he open to opportunities?',
    'Can I hire Ayan?', 'Is he looking for software engineering roles?',
    'What roles is Ayan looking for?', 'How do I get in touch about a role?',
  ] },
  { ids: ['resume', 'contact-route'], questions: [
    'Where can I download the resume and contact him?',
  ] },
  { ids: ['site-guide'], questions: [
    'What can I ask Ayan?', 'What information is on this portfolio?',
    'What topics does this website cover?',
    'What can I learn from this site?', 'Where should I start on the portfolio?',
    'What is available to explore here?',
  ] },
];

const QUESTION_ALIASES = QUESTION_GROUPS.flatMap(({ ids, questions }) =>
  questions.map((question) => ({ question: normalizeQuestion(question), ids })),
).sort((a, b) => b.question.length - a.question.length);

const QUICK_ANSWERS = {
  about: 'I studied Computer Science at KIIT (2022–2026, CGPA 7.5) and focus on backend systems, applied AI/ML, and cloud foundations.',
  education: 'I’m pursuing Advanced Computing at C-DAC (September 2026–February 2027). I completed a B.Tech in Computer Science at KIIT, Bhubaneswar (2022–2026, CGPA 7.5). I scored 78% in Class XII CBSE at Siddhartha Public School (2022) and 93% in Class X CBSE at O.P. Jindal Modern School (2020).',
  'problem-solving': 'From the projects shown, I start by clarifying the goal and how success will be measured. Then I build a focused workflow and compare its results with metrics or a baseline, such as ATS match quality, recommendation relevance, or bicubic image upscaling.',
  'advanced-computing': 'I’m studying Advanced Computing at C-DAC, with a September 2026 to February 2027 timeline.',
  internship: 'At Prodinit, I built 15+ secure Django REST APIs and four tenant-isolated modules for AI Circle, using JWT, OTP reset, and PostgreSQL. My resume also lists normalized schemas and 6+ migrations.',
  async: 'At Prodinit, I added Celery and Redis for asynchronous email, AWS S3 for media storage, and Postman regression coverage for the APIs.',
  testing: 'Yes. I validated every API endpoint at Prodinit with structured Postman regression suites.',
  'resume-analyzer': 'I built Resume Analyzer AI to compare resumes with job descriptions using Django and Groq-hosted Llama. It parses 100+ profiles at 95% success, reports 90%+ ATS match accuracy and 40% less manual review, and includes a 9-step wizard, 10 templates, mock interviews, OTP verification, and subscription payments.',
  'resume-project-detail': 'My resume describes a Chrome Extension and an async profile scraper for Resume Analyzer AI. It reports that they concurrently process and rank 100+ candidate profiles with 95% parsing success, alongside 90%+ ATS match accuracy, 40% less manual review, and 99.9% reliability.',
  'resume-analyzer-github': 'My public Resume_Analyzer README describes ATS checks, inline resume editing and rescoring, interview simulation, cover letters, PDF exports, social sign-in, OTP, and Razorpay payments. It lists Django 5.1 and Supabase PostgreSQL and states deployment to Google Cloud Run; the portfolio case study lists Google Cloud and does not name a database, so I keep those source descriptions separate.',
  'github-public-work': 'My public GitHub profile is github.com/bhatiaayan30. Beyond my three detailed portfolio case studies, the AI_ML repository contains folders for movie recommendations, a sentiment-analysis chatbot, and stock-price prediction. My profile README also self-lists TypeScript, TensorFlow, Keras, NLTK, OpenCV, Streamlit, NumPy, Matplotlib, SQLite, and Docker.',
  'srgan-github': 'My portfolio case study lists PyTorch for Super-Resolution GAN, while the public SR_GAN README describes a TensorFlow implementation. The README documents 800 DIV2K training images, pixel-loss followed by adversarial and VGG19 perceptual training, and no trained checkpoint in the repository.',
  personal: 'My public GitHub profile says I enjoy chess, solving puzzles, and exploring challenging problems outside coding.',
  movie: 'I built the Movie Recommendation System with Pandas and Scikit-learn using MovieLens 100K ratings. It forms a user-item matrix, applies cosine similarity, and combines user-based collaborative filtering with content signals; my resume says iterative tuning improved recommendation relevance.',
  srgan: 'My portfolio case study describes a PyTorch SRGAN trained on 800 DIV2K images, with residual generator blocks, adversarial training, and VGG perceptual loss to upscale images 4×. It compares outputs with bicubic interpolation.',
  'project-overview': 'I’ve built three featured projects: an AI resume analyzer, a MovieLens recommendation system, and a 4× Super-Resolution GAN.',
  cloud: 'My credentials include AWS Academy Cloud Architecting, Cisco CCNA coursework, and Palo Alto Networks cybersecurity certificates.',
  'ai-credentials': 'My AI credentials include Anthropic Claude 101 and Claude Code 101, plus Generative AI with Microsoft 365 and Copilot.',
  freelance: 'At Remotasks, I annotated 500+ NLP and computer-vision samples with structured quality feedback.',
  skills: 'My listed skills include C, C++, SQL, Java, Python, JavaScript, Django, Django REST Framework, Servlets, JSP, Node.js, Spring, Spring Boot, Celery, Redis, Postman API Testing, PostgreSQL, PL/SQL, MySQL, MongoDB, AWS, Google Cloud (GCP), RAG, LangChain, React.js, data structures and algorithms, PyTorch, Scikit-learn, LLM integration, Tableau, and Power BI.',
  'resume-profile': 'My resume lists Hisar, Haryana as my location. It also lists Excel (Pivot Tables, VLOOKUP, XLOOKUP), n8n, VS Code, PyCharm, and Google Colab, and marks Java as basic.',
  'resume-languages': 'My resume lists English (professional), Hindi (native), Punjabi (fluent), and Spanish (intermediate). My credentials separately list Busuu Spanish A1 and A2 certificates.',
  'analytics-business': 'My portfolio includes courses in IIM Ahmedabad strategy and game theory, CU Boulder business analytics, UIUC entrepreneurship, Physics Wallah data analytics, and Busuu Spanish A1 and A2.',
  availability: 'I’m open to software engineering, backend, AI/ML, and early-career opportunities. Use the Contact section to reach me about a role.',
  'social-profiles': 'My LinkedIn is linkedin.com/in/bhatiaayan30 and my public GitHub is github.com/bhatiaayan30.',
  'contact-route': 'Use the Contact section of my portfolio to reach me about a role or ask about a detail that is not listed.',
  contact: 'You can email me at Bhatiaayan30@gmail.com or call me at +91 8685091209.',
  'contact-email': 'You can email me at Bhatiaayan30@gmail.com.',
  'contact-phone': 'You can call me at +91 8685091209.',
  resume: 'My resume PDF is available from the home hero and contact section, or directly at /Ayan-Bhatia-Resume.pdf.',
  'credentials-list': 'My 22 listed credentials are AWS Academy Cloud Architecting; Cisco CCNA Introduction to Networks; Cisco CCNA Switching, Routing, and Wireless Essentials; Cisco Introduction to Cybersecurity; Cisco Python Essentials 2; Palo Alto Cloud Security, Cybersecurity, Network Security, and Security Operations Fundamentals; Anthropic Claude Code 101 and Claude 101; IIM Ahmedabad Strategy and Game Theory; CU Boulder Business Analytics; UIUC Entrepreneurship I and II; Physics Wallah Software Testing with AI, Generative AI with Microsoft 365 and Copilot, and Basics of Data Analytics; Busuu Spanish A1 and A2; Be10x AI Tools & Claude Workshop; and the Prodinit internship certificate.',
  'site-guide': 'You can ask about my education, internship, freelance AI work, skills, three projects, credentials, or contact details.',
};

export function smallTalkAnswer(question) {
  const q = normalizeQuestion(question);
  if (/^(hi|hello|hey|howdy|yo|hello there|hey there|good morning|good afternoon|good evening)( ayan)?$/.test(q)) {
    return { answer: 'Hi! I’m Ayan. Ask me about my projects, backend work, education, skills, or credentials.', links: linksFor(['site-guide', 'about']) };
  }
  if (/^(how are you|how are you doing|how is it going|how s it going|what is up|what s up)$/.test(q)) {
    return { answer: 'Doing well, thanks for asking. What would you like to know about my work?', links: linksFor(['site-guide']) };
  }
  if (/^(what is your name|what is your name ayan|who are you|who am i speaking to)$/.test(q)) {
    return { answer: 'I’m Ayan Bhatia, a software engineer focused on backend systems and applied AI/ML.', links: linksFor(['about']) };
  }
  if (/^(thanks|thanks a lot|thank you|thank you so much|thank you ayan|thanks ayan|appreciate it)$/.test(q)) {
    return { answer: 'You’re welcome. Feel free to ask me anything about the portfolio.', links: linksFor(['site-guide']) };
  }
  if (/^(bye|goodbye|see you|talk to you later)$/.test(q)) {
    return { answer: 'Thanks for stopping by. You can reach me through the contact section anytime.', links: linksFor(['contact-route']) };
  }
  return null;
}

export function factsFor(question, limit = 5) {
  const normalized = normalizeQuestion(question);
  const exactAlias = QUESTION_ALIASES.find((alias) => normalized === alias.question);
  if (exactAlias) return exactAlias.ids.map((id) => BY_ID.get(id)).filter(Boolean).slice(0, limit);
  const matchedAliases = QUESTION_ALIASES.filter((alias) => normalized.includes(alias.question));
  const tokens = new Set(normalized.split(/[^a-z0-9+#]+/).filter((token) => token.length > 2 && !STOP_WORDS.has(token)));
  const scores = new Map(FACTS.map((fact) => [fact.id, 0]));

  // A longer or combined question can contain a known phrasing. Keep those
  // matches as strong hints, then continue scoring so multi-topic questions
  // can retrieve facts for every topic they mention.
  for (const alias of matchedAliases) {
    for (const id of alias.ids) scores.set(id, (scores.get(id) || 0) + 8);
  }

  for (const fact of FACTS) {
    for (const keyword of fact.keywords) {
      const term = normalizeQuestion(keyword);
      const matched = term.includes(' ')
        ? ` ${normalized} `.includes(` ${term} `)
        : (term.length > 2 && tokens.has(term));
      if (matched) scores.set(fact.id, scores.get(fact.id) + (term.includes(' ') ? 5 : 2));
    }
    const factTokens = new Set(normalizeQuestion(`${fact.text} ${fact.keywords.join(' ')}`).split(/[^a-z0-9+#]+/).filter((token) => token.length > 3 && !STOP_WORDS.has(token)));
    for (const token of tokens) if (factTokens.has(token)) scores.set(fact.id, scores.get(fact.id) + 1);
  }

  for (const hint of INTENT_HINTS) {
    if (!hint.pattern.test(normalized)) continue;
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
    const candidates = fact?.links?.length ? fact.links : fact ? [fact.link] : [];
    for (const link of candidates) {
      if (link && !seen.has(link.href)) {
        seen.add(link.href);
        links.push(link);
      }
      if (links.length >= 3) return links;
    }
  }
  return links;
}

// Offline answer: score each fact by keyword hits and return the best match.
export function localAnswer(question) {
  const q = String(question).toLowerCase();
  const normalized = normalizeQuestion(question);
  const social = smallTalkAnswer(question);
  if (social) return social;
  const technicalContactContext = TECHNICAL_CONTACT_CONTEXT.test(question) && !EXPLICIT_CONTACT_LOOKUP.test(question);
  const asksForContactDetails = CONTACT_DETAILS_REQUEST.test(question) && !technicalContactContext;
  const asksForEmail = EMAIL_CONTACT_REQUEST.test(question) && !technicalContactContext;
  const asksForPhone = PHONE_CONTACT_REQUEST.test(question) && !technicalContactContext;
  const matched = factsFor(q, 5).filter((fact) => {
    if (fact.id === 'contact') return asksForContactDetails;
    if (fact.id === 'contact-email') return asksForEmail || asksForContactDetails;
    if (fact.id === 'contact-phone') return asksForPhone || asksForContactDetails;
    return true;
  });
  const capabilityCandidate = normalized.match(/\b(?:know(?: how to use)?|use|used|using|work with|works with|worked with|work in|build with|built with|have experience with|has experience with|experience with|experience in|experienced with|familiar with|proficient in|speak|speaks)\s+(?:the\s+)?(?!(?:in|for|at|on|during|with|and|or|as|to|by|because|when|where|that|my|his|her|their|it|this|these|those|work)\b)([a-z][a-z0-9+#./-]*(?:\s+[a-z][a-z0-9+#./-]*){0,3}?)(?=\s+(?:in|for|at|on|during|professionally|with|and|or|as|to|by|because|when|where|that)\b|$)/);
  const behavioralAsk = /\b(?:deadline|tight timeline|fast.?paced|pressure|team(?:work)?|leadership|conflict|failure|mistake|communication|collaboration|customer|client|stakeholder|ambiguity|feedback|priorit\w*|ownership)\b/.test(normalized)
    && /\b(?:experience|work(?:ed|ing)?|handle|manage|lead|led|collaborat\w*|communicat\w*|respond|navigate|resolve|priorit\w*|deal with|cope with)\b/.test(normalized);
  const capability = capabilityCandidate && !/\b(?:deadline|tight timeline|fast.?paced|pressure|team(?:work)?|leadership|conflict|failure|mistake|communication|collaboration|customer|client|stakeholder|ambiguity|feedback|priorit\w*|ownership)\b/.test(capabilityCandidate[1])
    ? capabilityCandidate
    : null;
  if (behavioralAsk) {
    return {
      answer: "I don't have a documented example of that behavior in my portfolio. My documented work includes 15+ REST APIs at Prodinit, with every endpoint validated in Postman regression suites.",
      links: linksFor(['internship', 'testing']),
    };
  }
  if (capability) {
    const requestedTerm = capability[1].trim();
    const displaySkill = requestedTerm.replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
    const documentedText = normalizeQuestion(FACTS
      .filter((fact) => !['contact', 'contact-email', 'contact-phone'].includes(fact.id))
      .map((fact) => `${fact.text} ${fact.keywords.join(' ')}`)
      .join(' '));
    const phrasePresent = (text, phrase) => {
      const start = text.indexOf(phrase);
      if (start < 0) return false;
      const before = start === 0 || text[start - 1] === ' ';
      const end = start + phrase.length;
      return before && (end === text.length || text[end] === ' ');
    };
    if (!phrasePresent(documentedText, requestedTerm)) {
      const spokenLanguageQuestion = /\b(speak|speaks|spoken language|language proficiency)\b/.test(normalized);
      const relatedList = /\b(programming|coding|language|languages)\b/.test(normalized)
        ? 'My portfolio lists C, C++, SQL, Java, Python, and JavaScript.'
        : /\b(database|databases|sql|query|db)\b|db$/.test(normalized)
          ? 'My listed database technologies include PostgreSQL, MySQL, MongoDB, and PL/SQL.'
          : /\b(cloud|hosting|deployment|aws|gcp|google cloud)\b/.test(normalized)
            ? 'My portfolio lists AWS and Google Cloud (GCP), with project details tied to their documented sources.'
            : /\b(front.?end|ui|mobile|react native)\b/.test(normalized)
              ? 'My portfolio lists JavaScript, and React.js powers this portfolio’s interactive interface.'
              : '';
      return {
        answer: spokenLanguageQuestion
          ? `I don't have ${displaySkill} listed as a spoken language. My resume lists English, Hindi, Punjabi, and Spanish with proficiency levels. Use the Contact section for details.`
          : `I don't have ${displaySkill} listed in my portfolio or public GitHub profile.${relatedList ? ` ${relatedList}` : ''} Use the Contact section for more detail.`,
        links: linksFor(spokenLanguageQuestion ? ['resume-languages', 'contact-route'] : relatedList ? ['skills', 'contact-route'] : ['contact-route']),
      };
    }
    if (requestedTerm === 'google cloud run') {
      return {
        answer: 'My public Resume_Analyzer README states that the project is deployed to Google Cloud Run. The portfolio case study lists Google Cloud but does not name its hosting setup.',
        links: linksFor(['resume-analyzer-github', 'resume-analyzer']),
      };
    }
    const profileSkill = ['TypeScript', 'TensorFlow', 'Keras', 'NLTK', 'OpenCV', 'Streamlit', 'NumPy', 'Matplotlib', 'SQLite', 'Docker']
      .find((name) => normalizeQuestion(name) === normalizeQuestion(capability[1]));
    if (profileSkill && matched.some((fact) => fact.id === 'github-public-work')) {
      const projectEvidence = profileSkill === 'TensorFlow' && matched.some((fact) => fact.id === 'srgan-github');
      return {
        answer: projectEvidence
          ? `My public GitHub profile self-lists ${profileSkill}, and the SR_GAN README describes a TensorFlow implementation.`
          : `${profileSkill} is self-listed in my public GitHub profile; the profile listing does not by itself establish project-level experience.`,
        links: projectEvidence ? linksFor(['srgan-github']) : linksFor(['github-public-work']),
      };
    }
  }

  if (!matched.length) {
    return {
      answer: "I don't have that detail on this site yet. Try asking about my projects, internship, education, skills, or certificates.",
      links: linksFor(['contact-route']),
    };
  }

  if (/\b(speak|speaks|spoken language|languages does)\b/.test(normalized) && matched.some((fact) => fact.id === 'resume-languages')) {
    return { answer: QUICK_ANSWERS['resume-languages'], links: linksFor(['resume-languages']) };
  }

  const skillQuestion = matched.some((fact) => ['skills', 'resume-profile', 'resume-languages'].includes(fact.id)) && /\b(does|do|can|is|has)\b/.test(q);
  if (skillQuestion) {
    const listedSkills = ['Spring Boot', 'JavaScript', 'C++', 'Node.js', 'Google Cloud', 'GCP', 'PostgreSQL', 'MongoDB', 'Mongo DB', 'MySQL', 'PL/SQL', 'PLSQL', 'PL SQL', 'SQL', 'Python', 'Java', 'C', 'Django', 'React.js', 'React', 'PyTorch', 'AWS', 'Spring', 'Servlets', 'JSP', 'RAG', 'LangChain', 'Tableau', 'Power BI', 'Excel', 'VLOOKUP', 'XLOOKUP', 'n8n', 'Google Colab', 'VS Code', 'PyCharm', 'English', 'Hindi', 'Punjabi', 'Spanish'];
    const skill = listedSkills
      .filter((name) => !capability || normalizeQuestion(name) === capability[1].trim())
      .find((name) => {
        const phrase = normalizeQuestion(name);
        const start = normalized.indexOf(phrase);
        if (start < 0) return false;
        const before = start === 0 || normalized[start - 1] === ' ';
        const end = start + phrase.length;
        if (!before || (end !== normalized.length && normalized[end] !== ' ')) return false;
        const trailing = normalized.slice(end).trimStart();
        if ((name === 'React' && trailing.startsWith('native')) || (name === 'Google Cloud' && trailing.startsWith('run'))) return false;
        return true;
      });
    if (skill) {
      const answers = {
        Python: 'Yes. I use Python for backend APIs, resume analysis, movie recommendations, and the SRGAN experiment.',
        Java: 'Yes. I have basic Java experience, including Servlet and JSP foundations.',
        'C++': 'Yes. I have used C++ for academic computer-science and algorithm work.',
        C: 'C is included in my programming-language skills.',
        JavaScript: 'Yes. I use JavaScript for interactive web interfaces and portfolio features.',
        SQL: 'Yes. I use SQL and PostgreSQL for relational data and multi-tenant backend modules.',
        PostgreSQL: 'Yes. I built PostgreSQL-backed, tenant-isolated modules at Prodinit.',
        MySQL: 'MySQL is included in my database skills.',
        MongoDB: 'MongoDB is included in my database skills.',
        'Mongo DB': 'MongoDB is included in my database skills.',
        'PL/SQL': 'PL/SQL is included in my database skills.',
        PLSQL: 'PL/SQL is included in my database skills.',
        'PL SQL': 'PL/SQL is included in my database skills.',
        Django: 'Yes. I used Django for the Resume Analyzer and Django REST Framework at Prodinit.',
        React: 'Yes. React.js powers this portfolio’s interactive interface.',
        'React.js': 'React.js powers this portfolio’s interactive interface.',
        PyTorch: 'Yes. I used PyTorch to train the Super-Resolution GAN.',
        AWS: 'Yes. My work includes AWS S3 media storage and an AWS Academy Cloud Architecting credential.',
        'Google Cloud': 'Google Cloud (GCP) is part of the Resume Analyzer AI stack.',
        GCP: 'Google Cloud (GCP) is part of the Resume Analyzer AI stack.',
        'Node.js': 'Node.js is included in my backend technology skills.',
        'Spring Boot': 'Spring Boot is included in my Java backend technology skills.',
        Spring: 'Spring is included in my Java backend technology skills.',
        Servlets: 'Yes. I have worked with Java Servlets and JSP foundations.',
        JSP: 'Yes. I have worked with Java Servlets and JSP foundations.',
        RAG: 'RAG is included in my applied-AI technology skills.',
        LangChain: 'LangChain is included in my applied-AI technology skills.',
        Tableau: 'Yes. Tableau is part of my data-visualization toolkit for dashboards and KPIs.',
        'Power BI': 'Yes. Power BI is part of my business-intelligence and reporting toolkit.',
        Excel: 'My resume lists Excel, including Pivot Tables, VLOOKUP, and XLOOKUP.',
        VLOOKUP: 'My resume lists VLOOKUP among its Excel tools.',
        XLOOKUP: 'My resume lists XLOOKUP among its Excel tools.',
        'n8n': 'n8n is listed under Cloud & Tools in my resume.',
        'Google Colab': 'Google Colab is listed under Cloud & Tools in my resume.',
        'VS Code': 'VS Code is listed under Cloud & Tools in my resume.',
        PyCharm: 'PyCharm is listed under Cloud & Tools in my resume.',
        English: 'My resume lists English as professional.',
        Hindi: 'My resume lists Hindi as native.',
        Punjabi: 'My resume lists Punjabi as fluent.',
        Spanish: 'My resume lists Spanish as intermediate; my credentials separately include Busuu Spanish A1 and A2.',
      };
      const answer = answers[skill];
      const resumeOnlySkills = ['Excel', 'VLOOKUP', 'XLOOKUP', 'n8n', 'Google Colab', 'VS Code', 'PyCharm'];
      const languageSkills = ['English', 'Hindi', 'Punjabi', 'Spanish'];
      const proofIds = languageSkills.includes(skill)
        ? ['resume-languages']
        : resumeOnlySkills.includes(skill)
          ? ['resume-profile']
          : skill === 'Java'
            ? ['skills', 'resume-profile']
            : ['skills'];
      return { answer, links: linksFor(proofIds) };
    }
  }

  if (normalized === normalizeQuestion('Where can I view his certificates?')) {
    return { answer: 'Open the Credentials section to browse Ayan’s 22 certificates and courses.', links: linksFor(['credentials-list']) };
  }

  const wantsOverview = /\b(about yourself|tell me about|summari[sz]e|overview|strongest|why hire|why choose|good fit|stands out|most impressive)\b/.test(q);
  if (wantsOverview && /\b(strongest|best|stands out|most impressive)\b/.test(q) && matched.some((fact) => fact.id === 'resume-analyzer')) {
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
