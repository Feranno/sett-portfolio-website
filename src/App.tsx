import { useEffect, useState } from 'react'
import { Github, Linkedin, List, Mail, Moon, Rewind, SquareArrowOutUpRight, Sun } from 'lucide-react'
import { about, experiences, games, hero, projects, site, skills, work } from './content'


function Btn({ href, tip, tone, children, onClick }: { href: string; tip: string; tone?: string; children: React.ReactNode; onClick?: (e: React.MouseEvent) => void }) {
  const external = href.startsWith('http')
  return (
    <a className={`btn ${tone ? `c-${tone}` : ''}`} href={href} data-tip={tip} aria-label={tip} onClick={onClick} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
      {children}
    </a>
  )
}

function Media({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="media">
      <img src={src} alt={alt} draggable={false} loading="lazy" />
    </div>
  )
}

/* Year for each dated item: the year its public GitHub repository was created. FinQuantum has no public date. */
type Entry = { id: string; kind: 'exp' | 'proj' | 'game'; i: number }
const groups: { id: string; heading: string; entries: Entry[] }[] = [
  { id: 'ongoing', heading: 'Ongoing', entries: [{ id: 'meta', kind: 'exp', i: 0 }, { id: 'ai-reliability-lab', kind: 'proj', i: 0 }] },
  { id: '2026', heading: '2026', entries: [{ id: 'abyss-dive', kind: 'game', i: 3 }, { id: 'canyon-wolf-rescue', kind: 'game', i: 4 }] },
  { id: '2025', heading: '2025', entries: [{ id: 'midnight-heist', kind: 'game', i: 1 }, { id: 'cosmic-critter-rescue', kind: 'game', i: 0 }, { id: 'echoes-of-verdant-sky', kind: 'game', i: 2 }] },
  { id: 'earlier', heading: 'Earlier', entries: [{ id: 'finquantum-dashboard', kind: 'exp', i: 1 }] },
]

const title = (e: Entry) => (e.kind === 'exp' ? experiences[e.i].company : e.kind === 'proj' ? projects[e.i].name : games[e.i].title)

const spyItems: { id: string; label: string; year?: boolean }[] = [
  { id: 'summary', label: 'Summary' },
  ...groups.flatMap((g) => [{ id: g.id, label: g.heading, year: true }, ...g.entries.map((e) => ({ id: e.id, label: title(e) }))]),
]

function Card({ e }: { e: Entry }) {
  if (e.kind === 'exp') {
    const x = experiences[e.i]
    return (
      <div className="card" id={e.id}>
        <h1>{x.company}<div className="subtitle">{x.date ?? x.category}</div></h1>
        {x.date && <p className="muted">{x.category}</p>}
        <p>{x.summary}</p>
        <ul className="points">{x.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
        <p className="muted">{x.stack.join(' · ')}</p>
        {x.nda && <p className="muted">{work.signedNda}</p>}
      </div>
    )
  }
  if (e.kind === 'proj') {
    const x = projects[e.i]
    return (
      <div className="card" id={e.id}>
        <h1>{x.name}<div className="subtitle">{x.status}</div></h1>
        <Media src={x.image} alt={`${x.name} ${work.screenshotAltSuffix}`} />
        <p>{x.description}</p>
        <ul className="points">{x.details.map((d) => <li key={d}>{d}</li>)}</ul>
        <p className="muted">{x.stack.join(' · ')}</p>
        {x.codeUrl && <div className="actions"><Btn href={x.codeUrl} tip={work.code} tone="github"><Github /></Btn></div>}
      </div>
    )
  }
  const g = games[e.i]
  return (
    <div className="card" id={e.id}>
      <h1>{g.title}{g.stack.length > 0 && <div className="subtitle">{g.stack.join(' · ')}</div>}</h1>
      <Media src={g.image} alt={g.title} />
      {g.description && <p>{g.description}</p>}
      <div className="actions">
        <Btn href={g.playUrl} tip={work.play} tone="visit"><SquareArrowOutUpRight /></Btn>
        <Btn href={g.codeUrl} tip={work.code} tone="github"><Github /></Btn>
      </div>
    </div>
  )
}

function Portfolio({ go }: { go: (p: string) => (e: React.MouseEvent) => void }) {
  const [current, setCurrent] = useState('summary')
  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.4
      let found = spyItems[0].id
      for (const it of spyItems) {
        const el = document.getElementById(it.id)
        if (el && el.getBoundingClientRect().top <= line) found = it.id
      }
      setCurrent(found)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div className="page">
      <a className="btn fixed-btn back-btn" href="/" data-tip="Home" aria-label="Home" onClick={go('/')}><Rewind /></a>
      <ul className="spy" aria-label="Sections">
        {spyItems.map((it) => (
          <li key={it.id} className={`${it.year ? 'year' : ''} ${current === it.id ? 'current' : ''}`}>
            <a className="underline-link" href={`#${it.id}`}>{it.label}</a>
          </li>
        ))}
      </ul>
      <div className="content">
        <h1 className="title gradient">Portfolio</h1>
        <div className="card" id="summary">
          <p>{hero.intro}</p>
        </div>
        {groups.map((g) => (
          <section key={g.id}>
            <h1 className="section-title" id={g.id}>{g.heading}</h1>
            {g.entries.map((e) => <Card key={e.id} e={e} />)}
          </section>
        ))}
      </div>
    </div>
  )
}

function Home({ go }: { go: (p: string) => (e: React.MouseEvent) => void }) {
  return (
    <div className="page home">
      <div className="card home-card">
        <div className="home-text">
          <div className="intro">
            <p>{hero.intro}</p>
            <p>{about.body[0]}</p>
            <p className="muted">{hero.basedIn} · {hero.education}</p>
            <p className="muted">{skills.flatMap((s) => s.items).join(' · ')}</p>
          </div>
          <ul className="row">
            <Btn href={site.githubUrl} tip="GitHub" tone="github"><Github /></Btn>
            <Btn href={site.linkedinUrl} tip="LinkedIn" tone="linkedin"><Linkedin /></Btn>
            <Btn href={`mailto:${site.email}`} tip="Email" tone="mail"><Mail /></Btn>
            <Btn href="/portfolio" tip="Portfolio" onClick={go('/portfolio')}><List /></Btn>
          </ul>
        </div>
        <img className="home-photo" src="/sett-profile.JPG" alt={hero.photoAlt} draggable={false} />
      </div>
    </div>
  )
}

/* index.html applies a saved light choice before the first paint; this button reads it from <html> and saves each press. */
function ThemeToggle() {
  const [light, setLight] = useState(() => document.documentElement.dataset.theme === 'light')
  useEffect(() => {
    const root = document.documentElement
    if (light) root.dataset.theme = 'light'
    else delete root.dataset.theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', getComputedStyle(root).getPropertyValue('--bg').trim())
  }, [light])
  const toggle = () => {
    const next = !light
    setLight(next)
    // Storage throws when the browser blocks site data; the theme still switches for this visit.
    try { localStorage.setItem('theme', next ? 'light' : 'dark') } catch {}
  }
  return (
    <button type="button" className="btn fixed-btn theme-toggle" aria-label="Light mode" aria-pressed={light} onClick={toggle}>
      {light ? <Moon /> : <Sun />}
    </button>
  )
}

export default function App() {
  const [path, setPath] = useState(location.pathname)

  useEffect(() => {
    const onPop = () => setPath(location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const go = (p: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    history.pushState(null, '', p)
    setPath(p)
    window.scrollTo(0, 0)
  }

  return (
    <>
      <ThemeToggle />
      {path.replace(/\/$/, '') === '/portfolio' ? <Portfolio go={go} /> : <Home go={go} />}
    </>
  )
}
