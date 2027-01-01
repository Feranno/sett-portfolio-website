/* Single source for the page. Existing text is kept as written. An empty string or empty list is a slot
   that Sett fills from his answers; the page renders nothing for an empty text slot. */

/* A row reads: role, the place's logo and name, then "- field", the area of the work. */
export type Role = {
  place: string
  role: string
  field: string
  date: string
  logo: string
}

/* Cards show only `line` under the title row, which keeps each project to at most two lines on a
   desktop screen. `details` and `stack` stay as Sett wrote them and are not rendered.
   `slug` names the card's clip files: public/montages/<slug>.mp4 and its poster <slug>.jpg. */
export type Project = {
  slug: string
  title: string
  category: string
  role: string
  year: string
  ongoing: boolean
  line: string
  stack: string[]
  details: string[]
  image: string
  logo: string
  liveUrl: string
  codeUrl: string
}

export const profile = {
  name: 'SETT PAING HTIN',
  title: 'Software Engineer',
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
  ongoing: 'Ongoing',
  code: 'Code',
}

export const now: Role[] = [
  {
    place: 'Meta',
    role: 'Robotics Manufacturing',
    field: 'Hardware Integration',
    date: 'Dec 2026 – Present',
    logo: '/logos/meta.png',
  },
]

export const previously: Role[] = [
  {
    place: 'Formula Slug',
    role: 'Lead Mechanic',
    field: 'Suspension',
    date: 'Sep 2024 – Sep 2025',
    logo: '/logos/formula-slug.png',
  },
  {
    place: 'FinQuantum Dashboard',
    role: 'Software Engineer Intern',
    field: 'UI/UX',
    date: '',
    logo: '/logos/finquantum.png',
  },
  {
    place: 'UC Santa Cruz',
    role: 'Computer Science',
    field: 'Game Design',
    date: '2026',
    logo: '/logos/ucsc.png',
  },
]

const empty = { role: '', line: '', details: [] as string[], logo: '', liveUrl: '', ongoing: false }

export const projects: Project[] = [
  {
    ...empty,
    slug: 'formula-slug',
    title: 'Formula Slug',
    category: '',
    role: 'Lead Mechanic',
    year: '2025',
    line: "UC Santa Cruz's electric Formula SAE team. Its 2025 car, FS-3, finished in the top 20 overall and top 3 in efficiency at FSAE Michigan.",
    stack: [],
    image: '/formula-slug.jpg',
    logo: '/logos/formula-slug.png',
    liveUrl: 'https://formulaslug.com/',
    codeUrl: '',
  },
  {
    ...empty,
    slug: 'ai-reliability-lab',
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
    slug: 'abyss-dive',
    title: 'Abyss Dive',
    category: '',
    year: '2026',
    line: 'Pilot a research submarine through the deep sea in Three.js, collecting eight glowing specimens and avoiding jellyfish.',
    stack: ['Three.js'],
    image: '/games/abyss-dive.jpg',
    liveUrl: 'https://settpainghtin.github.io/Assignment-5/',
    codeUrl: 'https://github.com/SettPaingHtin/Assignment-5',
  },
  {
    ...empty,
    slug: 'canyon-wolf-rescue',
    title: 'Canyon Wolf Rescue',
    category: '',
    year: '2026',
    line: 'A first-person WebGL game in a desert canyon at night. Find the moonlit wolf and carry its moon fang to the stone altar.',
    stack: ['WebGL'],
    image: '/games/canyon-wolf-rescue.jpg',
    liveUrl: 'https://settpainghtin.github.io/Assignment-3/',
    codeUrl: 'https://github.com/SettPaingHtin/Assignment-3',
  },
  {
    ...empty,
    slug: 'cosmic-critter-rescue',
    title: 'Cosmic Critter Rescue',
    category: '',
    year: '2025',
    line: 'A Phaser 3 arcade shooter where you capture falling gremlins and dodge lasers, with a boss every five levels.',
    stack: ['Phaser 3'],
    image: '/games/cosmic-critter-rescue.jpg',
    liveUrl: 'https://settpainghtin.github.io/Cosmic-Critter-Rescue/',
    codeUrl: 'https://github.com/SettPaingHtin/Cosmic-Critter-Rescue',
  },
  {
    ...empty,
    slug: 'echoes-of-verdant-sky',
    title: 'Echoes of Verdant Sky',
    category: '',
    year: '2025',
    line: 'A Phaser 3 platformer with two levels: one where wind pushes you around and one where platforms crumble under your feet.',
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
