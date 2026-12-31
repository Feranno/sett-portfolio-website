export type Experience = {
  company: string
  role?: string
  date?: string
  category: string
  summary: string
  points: string[]
  stack: string[]
  nda?: boolean
}

export type Project = {
  name: string
  category: string
  description: string
  stack: string[]
  image?: string
  accent: string
  status: string
  details: string[]
  codeUrl?: string
}

export type Game = {
  title: string
  description?: string
  stack: string[]
  image: string
  playUrl: string
  codeUrl: string
}

export const site = {
  email: 'settpainghtin03@gmail.com',
  githubUrl: 'https://github.com/SettPaingHtin',
  linkedinUrl: 'https://www.linkedin.com/in/settpainghtin',
  brandName: 'SETT PAING HTIN',
  brandAria: 'Sett Paing Htin home',
  brandMark: 'S',
  brandDot: '.',
}

export const nav = {
  experience: 'Experience',
  projects: 'Projects',
  games: 'Games & graphics',
  about: 'About',
  skills: 'Skills',
  contact: 'Get in touch',
}

export const hero = {
  eyebrow: 'OPEN TO SOFTWARE ENGINEERING OPPORTUNITIES',
  titleBefore: 'Building software',
  titleMid: 'with ',
  titleAccent: 'purpose.',
  intro: "Hi, I'm Sett, a computer science graduate who enjoys turning complex problems into useful, reliable software.",
  primaryAction: 'Explore my work',
  quietAction: 'Let’s connect',
  basedInLabel: 'BASED IN',
  basedIn: 'San Jose, California',
  educationLabel: 'EDUCATION',
  education: 'UC Santa Cruz · Computer Science: Game Design',
  scrollCue: 'SCROLL TO EXPLORE',
  photoAria: 'Profile photo and developer illustration',
  photoAlt: 'Sett Paing Htin at the coast',
  codeFile: 'developer.ts',
  codeBadge: 'TS',
  codeFooterStatus: 'All systems operational',
  codeLines: [
    [{ t: 'const', c: 'syntax-purple' }, { t: ' ' }, { t: 'engineer', c: 'syntax-blue' }, { t: ' = {' }],
    [{ t: '\u00a0\u00a0focus: ' }, { t: "'full-stack'", c: 'syntax-green' }, { t: ',' }],
    [{ t: '\u00a0\u00a0mindset: ' }, { t: "'keep learning'", c: 'syntax-green' }, { t: ',' }],
    [{ t: '\u00a0\u00a0quality: ' }, { t: 'true', c: 'syntax-orange' }, { t: ',' }],
    [{ t: '\u00a0\u00a0curiosity: ' }, { t: 'Infinity', c: 'syntax-orange' }],
    [{ t: '}' }],
    [],
    [{ t: 'while', c: 'syntax-purple' }, { t: ' (learning) {' }],
    [{ t: '\u00a0\u00a0buildSomethingUseful()' }],
    [{ t: '}' }],
  ] as { t: string; c?: string }[][],
  codeFooterLang: 'UTF-8   TypeScript',
}

export const work = {
  kickerSuffix: 'SELECTED WORK',
  experienceHeading: 'Experience',
  projectsHeading: 'Projects',
  gamesHeading: 'Games & graphics',
  intro: 'A mix of hands-on product development and systems projects I’m building to deepen my engineering skills.',
  signedNda: 'Signed NDA',
  play: 'Play',
  code: 'Code',
  viewProjectOverview: 'View project overview',
  screenshotAltSuffix: 'dashboard preview',
}

export const experiences: Experience[] = [
  {
    company: 'Meta',
    date: 'Dec 2026 – Present',
    category: 'ROBOTICS MANUFACTURING / CONTINGENT WITH FS STUDIO',
    summary: 'Supporting robotic hardware assembly, integration, and testing in a production environment.',
    stack: ['Robotics', 'Hardware Integration', 'Diagnostics', 'Functional Testing'],
    nda: true,
    points: [
      'Supported the assembly, integration, and functional testing of robotic hardware and electromechanical systems in a production environment.',
      'Utilized software tools and diagnostic interfaces to troubleshoot hardware-software integration issues, validate system functionality, and support robotics performance testing.',
    ],
  },
  {
    company: 'FinQuantum Dashboard',
    category: 'FULL-STACK DEVELOPMENT / INTERNSHIP',
    summary: 'Improved a reporting dashboard and helped translate product requirements into practical full-stack features.',
    stack: ['JavaScript', 'TypeScript', 'Remix', 'React', 'MongoDB'],
    nda: true,
    points: [
      'Implemented reporting UI and reusable React hooks.',
      'Improved report loading time by about 33% through server-side caching.',
      'Optimized MongoDB schema and indexing, reducing query execution time by about 40%.',
    ],
  },
]

export const projects: Project[] = [
  {
    name: 'AI Reliability Lab',
    category: 'AI ENGINEERING / EVALUATION',
    description: 'A platform concept for evaluating AI systems with repeatable tests, quality checks, and visibility into latency and cost.',
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Next.js', 'PostgreSQL', 'Docker'],
    image: '/ai-reliability-lab.png',
    accent: 'violet',
    status: 'In progress',
    codeUrl: 'https://github.com/SettPaingHtin/ai-reliability-lab',
    details: [
      'Designed around repeatable evaluation runs and side-by-side model comparisons.',
      'Planned regression checks to help surface changes in output quality.',
      'Intended to make quality, latency, and cost easier to inspect together.',
    ],
  },
]

export const games: Game[] = [
  {
    title: 'Cosmic Critter Rescue',
    stack: ['Phaser 3'],
    image: '/games/cosmic-critter-rescue.jpg',
    playUrl: 'https://settpainghtin.github.io/Cosmic-Critter-Rescue/',
    codeUrl: 'https://github.com/SettPaingHtin/Cosmic-Critter-Rescue',
  },
  {
    title: 'Midnight Heist',
    stack: [],
    image: '/games/midnight-heist.jpg',
    playUrl: 'https://settpainghtin.github.io/Midnight-Heist/',
    codeUrl: 'https://github.com/SettPaingHtin/Midnight-Heist',
  },
  {
    title: 'Echoes of Verdant Sky',
    stack: ['Phaser 3'],
    image: '/games/echoes-of-verdant-sky.jpg',
    playUrl: 'https://settpainghtin.github.io/Echoes-of-Verdant-Sky/',
    codeUrl: 'https://github.com/SettPaingHtin/Echoes-of-Verdant-Sky',
  },
  {
    title: 'Abyss Dive',
    stack: ['Three.js'],
    image: '/games/abyss-dive.jpg',
    playUrl: 'https://settpainghtin.github.io/Assignment-5/',
    codeUrl: 'https://github.com/SettPaingHtin/Assignment-5',
  },
  {
    title: 'Canyon Wolf Rescue',
    stack: ['WebGL'],
    image: '/games/canyon-wolf-rescue.jpg',
    playUrl: 'https://settpainghtin.github.io/Assignment-3/',
    codeUrl: 'https://github.com/SettPaingHtin/Assignment-3',
  },
]

export const modal = {
  scopeLabel: 'SCOPE & DIRECTION',
  closeAria: 'Close project details',
  close: 'Close overview',
}

export const about = {
  kicker: 'A LITTLE ABOUT ME',
  heading: 'Curious by default',
  mark: '“',
  statementBefore: 'I like understanding ',
  statementAccent: 'how things work',
  statementAfter: ' — then making them work better.',
  body: [
    'I graduated from UC Santa Cruz with a degree in Computer Science: Game Design. My experience spans full-stack web development, database performance, and user-focused interfaces. Outside of shipping features, I’m interested in the engineering behind dependable systems.',
    'I value clear communication, thoughtful implementation, and learning from feedback. I’m looking for a team where I can contribute, grow, and build software people can rely on.',
  ],
  education: {
    logoAria: 'UC Santa Cruz wordmark',
    logoSlug: 'UC',
    logoWordmark: 'SANTA CRUZ',
    label: 'EDUCATION',
    nameLine1: 'University of California,',
    nameLine2: 'Santa Cruz',
    degree: 'B.S. Computer Science: Game Design',
    honors: 'Dean’s Honors',
    year: '2026',
    watermark: 'UCSC',
  },
}

export const skillsSection = {
  kicker: 'TOOLKIT',
  heading: 'Tools I work with',
  intro: 'A practical toolkit built through coursework, projects, and internship experience.',
  learn: 'Learn. Build.',
  improve: 'Improve.',
  blurb: 'I’m comfortable moving between UI details and backend logic, and I keep expanding my toolkit through hands-on projects.',
}

export const skills = [
  { label: 'Languages', items: ['C++', 'Python', 'TypeScript', 'JavaScript', 'Java', 'C#'] },
  { label: 'Frameworks & Libraries', items: ['React', 'Remix', 'FastAPI', 'Unity', 'Phaser', 'Three.js', 'WebGL'] },
  { label: 'Databases & Caching', items: ['MongoDB', 'PostgreSQL', 'Redis'] },
  { label: 'DevOps & Infrastructure', items: ['GitHub Actions', 'Docker', 'AWS'] },
  { label: 'Developer Tools', items: ['Git', 'GitHub', 'VS Code', 'Linux'] },
]

export const contact = {
  kicker: 'NEXT STEP',
  headingBefore: 'Let’s build something',
  headingAccent: 'meaningful.',
  body: 'I’m looking for opportunities to contribute to a thoughtful engineering team. If my background looks like a fit, I’d love to hear from you.',
  copy: 'Copy email address',
  copied: 'Email copied',
  send: 'Send an email',
}

export const footer = {
  copy: 'Designed & built with care ',
  year: '© 2026',
  githubAria: 'GitHub profile',
  linkedinAria: 'LinkedIn profile',
  emailAria: 'Email',
}
