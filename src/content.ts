/* Single source for the page. Existing text is kept as written. An empty string or empty list is a slot
   that Sett fills from his answers; the page renders nothing for an empty text slot. */

export type Role = {
  place: string
  role: string
  date: string
  logo: string
  nda: boolean
}

export type Project = {
  title: string
  category: string
  role: string
  year: string
  ongoing: boolean
  line: string
  stack: string[]
  details: string[]
  image: string
  video: string
  logo: string
  liveUrl: string
  codeUrl: string
}

export const profile = {
  name: 'SETT PAING HTIN',
  title: '',
  status: 'OPEN TO SOFTWARE ENGINEERING OPPORTUNITIES',
  photo: '/sett-profile.JPG',
  photoAlt: 'Sett Paing Htin at the coast',
  email: 'settpainghtin03@gmail.com',
  githubUrl: 'https://github.com/SettPaingHtin',
  linkedinUrl: 'https://www.linkedin.com/in/settpainghtin',
  resumeUrl: '',
}

export const headings = {
  now: 'Now',
  previously: 'Previously',
  projects: 'Projects',
  signedNda: 'Signed NDA',
  ongoing: 'Ongoing',
  play: 'Play',
  code: 'Code',
}

export const now: Role[] = [
  {
    place: 'Meta',
    role: 'ROBOTICS MANUFACTURING / CONTINGENT WITH FS STUDIO',
    date: 'Dec 2026 – Present',
    logo: '',
    nda: true,
  },
]

export const previously: Role[] = [
  {
    place: 'FinQuantum Dashboard',
    role: 'FULL-STACK DEVELOPMENT / INTERNSHIP',
    date: '',
    logo: '',
    nda: true,
  },
  {
    place: 'UC Santa Cruz',
    role: 'Computer Science: Game Design',
    date: '2026',
    logo: '',
    nda: false,
  },
]

const empty = { role: '', line: '', details: [] as string[], video: '', logo: '', liveUrl: '', ongoing: false }

export const projects: Project[] = [
  {
    ...empty,
    title: 'AI Reliability Lab',
    category: 'AI ENGINEERING / EVALUATION',
    year: '',
    ongoing: true,
    line: 'A platform concept for evaluating AI systems with repeatable tests, quality checks, and visibility into latency and cost.',
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Next.js', 'PostgreSQL', 'Docker'],
    details: [
      'Designed around repeatable evaluation runs and side-by-side model comparisons.',
      'Planned regression checks to help surface changes in output quality.',
      'Intended to make quality, latency, and cost easier to inspect together.',
    ],
    image: '/ai-reliability-lab.png',
    codeUrl: 'https://github.com/SettPaingHtin/ai-reliability-lab',
  },
  {
    ...empty,
    title: 'Abyss Dive',
    category: '',
    year: '2026',
    stack: ['Three.js'],
    image: '/games/abyss-dive.jpg',
    liveUrl: 'https://settpainghtin.github.io/Assignment-5/',
    codeUrl: 'https://github.com/SettPaingHtin/Assignment-5',
  },
  {
    ...empty,
    title: 'Canyon Wolf Rescue',
    category: '',
    year: '2026',
    stack: ['WebGL'],
    image: '/games/canyon-wolf-rescue.jpg',
    liveUrl: 'https://settpainghtin.github.io/Assignment-3/',
    codeUrl: 'https://github.com/SettPaingHtin/Assignment-3',
  },
  {
    ...empty,
    title: 'Midnight Heist',
    category: '',
    year: '2025',
    stack: [],
    image: '/games/midnight-heist.jpg',
    liveUrl: 'https://settpainghtin.github.io/Midnight-Heist/',
    codeUrl: 'https://github.com/SettPaingHtin/Midnight-Heist',
  },
  {
    ...empty,
    title: 'Cosmic Critter Rescue',
    category: '',
    year: '2025',
    stack: ['Phaser 3'],
    image: '/games/cosmic-critter-rescue.jpg',
    liveUrl: 'https://settpainghtin.github.io/Cosmic-Critter-Rescue/',
    codeUrl: 'https://github.com/SettPaingHtin/Cosmic-Critter-Rescue',
  },
  {
    ...empty,
    title: 'Echoes of Verdant Sky',
    category: '',
    year: '2025',
    stack: ['Phaser 3'],
    image: '/games/echoes-of-verdant-sky.jpg',
    liveUrl: 'https://settpainghtin.github.io/Echoes-of-Verdant-Sky/',
    codeUrl: 'https://github.com/SettPaingHtin/Echoes-of-Verdant-Sky',
  },
]

export const photos: { src: string; alt: string }[] = []

export const footer = {
  line: 'Designed & built with care ',
  year: '© 2026',
}
