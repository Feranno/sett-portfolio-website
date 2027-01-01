import { useEffect, useRef, useState } from 'react'
import { Github, Linkedin, Mail, Moon, SquareArrowOutUpRight, Sun } from 'lucide-react'
import { footer, headings, now, photos, previously, profile, projects, type Project, type Role } from './content'

function IconLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  const external = href.startsWith('http')
  return (
    <a className="icon-link" href={href} aria-label={label} title={label} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
      {children}
    </a>
  )
}

function Header() {
  return (
    <header className="header">
      <div className="header-text">
        {profile.name && <h1 className="name">{profile.name}</h1>}
        {profile.title && <p className="lead">{profile.title}</p>}
        {profile.status && <p className="muted">{profile.status}</p>}
        <div className="links">
          {profile.githubUrl && <IconLink href={profile.githubUrl} label="GitHub"><Github /></IconLink>}
          {profile.linkedinUrl && <IconLink href={profile.linkedinUrl} label="LinkedIn"><Linkedin /></IconLink>}
          {profile.email && <IconLink href={`mailto:${profile.email}`} label="Email"><Mail /></IconLink>}
        </div>
      </div>
      <div className="avatar">{profile.photo && <img src={profile.photo} alt={profile.photoAlt} draggable={false} />}</div>
    </header>
  )
}

function RoleRow({ r }: { r: Role }) {
  return (
    <li className="role-row">
      <div className="logo-box">{r.logo && <img src={r.logo} alt="" />}</div>
      <div className="role-text">
        <span className="role-place">{r.place}</span>
        {r.role && <span className="muted">{r.role}</span>}
        {r.nda && <span className="muted">{headings.signedNda}</span>}
      </div>
      {r.date && <span className="muted role-date">{r.date}</span>}
    </li>
  )
}

function RoleList({ id, heading, rows }: { id: string; heading: string; rows: Role[] }) {
  if (rows.length === 0) return null
  return (
    <section aria-labelledby={id}>
      <h2 id={id}>{heading}</h2>
      <ul className="role-list">{rows.map((r) => <RoleRow key={r.place} r={r} />)}</ul>
    </section>
  )
}

function ProjectCard({ p }: { p: Project }) {
  const video = useRef<HTMLVideoElement>(null)
  const meta = [p.role || p.category, p.ongoing ? headings.ongoing : p.year].filter(Boolean).join(' · ')
  return (
    <li
      className="card"
      onMouseEnter={() => video.current?.play().catch(() => {})}
      onMouseLeave={() => video.current?.pause()}
    >
      <div className="media">
        {p.image && <img src={p.image} alt={p.title} draggable={false} loading="lazy" />}
        {p.video && <video ref={video} src={p.video} muted loop playsInline preload="none" />}
      </div>
      <div className="card-head">
        <div className="logo-box small">{p.logo && <img src={p.logo} alt="" />}</div>
        <div>
          <h3>{p.title}</h3>
          {meta && <p className="muted">{meta}</p>}
        </div>
      </div>
      {p.line && <p>{p.line}</p>}
      {p.details.length > 0 && <ul className="points">{p.details.map((d) => <li key={d}>{d}</li>)}</ul>}
      {p.stack.length > 0 && <p className="muted">{p.stack.join(' · ')}</p>}
      {(p.liveUrl || p.codeUrl) && (
        <div className="links">
          {p.liveUrl && <IconLink href={p.liveUrl} label={headings.play}><SquareArrowOutUpRight /></IconLink>}
          {p.codeUrl && <IconLink href={p.codeUrl} label={headings.code}><Github /></IconLink>}
        </div>
      )}
    </li>
  )
}

/* Three empty boxes hold the strip's place until Sett supplies photos. */
function PhotoStrip() {
  const slots = photos.length > 0 ? photos : [null, null, null]
  return (
    <section className="strip" aria-hidden={photos.length === 0}>
      {slots.map((ph, i) => <div className="strip-item" key={ph?.src ?? i}>{ph && <img src={ph.src} alt={ph.alt} loading="lazy" draggable={false} />}</div>)}
    </section>
  )
}

/* index.html applies the saved or OS theme before the first paint; this button reads it from <html> and saves each press. */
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
    <button type="button" className="theme-toggle" aria-label="Light mode" aria-pressed={light} onClick={toggle}>
      {light ? <Moon /> : <Sun />}
    </button>
  )
}

export default function App() {
  return (
    <>
      <ThemeToggle />
      <main className="page">
        <Header />
        <RoleList id="now" heading={headings.now} rows={now} />
        <RoleList id="previously" heading={headings.previously} rows={previously} />
        <section aria-labelledby="projects">
          <h2 id="projects">{headings.projects}</h2>
          <ul className="cards">{projects.map((p) => <ProjectCard key={p.title} p={p} />)}</ul>
        </section>
        <PhotoStrip />
        <footer className="footer muted">{footer.line}{footer.year}</footer>
      </main>
    </>
  )
}
