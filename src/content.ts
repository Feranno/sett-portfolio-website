/* Single source for the page. An empty string or empty list is a slot that Sett fills from his
   answers; the page renders nothing for an empty text slot. */

export type Role = {
  place: string
  role: string
  logo: string
  nda: boolean
}

/* Cards show only `line` under the title row; each `line` fits in two lines on a desktop screen.
   `details` and `stack` stay as Sett wrote them and are not rendered.
   `slug` names the card's clip files: public/montages/<slug>.mp4 and its poster <slug>.jpg.
   A clip loops while its card is active, unless `clipOnce` is set: then it plays one time and the
   card goes back to its poster. */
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
  clipOnce: boolean
}

export const profile = {
  name: 'Sett Paing Htin',
  title: 'Software Engineer',
  photo: '/sett-profile.JPG',
  photoAlt: 'Sett Paing Htin at the coast',
  email: 'settpainghtin03@gmail.com',
  githubUrl: 'https://github.com/SettPaingHtin',
  linkedinUrl: 'https://www.linkedin.com/in/settpainghtin',
  resumeUrl: '',
}

/* The contact address is written as a string expression in code type and is not a mailto link,
   so it sits apart from the last paragraph's words and the page joins them. */
export const intro = {
  paragraphs: [
    "Hi! I'm Sett Paing Htin.",
    "I recently graduated from UC Santa Cruz as part of its class of 2026. I'm an avid programmer and car enthusiast.",
    "Right now, I'm working on Robotics Manufacturing in Burlingame, CA. If you're in the area and want to grab a coffee together, feel free to reach out! You can contact me at",
  ],
  contact: '"settpainghtin03" ^ "@gmail.com"',
  contactEnd: '.',
}

export const headings = {
  now: 'Now',
  previously: 'Previously',
  projects: 'Projects',
  signedNda: 'Signed NDA',
  ongoing: 'Ongoing',
  code: 'Code',
}

export const now: Role[] = [
  {
    place: 'Meta',
    role: 'Robotics Manufacturing / Contingent with FS Studio',
    logo: '/logos/meta.png',
    nda: true,
  },
]

export const previously: Role[] = [
  {
    place: 'Formula Slug',
    role: 'Lead Mechanic',
    logo: '/logos/formula-slug.png',
    nda: false,
  },
  {
    place: 'FinQuantum Dashboard',
    role: 'Full-Stack Development / Internship',
    logo: '/logos/finquantum.png',
    nda: true,
  },
  {
    place: 'UC Santa Cruz',
    role: 'Computer Science: Game Design',
    logo: '/logos/ucsc.png',
    nda: false,
  },
]

const empty = { role: '', line: '', details: [] as string[], logo: '', liveUrl: '', ongoing: false, clipOnce: false }

export const projects: Project[] = [
  {
    ...empty,
    slug: 'meta',
    title: 'Meta',
    category: '',
    role: 'Robotics Manufacturing / Contingent with FS Studio',
    year: '',
    ongoing: true,
    line: 'Supporting robotic hardware assembly, integration, and testing in a production environment.',
    stack: ['Robotics', 'Hardware Integration', 'Diagnostics', 'Functional Testing'],
    details: [
      'Supported the assembly, integration, and functional testing of robotic hardware and electromechanical systems in a production environment.',
      'Utilized software tools and diagnostic interfaces to troubleshoot hardware-software integration issues, validate system functionality, and support robotics performance testing.',
      'Project preview unavailable because the work is covered by a signed NDA.',
    ],
    image: '/meta-nda.png',
    logo: '/logos/meta.png',
    codeUrl: '',
  },
  {
    ...empty,
    slug: 'finquantum-dashboard',
    title: 'FinQuantum Dashboard',
    category: '',
    role: 'Full-Stack Development / Internship',
    year: '',
    line: 'Improved a reporting dashboard and helped translate product requirements into practical full-stack features.',
    stack: ['Javascript', 'TypeScript', 'Remix', 'React', 'MongoDB'],
    details: [
      'Implemented reporting UI and reusable React hooks.',
      'Improved report loading time by about 33% through server-side caching.',
      'Optimized MongoDB schema and indexing, reducing query execution time by about 40%.',
      'Project preview unavailable because the work is covered by a signed NDA.',
    ],
    image: '/finquantum-nda.png',
    logo: '/logos/finquantum.png',
    codeUrl: '',
  },
  {
    ...empty,
    slug: 'ai-reliability-lab',
    title: 'AI Reliability Lab',
    category: '',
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
    slug: 'taskforge',
    title: 'TaskForge',
    category: '',
    year: '',
    ongoing: true,
    line: 'A distributed job-processing project focused on worker coordination, reliable retries, and operational visibility.',
    stack: ['Go', 'PostgreSQL', 'Redis', 'Docker'],
    details: [
      'Designed around concurrent workers and persistent job tracking.',
      'Planned retry policies, worker heartbeats, and recovery for abandoned jobs.',
      'Includes a proposed dashboard and load tests for throughput and latency.',
    ],
    image: '/taskforge-dashboard.jpg',
    codeUrl: '',
  },
  {
    ...empty,
    slug: 'formula-slug',
    title: 'Formula Slug',
    category: '',
    role: 'Lead Mechanic',
    year: '2025',
    line: "UC Santa Cruz's electric Formula SAE team. FS-3 finished top 20 overall and top 3 in efficiency at FSAE Michigan 2025.",
    stack: [],
    image: '/formula-slug.jpg',
    logo: '/logos/formula-slug.png',
    liveUrl: 'https://formulaslug.com/',
    codeUrl: '',
  },
]

/* The stack draws these in order, later photos on top. Each `src` is a 416 x 512 crop in public/photos. */
export const photos: { src: string; alt: string }[] = [
  { src: '/photos/race-suit.jpg', alt: '' },
  { src: '/photos/running-drills.jpg', alt: '' },
  { src: '/photos/danny-polaroid.jpg', alt: '' },
  { src: '/photos/golden-retriever.jpg', alt: '' },
  { src: '/photos/formula-sae-sunset.jpg', alt: '' },
  { src: '/photos/church-car-meet.jpg', alt: '' },
]

export const footer = {
  line: 'Designed & built with care ',
  year: '© 2026',
}
