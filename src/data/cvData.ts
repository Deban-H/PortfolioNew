export interface ResearchPaper {
  id: string;
  title: string;
  role: string;
  period: string;
  authors: string;
  institution: string;
  status: string;
  category: 'multi-agent' | 'ai-safety' | 'clinical-ml';
  venueLink?: { label: string; url: string }[];
  summary: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
}

export interface Internship {
  id: string;
  role: string;
  company: string;
  mode: string;
  period: string;
  bullets: string[];
}

export interface EngineeringProject {
  id: string;
  title: string;
  context: string;
  period: string;
  summary: string;
  bullets: string[];
  stack: string[];
}

export interface HostedGame {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  image: string;
  controls: string;
  mechanics: string[];
  highlightMetric: string;
}

export interface WorldLandmark {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  x: number;
  y: number;
  accent: string;
  targetSection: string;
  summary: string;
  keyFacts: string[];
  actionLabel: string;
  externalLinks?: { label: string; url: string }[];
}

export const DOLL_POSES = {
  hello: '/src/assets/images/doll_light_hello_1797258025209.jpg',
  thinking: '/src/assets/images/doll_light_thinking_1797258026598.jpg',
  clicking: '/src/assets/images/doll_light_clicking_1797258024483.jpg',
  goodbye: '/src/assets/images/doll_light_goodbye_1797258027351.jpg',
};

export const ROBOTICS_HIGHLIGHTS = [
  {
    title: 'Micromouse Challenge',
    category: 'Autonomous Maze Navigation',
    description:
      'Designed and tested autonomous maze-solving robotics navigation logic combining sensor feedback, path memory, and rapid turn calibration.',
  },
  {
    title: "Robo Soccer (Prometeo'25)",
    category: 'Competitive Robotics · IIT Jodhpur Fest',
    description:
      'Engineered and piloted a competitive robotic soccer platform under real-time arena constraints, multi-bot collision avoidance, and ball control.',
  },
  {
    title: 'Capture the Flag (Cursed Code)',
    category: 'Cybersecurity & Systems Challenge',
    description:
      'Solved time-boxed reverse-engineering, logic exploitation, and systems security challenges in competitive CTF play.',
  },
];

export const PROFILE = {
  name: 'Debanjana Barua',
  tagline: 'B.Tech Computer Science & Engineering · First-Author AI Researcher · UK Design Patent Holder',
  location: 'Bhubaneswar, India',
  university: 'KIIT Deemed to be University (Kalinga Institute of Industrial Technology)',
  degree: 'Bachelor of Technology (B.Tech) in Computer Science and Engineering (Degree in progress)',
  years: '2023 – 2027',
  cgpa: '8.59 / 10',
  emails: ['hridi.debanjana@gmail.com', 'itshridi21@gmail.com'],
  phones: ['+91 7682939474', '+880 1973497656'],
  links: {
    pdfCv: '/assets/aistudio/CVver1_1a85fa3e.pdf',
    linkedin: 'https://www.linkedin.com/in/debanjana-barua-84a2b5365/',
    github: 'https://github.com/Deban-H',
    originalPortfolio: 'https://debanjana-portfolio.netlify.app/portfolio.html',
    simplePortfolio: 'https://porfolio-debanjana.my.canva.site/',
  },
  portraitImage: '/assets/aistudio/pf4_a6877a85.jpg',
  patentImage: '/src/assets/images/patent_hub_isometric_1797255349725.jpg',
};

export const COURSEWORK = [
  'Artificial Intelligence',
  'Machine Learning',
  'Deep Learning',
  'Generative AI',
  'Robotics',
  'Data Structures & Algorithms',
  'DBMS',
  'Computational Intelligence',
  'Distributed Systems',
  'Software Engineering',
  'Operating Systems',
  'Computer Networks',
  'Cloud Computing',
  'Object Oriented Programming (Java)',
  'Automata & Formal Language',
  'Linear Algebra',
  'Probability and Statistics',
  'Application Development',
  'Computer Organization and Architecture',
  'Design and Analysis of Algorithms',
];

export const RESEARCH_PAPERS: ResearchPaper[] = [
  {
    id: 'dahp',
    title: 'Density Adaptive Hybrid Protocol for Multi-Agent Systems',
    role: 'First Author',
    period: 'Aug 2025 – Mar 2026',
    authors: 'Debanjana Barua, Prof. Dr. Prasant Kumar Pattnaik, Dr. Suneeta Mohanty, Prof. Bhupati Bhusan Mishra',
    institution: 'KIIT',
    status: 'Accepted and Presented at 5CSCT 2026 · Springer SIST Series · NIT Sikkim',
    category: 'multi-agent',
    venueLink: [
      { label: 'Springer SIST Series', url: 'https://www.springer.com/series/8767' },
      { label: 'NIT Sikkim Venue', url: 'https://en.wikipedia.org/wiki/National_Institutes_of_Technology' },
    ],
    summary:
      'Designed the Density Adaptive Hybrid Protocol (DAHP), dynamically switching between Contract Net Protocol (CNP) and Asynchronous Backtracking-based Distributed Constraint Satisfaction (DCSP) via constraint density, hysteresis, and warm-start assignment handover.',
    highlights: [
      'Compared CNP with Asynchronous Backtracking-based DCSP across uniform allocation, hierarchical task decomposition, and dynamic adaptation benchmarks (Python, SPADE; 50 runs per condition).',
      'At constraint density 0.4, CNP cut message complexity by 28.9–35.0% and convergence time by 48.8–52.0%, while DCSP delivered 6.8–24.1% higher resource utilization with 100 agents.',
      'DAHP achieved mean utilization 0.73 (CNP 0.64, DCSP 0.75) and 44.7% faster convergence than DCSP (1489 ms vs. 2691 ms).',
    ],
    metrics: [
      { label: 'Convergence Speedup', value: '44.7% faster' },
      { label: 'DAHP vs DCSP Time', value: '1489 ms vs 2691 ms' },
      { label: 'Mean Utilization', value: '0.73' },
    ],
  },
  {
    id: 'debanas',
    title: 'DEBANAS: A Verification-Oriented Architecture for Trustworthy LLMs',
    role: 'First Author',
    period: 'Feb 2026 – May 2026',
    authors: 'Debanjana Barua, Dr. Sumana De',
    institution: 'KIIT',
    status: 'Under review, IEEE publications',
    category: 'ai-safety',
    summary:
      'Proposed DEBANAS, a seven-layer verify-then-generate architecture with formal algorithms and a phased implementation roadmap to prevent hallucination, prompt manipulation, and miscalibrated certainty in large language models.',
    highlights: [
      'Seven verification layers: Reality Verification, Intent Classification, Ethical Boundary Firewall, Requirement Verification, Confidence Calibration, Self-Reference Neutrality, and Memory Meta-Cognition.',
      'Evaluated ChatGPT 5.2, Gemini 3, DeepSeek V3.2, and Perplexity Pro on 100 structured prompts across six failure categories.',
      'Measured baseline failure gaps: 8% reality-checking accuracy, 32% manipulation resistance, 60% requirement compliance, 35% instruction retention, and 5% confidence calibration.',
    ],
    metrics: [
      { label: 'Architecture Depth', value: '7 layers' },
      { label: 'Prompts Audited', value: '100 prompts' },
      { label: 'Baseline Calibration', value: '5%' },
    ],
  },
  {
    id: 'safe-demo',
    title: 'Behavioral Trust Estimation in Imitation Learning for Trustworthy Human-AI Collaboration',
    role: 'First Author',
    period: 'Jul 2026 – Nov 2026',
    authors: 'Debanjana Barua, Dr. Suneeta Mohanty, Prof. Dr. Prasant Kumar Pattnaik, Dr. Bhaswati Sahoo',
    institution: 'KIIT',
    status: 'Under review at an IEEE proceedings',
    category: 'ai-safety',
    summary:
      'Built SAFE-DEMO, a trust-aware validation layer for behavior cloning that scores full demonstration trajectories on goal consistency, recovery, persistence, and safety, separating honest mistakes from poisoned rollouts.',
    highlights: [
      'Classifies whole trajectories into Trusted, Questionable, and Malicious tiers rather than discarding imperfect human demonstrations blindly.',
      'Reached 0.974 macro-F1 on a 300-trajectory benchmark; standard anomaly filters discarded 96.8% of honest mistakes, while SAFE-DEMO quarantined and salvaged them.',
      'Raised task success by 22.9% and cut unsafe rollouts from 22.5% to 0% in a 2D reaching simulation; synthesized 30+ studies across LfD, RLHF, dataset poisoning, and trustworthy AI.',
    ],
    metrics: [
      { label: 'Benchmark Macro-F1', value: '0.974' },
      { label: 'Task Success Gain', value: '+22.9%' },
      { label: 'Unsafe Rollouts', value: '22.5% → 0%' },
    ],
  },
  {
    id: 'cross-cancer',
    title: 'Machine Learning for Cross-Cancer Recurrence Prediction across 9 cancer types',
    role: 'First Author',
    period: 'Aug 2026 – Dec 2026',
    authors: 'Debanjana Barua, Monali Gupta, Dr. Krishna Chakravarty',
    institution: 'KIIT',
    status: 'Submitted to an IEEE publications',
    category: 'clinical-ml',
    summary:
      'Developing interpretable, clinically calibrated survival and recurrence-prediction models spanning nine distinct cancer cohorts using SHAP and LIME attribution.',
    highlights: [
      'Reviewing existing recurrence-prediction models to identify gaps in accuracy, interpretability, and cross-cohort generalization.',
      'Developing and comparing logistic regression, Cox proportional hazards models, and tree-based methods on clinically relevant features with SHAP and LIME to identify key drivers of recurrence risk.',
      'Evaluating predictive performance, calibration, and external or temporal validation.',
    ],
    metrics: [
      { label: 'Cancer Cohorts', value: '9 types' },
      { label: 'Explainability', value: 'SHAP + LIME' },
      { label: 'Validation', value: 'External & Temporal' },
    ],
  },
  {
    id: 'avca',
    title: 'Adversarially Verifiable Collective Autonomy (AVCA)',
    role: 'First Author',
    period: 'Dec 2026 – In progress',
    authors: 'Debanjana Barua, Prof. Dr. Prasant Kumar Pattnaik, Dr. Suneeta Mohanty',
    institution: 'KIIT',
    status: 'Ongoing Research Project',
    category: 'multi-agent',
    summary:
      'Investigating trust and safety in multi-agent systems operating under compromised agents, falsified data, and unreliable communication using Dynamic Proof-Carrying Safety Contracts.',
    highlights: [
      'Developing Dynamic Proof-Carrying Safety Contracts binding consequential agent actions to verifiable identity, delegated permissions, task scope, data provenance, and environmental state.',
      'Designing mechanisms for periodic delegation-chain validation, downstream revocation propagation, and secure task continuation by unaffected agents.',
      'Formulating formal properties of delegation restriction, effective revocation, data provenance, and task-continuation integrity with adversarial evaluations against static centralized approaches.',
    ],
    metrics: [
      { label: 'Core Mechanism', value: 'Safety Contracts' },
      { label: 'Threat Model', value: 'Byzantine Agents' },
      { label: 'Status', value: 'Active' },
    ],
  },
];

export const PATENT_DESIGN = {
  title: 'Multi-Agent Gaming Coordination Computer Hub',
  registration: 'UK registered design',
  grantDate: '16 Feb 2026',
  summary:
    'Conceived and designed an original computer hub that coordinates multiple agents within gaming environments, securing official UK registration on 16 Feb 2026.',
  significance:
    'Bridges two core research interests—multi-agent coordination and interactive game systems—sitting directly alongside algorithmic work on agent task allocation and negotiation protocols.',
};

export const PRESENTATIONS = [
  {
    title: 'Density-Adaptive Hybrid Protocol for Multi-Agent Systems',
    type: 'Research Presentation',
    venue: '5th CSCT 2026, NIT Sikkim',
    date: 'December 12–13, 2026',
    note: 'Recognized for an excellent research presentation, receiving positive feedback from the conference committee.',
  },
  {
    title: 'A Conceptual Architectural Framework for Artificial Superintelligence (ASI)',
    type: 'Oral Presentation',
    venue: '22nd ICDCIT 2026 Research Symposium',
    date: 'January 18, 2026',
    note: 'Oral presentation examining architectural governance and verification horizons for advanced AI systems.',
  },
];

export const INTERNSHIPS: Internship[] = [
  {
    id: 'pratinik',
    role: 'Artificial Intelligence Intern',
    company: 'Pratinik Infotech',
    mode: 'Remote',
    period: 'Jun 2026 – Jul 2026',
    bullets: [
      'Developed an AI-based predictive maintenance system for industrial equipment that forecasts failures before they occur; collected, preprocessed, and engineered features from sensor data to train and evaluate models.',
      'Implemented real-time monitoring and alerting for equipment health and built a visualization dashboard for maintenance planning.',
      'Delivered a technical research report covering methodology, results, limitations, business impact, and deployment recommendations.',
    ],
  },
  {
    id: 'growthlink-ds',
    role: 'Data Science Intern',
    company: 'GrowthLink',
    mode: 'Remote',
    period: 'Feb 2025 – Mar 2025',
    bullets: [
      'Built a Java-based predictive engine for movie-rating classification on real-world datasets, achieving over 82% accuracy.',
      'Reduced data-handling time by 35% with an optimized preprocessing pipeline; ran statistical analysis and visualization to evaluate model behavior.',
    ],
  },
  {
    id: 'growthlink-web',
    role: 'Web Development Intern',
    company: 'GrowthLink',
    mode: 'Remote',
    period: 'Feb 2025 – Mar 2025',
    bullets: [
      'Rebuilt a legacy website from scratch in HTML, CSS, and JavaScript as a responsive platform, cutting page-load time by over 50%.',
      'Implemented reusable UI components and optimized front-end behavior for usability and performance.',
    ],
  },
];

export const PROJECTS: EngineeringProject[] = [
  {
    id: 'predictive-maintenance',
    title: 'AI Predictive Maintenance System',
    context: 'Pratinik Infotech',
    period: 'Jun – Jul 2026',
    summary:
      'End-to-end industrial telemetry platform forecasting equipment failures with ML models, FastAPI serving, and live alerting.',
    bullets: [
      'Built feature engineering pipelines, ML failure-prediction models, a FastAPI backend, and a live monitoring dashboard.',
      'Added real-time alerting converting model output into proactive maintenance recommendations, backed by a technical deployment report.',
    ],
    stack: ['Python', 'FastAPI', 'Machine Learning', 'Sensor Telemetry'],
  },
  {
    id: 'move-pricer',
    title: 'Move-Pricer AI Agent',
    context: 'MIT AI Hackathon',
    period: 'Hackathon Build',
    summary:
      'Voice-enabled price intelligence platform that improved moving-cost estimation accuracy by 78% across routes.',
    bullets: [
      'Led full-stack development independently across UI, routing logic, and backend, delivering 60% faster responses than baseline tools.',
      'Engineered an automated price-discovery engine with CSV export, cutting manual data entry by 65% and boosting analyst efficiency.',
    ],
    stack: ['Voice AI', 'Full-Stack', 'Route Pricing Engine', 'CSV Export'],
  },
  {
    id: 'image-authenticity',
    title: 'Image Authenticity Checker (Real vs. Fake)',
    context: 'CI Coursework · Team of 10',
    period: 'Deep Learning',
    summary:
      'TensorFlow CNN classifier distinguishing authentic vs. synthetic/manipulated imagery at 99% training and 84% validation accuracy.',
    bullets: [
      'Built normalization, augmentation, and resizing pipelines improving robustness by 27% on noisy datasets and cutting training time by 35%.',
      'Owned the full workflow from training and evaluation to inference, iterating experimentally within a 10-person engineering team.',
    ],
    stack: ['TensorFlow', 'CNN', 'Computer Vision', 'Data Augmentation'],
  },
  {
    id: 'music-mashup',
    title: 'Music MashUp Website',
    context: 'Self Project · Netlify',
    period: 'Web Audio',
    summary:
      'Browser-based real-time frequency visualizer (92% waveform-rendering accuracy) with built-in multi-track audio merging.',
    bullets: [
      'Engineered client-side real-time audio analysis and custom audio merging workflows in the browser.',
      'Deployed via GitHub and Netlify at 99.9% uptime while cutting page-load times by 35%.',
    ],
    stack: ['JavaScript', 'Web Audio API', 'Canvas', 'Netlify'],
  },
];

export const HOSTED_GAMES: HostedGame[] = [
  {
    id: 'combat',
    title: '1-on-1 Combat Game',
    subtitle: 'Two-Player Martial Arts Duel',
    url: 'https://fighting-game-1on1.netlify.app/hyp.html',
    image: '/src/assets/images/game_combat_duel_1797255349075.jpg',
    controls: 'Keyboard two-player combat (P1 WASD + Attack / P2 Arrows + Attack)',
    mechanics: [
      'Two-player combat with responsive key-based controls and hitboxes',
      'Real-time collision detection, health bars, and round timer state machine',
      'Optimized frame rendering and event handling (+87% performance gain)',
    ],
    highlightMetric: '2P Local Duel · 87% Perf Optimization',
  },
  {
    id: 'space',
    title: 'Hyperblaster Space Shooter',
    subtitle: 'AI-Driven Arcade Interceptor',
    url: 'https://hyperblaster-game.netlify.app/hyperblaster.html',
    image: '/src/assets/images/game_space_shooter_1797255351172.jpg',
    controls: 'Arrow keys / WASD movement + Spacebar plasma fire',
    mechanics: [
      'AI-driven enemy wave formations and pursuit trajectories',
      'Real-time projectile collision, damage systems, and score progression',
      'Built from scratch in vanilla JavaScript and HTML5 Canvas',
    ],
    highlightMetric: 'AI Enemy Waves · 60 FPS Canvas',
  },
  {
    id: 'escape',
    title: 'Block Escape Survival',
    subtitle: 'Kinetic Obstacle Survival',
    url: 'https://survival-game-bydeban.netlify.app/survive.html',
    image: '/src/assets/images/game_block_escape_1797255349672.jpg',
    controls: 'Directional movement & timing evasion',
    mechanics: [
      'Dynamic obstacle spawning with escalating velocity curves',
      'Precision bounding-box collision detection and instant restart loop',
      'Zero-dependency HTML5 Canvas game-state architecture',
    ],
    highlightMetric: 'Real-Time Survival · Custom Engine',
  },
];

export const COMPETITIONS_LIST = [
  { name: 'SheCode Hackathon', group: 'Hackathons' },
  { name: 'HackAthena25', group: 'Hackathons' },
  { name: 'AI-volution: Future Proof Hackathon', group: 'Hackathons' },
  { name: 'Cursed Code', group: 'Hackathons' },
  { name: 'Pixel AI Hackathon', group: 'Hackathons' },
  { name: 'Ignithon', group: 'Hackathons' },
  { name: 'Dev Heat Hackathon', group: 'Hackathons' },
  { name: 'Brewing Codes 3.0', group: 'Hackathons' },
  { name: 'Providence LEAP Ideathon', group: 'Hackathons' },
  { name: 'Tech Savishkaar 3.0', group: 'Hackathons' },
  { name: 'EnCode 2025', group: 'Hackathons' },
  { name: 'OpenCode 2024', group: 'Hackathons' },
  { name: 'MIT AI Hackathon (Move-Pricer AI)', group: 'Hackathons' },
  { name: 'Micromouse Challenge', group: 'Robotics & Security' },
  { name: "Robo Soccer (Prometeo'25)", group: 'Robotics & Security' },
  { name: 'Capture the Flag (Cursed Code)', group: 'Robotics & Security' },
  { name: 'Schbang X Marksoc SBSC National Case Competition', group: 'Honors & Design' },
  { name: 'UK Registered Patent Design (16 Feb 2026)', group: 'Honors & Design' },
  { name: 'Young Achiever · Chittagong Science Foundation (UNESCO World Science Day 2019)', group: 'Honors & Design' },
];

export const TEST_SCORES = [
  {
    exam: 'TOEFL iBT (new 1–6 scale)',
    date: '9 Sept 2026',
    overall: '5.0 / 6.0',
    breakdown: 'Reading 5.0 · Listening 5.5 · Writing 4.5 · Speaking 5.5',
    url: 'https://drive.google.com/file/d/15RjP3N3WNoOFrM3pq2uVV_Q2Fqs2O_FO/view?usp=drive_link',
  },
  {
    exam: 'IELTS Academic',
    date: '11 Aug 2024',
    overall: '7.5 / 9.0',
    breakdown: 'Reading 8.0 · Listening 7.5 · Writing 6.5 · Speaking 7.0',
    url: 'https://drive.google.com/file/d/1bMNFhcq9Jm4v-pq-AeCLh4pBxG88UboM/view?usp=sharing',
  },
];

export const SKILLS_GROUPS = [
  {
    category: 'Types of Work',
    items:
      'Original research and academic writing; multi-agent simulation; LLM evaluation and AI safety; imitation learning; clinical ML; full-stack AI systems; deep learning; data science; web and game development; patent design; hackathon prototyping',
  },
  {
    category: 'Programming & Web',
    items: 'Python, Java, C, JavaScript, ReactJS, HTML, CSS, SQL, Java Swing, API Integration, Responsive Web Design',
  },
  {
    category: 'AI, ML & Data',
    items:
      'Machine Learning, Deep Learning, NLP, LLMs, Reinforcement Learning, TensorFlow, Data Analysis, Statistical Analysis, Data Visualization, Computational Intelligence',
  },
  {
    category: 'CS Fundamentals',
    items:
      'Data Structures & Algorithms, OOP, DBMS, Operating Systems, Software Engineering, Computer Networks, Distributed Systems',
  },
  {
    category: 'Languages',
    items: 'English (Fluent), Bengali (Native), Hindi, German',
  },
  {
    category: 'Tools & Platforms',
    items: 'Git, GitHub, VS Code, PyCharm, IntelliJ, Anaconda, MySQL, Netlify, Canva, Adobe Illustrator',
  },
];

export const VOLUNTEERING = [
  {
    org: 'KHWAAB Society of Social Responsibilities, KIIT University',
    period: '2024 – Present',
    bullets: [
      'Lead community initiatives in social welfare, blood donation, and poverty alleviation, turning concern into organized, hands-on action.',
      'Plan and run outreach programs with cross-functional teams, coordinating volunteers and keeping execution aligned from idea to event day.',
      'Taught a series of lessons on space and satellites to eighth-grade students from an under-resourced village using everyday analogies like cartoon gravity scenes.',
      'Communicate across diverse communities, listening first and adapting technical ideas to the audience.',
    ],
  },
  {
    org: 'Bangladesh Girls Guide Cooperation',
    period: '2015 – 2020',
    bullets: [
      'Participated in five years of leadership, discipline, and teamwork programs encouraging youth participation and community awareness.',
      'Collaborated on educational and civic initiatives, sharing leadership and developing empathy and civic responsibility.',
    ],
  },
];

export const WORLD_LANDMARKS: WorldLandmark[] = [
  {
    id: 'origin',
    index: '01',
    title: 'Origin Hall',
    subtitle: 'B.Tech CSE · KIIT · CGPA 8.59',
    category: 'Education & Test Scores',
    x: 130,
    y: 120,
    accent: '#D4A853',
    targetSection: '#ledger',
    summary:
      'Bachelor of Technology in Computer Science & Engineering (2023–2027) at KIIT Deemed to be University, maintaining an 8.59/10 CGPA across 20 core AI, Robotics, Distributed Systems, and Theory courses.',
    keyFacts: [
      'CGPA: 8.59 / 10 across 20 core CS & AI courses',
      'IELTS Overall 7.5 (Reading 8.0, Listening 7.5) · TOEFL iBT 5.0 / 6.0',
      'Languages: English (Fluent), Bengali (Native), Hindi, German',
    ],
    actionLabel: 'Inspect Transcript & Scores',
    externalLinks: [
      { label: 'View TOEFL Score ↗', url: 'https://drive.google.com/file/d/15RjP3N3WNoOFrM3pq2uVV_Q2Fqs2O_FO/view?usp=drive_link' },
      { label: 'View IELTS Score ↗', url: 'https://drive.google.com/file/d/1bMNFhcq9Jm4v-pq-AeCLh4pBxG88UboM/view?usp=sharing' },
    ],
  },
  {
    id: 'multi-agent',
    index: '02',
    title: 'Multi-Agent Arena',
    subtitle: 'DAHP Springer Paper · AVCA',
    category: 'Multi-Agent Research',
    x: 340,
    y: 100,
    accent: '#38BDF8',
    targetSection: '#research',
    summary:
      'First-author research on Density Adaptive Hybrid Protocol (DAHP) accepted at 5CSCT 2026 (Springer SIST, NIT Sikkim) plus ongoing work on Adversarially Verifiable Collective Autonomy (AVCA).',
    keyFacts: [
      'DAHP cuts convergence time by 44.7% vs DCSP (1489 ms vs 2691 ms)',
      'Recognized for an excellent research presentation at 5th CSCT 2026',
      'AVCA builds Dynamic Proof-Carrying Safety Contracts against compromised agents',
    ],
    actionLabel: 'Run Live DAHP Simulator',
    externalLinks: [{ label: 'Springer SIST Series ↗', url: 'https://www.springer.com/series/8767' }],
  },
  {
    id: 'trust-citadel',
    index: '03',
    title: 'AI Safety Citadel',
    subtitle: 'DEBANAS · SAFE-DEMO · Oncology ML',
    category: 'Trustworthy AI & Clinical ML',
    x: 560,
    y: 115,
    accent: '#F43F5E',
    targetSection: '#research',
    summary:
      'Three first-author IEEE-submitted/under-review manuscripts tackling 7-layer LLM verification (DEBANAS), behavioral trust in imitation learning (SAFE-DEMO), and 9-cancer recurrence prediction.',
    keyFacts: [
      'DEBANAS audited ChatGPT 5.2, Gemini 3, DeepSeek V3.2 & Perplexity Pro on 100 prompts',
      'SAFE-DEMO achieved 0.974 macro-F1 & cut unsafe rollouts from 22.5% to 0%',
      'Cross-Cancer ML compares Cox & tree models with SHAP/LIME across 9 cancers',
    ],
    actionLabel: 'Test DEBANAS Gauntlet',
  },
  {
    id: 'patent-foundry',
    index: '04',
    title: 'UK Patent Foundry',
    subtitle: 'Registered Design · Granted Feb 2026',
    category: 'Intellectual Property & Talks',
    x: 745,
    y: 145,
    accent: '#EAB308',
    targetSection: '#patent',
    summary:
      'Original UK Registered Patent Design for a Multi-Agent Gaming Coordination Computer Hub (granted 16 Feb 2026), bridging multi-agent coordination with interactive gaming hardware.',
    keyFacts: [
      'Granted UK Design Registration on 16 Feb 2026',
      'Oral Presentation on ASI Architectural Framework at 22nd ICDCIT 2026',
      'Research Presentation recognized at 5th CSCT 2026, NIT Sikkim',
    ],
    actionLabel: 'Inspect Patent Blueprint',
  },
  {
    id: 'industry-guild',
    index: '05',
    title: 'Industry Guild',
    subtitle: 'Pratinik Infotech · GrowthLink',
    category: 'Work Experience',
    x: 185,
    y: 310,
    accent: '#10B981',
    targetSection: '#experience',
    summary:
      'Three engineering & research internships spanning industrial AI predictive maintenance (Pratinik Infotech), Java predictive modeling (GrowthLink Data Science), and full front-end rebuilds (GrowthLink Web).',
    keyFacts: [
      'AI Intern: Industrial sensor predictive maintenance + live alert dashboard',
      'Data Science Intern: Java movie-rating classifier (>82% acc, -35% handling time)',
      'Web Dev Intern: Scratch HTML/CSS/JS rebuild cutting page load by >50%',
    ],
    actionLabel: 'Review Internships',
  },
  {
    id: 'engineering-forge',
    index: '06',
    title: 'Hackathon Forge',
    subtitle: 'MIT AI Hackathon · 24 Certs',
    category: 'Engineering & Competitions',
    x: 415,
    y: 285,
    accent: '#FB923C',
    targetSection: '#experience',
    summary:
      'Full-stack AI systems and 24 hackathons/certifications, highlighted by Move-Pricer AI Agent (MIT AI Hackathon), TensorFlow Image Authenticity CNN, Music MashUp, and Micromouse/Robo Soccer.',
    keyFacts: [
      'Move-Pricer AI Agent: +78% route pricing accuracy, 60% faster responses',
      'Image Authenticity CNN: 99% train / 84% val accuracy, +27% noisy robustness',
      '24 hackathons, CTF, robotics & national case competitions',
    ],
    actionLabel: 'Explore Engineering Builds',
  },
  {
    id: 'arcade-pavilion',
    index: '07',
    title: '2D Arcade Pavilion',
    subtitle: '3 Hosted JavaScript Canvas Games',
    category: 'Interactive 2D Games',
    x: 625,
    y: 325,
    accent: '#A855F7',
    targetSection: '#arcade',
    summary:
      'Three browser-based 2D games engineered from scratch in JavaScript & HTML5 Canvas—featuring AI enemy movement, two-player local combat, collision physics, and an 87% rendering optimization.',
    keyFacts: [
      '1-on-1 Combat Game · Hyperblaster Space Shooter · Block Escape Survival',
      'Playable directly via live Netlify links AND built-in instant mini-arcade',
      '87% performance improvement via optimized canvas loop & event handling',
    ],
    actionLabel: 'Enter 2D Arcade Pavilion',
    externalLinks: [
      { label: 'Combat Game ↗', url: 'https://fighting-game-1on1.netlify.app/hyp.html' },
      { label: 'Space Shooter ↗', url: 'https://hyperblaster-game.netlify.app/hyperblaster.html' },
      { label: 'Block Escape ↗', url: 'https://survival-game-bydeban.netlify.app/survive.html' },
    ],
  },
  {
    id: 'civic-courtyard',
    index: '08',
    title: 'Civic Courtyard',
    subtitle: 'KHWAAB · Girls Guide · UNESCO',
    category: 'Leadership & Outreach',
    x: 775,
    y: 310,
    accent: '#2DD4BF',
    targetSection: '#ledger',
    summary:
      'Community leadership with KHWAAB Society of Social Responsibilities (2024–Present)—including teaching space & satellites to rural 8th graders—plus 5 years in Bangladesh Girls Guide Cooperation.',
    keyFacts: [
      'Taught space & satellite science to under-resourced village 8th-grade students',
      'Led blood donation, social welfare & poverty alleviation drives at KIIT',
      'Young Achiever, Chittagong Science Foundation (UNESCO World Science Day 2019)',
    ],
    actionLabel: 'Read Leadership Record',
  },
];
