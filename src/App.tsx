import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Github, Linkedin, Mail,
  Menu, X, Code2, CheckCircle2, Play, Pause, RotateCcw
} from 'lucide-react'
import { usePortfolioMotion } from './usePortfolioMotion'
import { usePhoneTilt } from './usePhoneTilt'
import { initChapterNav } from './chapterNav'
import { mountHighlights } from './highlights'
import {
  about, contact, experiences, footer, games, hero, modal, nav, projects, site, skills, skillsSection, work,
  type Project,
} from './content'

const pad = (n: number) => String(n).padStart(2, '0')

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeProject, setActiveProject] = useState<Project | null>(null)
  const [copied, setCopied] = useState(false)
  const shellRef = useRef<HTMLDivElement>(null)
  usePortfolioMotion(shellRef)
  const phoneRef = useRef<HTMLDivElement>(null)
  usePhoneTilt(phoneRef)
  useEffect(() => initChapterNav(shellRef.current!), [])
  const highlightsRef = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => mountHighlights(highlightsRef.current!, { autoplay: true, pill: 'desktop-only' }), [])

  const closeMenu = () => setMenuOpen(false)
  const email = site.email

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <div className="site-shell nav-pill" ref={shellRef}>
      <span className="nav-sentinel" aria-hidden="true" />
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <span className="nav-glass" aria-hidden="true" />
        <a className="brand" href="#home" aria-label={site.brandAria} onClick={closeMenu}>
          <span className="brand-mark">{site.brandMark}<span>{site.brandDot}</span></span>
          <span className="brand-name">{site.brandName}</span>
        </a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
          <span className="nav-indicator" aria-hidden="true" />
          <a href="#work" onClick={closeMenu}>{nav.experience} <span>01</span></a>
          <a href="#projects" onClick={closeMenu}>{nav.projects} <span>02</span></a>
          <a href="#games" onClick={closeMenu}>{nav.games} <span>03</span></a>
          <a href="#about" onClick={closeMenu}>{nav.about} <span>04</span></a>
          <a href="#skills" onClick={closeMenu}>{nav.skills} <span>05</span></a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>{nav.contact} <ArrowUpRight size={14} /></a>
        </nav>
      </header>

      <main>
        <section className="hero-track" id="home">
          <div className="hero-stage">
          <div className="hero section-wrap">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> {hero.eyebrow}</div>
            <h1>{hero.titleBefore}<br />{hero.titleMid}<span className="gradient-text">{hero.titleAccent}</span></h1>
            <p className="hero-intro">
              {hero.intro}
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">{hero.primaryAction} <ArrowDownRight size={17} /></a>
              <a className="button button-quiet" href="#contact">{hero.quietAction} <ArrowUpRight size={16} /></a>
            </div>
            <div className="hero-meta">
              <div className="meta-item"><span className="meta-label">{hero.basedInLabel}</span><span>{hero.basedIn}</span></div>
              <div className="meta-divider" />
              <div className="meta-item"><span className="meta-label">{hero.educationLabel}</span><span>{hero.education}</span></div>
            </div>
          </div>
          <div className="hero-visual" aria-label={hero.photoAria}>
            <div className="phone" ref={phoneRef}>
              <div className="phone-body">
                <span className="phone-button phone-button-action" />
                <span className="phone-button phone-button-up" />
                <span className="phone-button phone-button-down" />
                <span className="phone-button phone-button-power" />
                <div className="phone-screen">
                  <img src="/sett-profile.JPG" alt={hero.photoAlt} className="phone-shot phone-shot-photo" />
                  <img src="/ai-reliability-lab.png" alt="" className="phone-shot phone-shot-project" />
                  <span className="phone-island" />
                  <span className="phone-home-bar" />
                </div>
              </div>
            </div>
            <div className="visual-grid" />
            <div className="orbit orbit-outer" />
            <div className="orbit orbit-inner" />
            <div className="orbit-node node-one" />
            <div className="orbit-node node-two" />
            <div className="orbit-node node-three" />
            <div className="code-window">
              <div className="window-top">
                <div className="window-dots"><i /><i /><i /></div>
                <span>{hero.codeFile}</span>
                <span className="window-lock">{hero.codeBadge}</span>
              </div>
              <div className="code-lines">
                {hero.codeLines.map((parts, index) => (
                  <div className={parts.length ? undefined : 'code-spacer'} key={index}>
                    <span className="line-no">{pad(index + 1)}</span>
                    {parts.map((part, n) => part.c ? <span className={part.c} key={n}>{part.t}</span> : part.t)}
                    {index === hero.codeLines.length - 1 && <span className="cursor" />}
                  </div>
                ))}
              </div>
              <div className="window-footer"><span><span className="tiny-green" /> {hero.codeFooterStatus}</span><span>{hero.codeFooterLang}</span></div>
            </div>
            
            
          </div>
          <a href="#work" className="scroll-cue"><span /> {hero.scrollCue}</a>
          </div>
          </div>
        </section>

        <section className="work-section section-wrap" id="work">
          <div className="section-heading">
            <div><div className="section-kicker">01 / {work.kickerSuffix}</div><h2>{work.experienceHeading}<span className="heading-period">.</span></h2></div>
            <p>{work.intro}</p>
          </div>
          <div className="experience-list">
            {experiences.map((job) => (
              <article className="experience-item" key={job.company}>
                <div className="experience-top">
                  <div className="experience-title">
                    <h3>{job.company}</h3>
                    {job.role && <span className="experience-role">{job.role}</span>}
                  </div>
                  <div className="experience-meta">
                    {job.date && <span className="experience-date">{job.date}</span>}
                                        {job.nda && <span className="experience-nda">{work.signedNda}</span>}
                  </div>
                </div>
                <div className="project-category">{job.category}</div>
                <p className="project-description">{job.summary}</p>
                <ul className="modal-details experience-points">{job.points.map((point) => <li key={point}><span><CheckCircle2 size={16} /></span>{point}</li>)}</ul>
                <div className="tag-list">{job.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="work-section section-wrap" id="projects">
          <div className="section-heading">
            <div><div className="section-kicker">02 / {work.kickerSuffix}</div><h2>{work.projectsHeading}<span className="heading-period">.</span></h2></div>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className={`project-card accent-${project.accent}`} key={project.name}>
                <div className="project-card-top">
                  <span className="project-number">{pad(index + 1)} / {pad(projects.length)}</span>
                  <span className="project-status">{project.status}</span>
                </div>
                <div className="project-art project-art-image">
                  <img className="project-screenshot" src={project.image} alt={`${project.name} ${work.screenshotAltSuffix}`} />
                  <div className="art-grid" />
                </div>
                <div className="project-category">{project.category}</div>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>
                <div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <div className="project-links">
                  <button className="project-link" onClick={() => setActiveProject(project)}>{work.viewProjectOverview} <ArrowUpRight size={15} /></button>
                  {project.codeUrl && <a className="project-link" href={project.codeUrl} target="_blank" rel="noreferrer">{work.code} <ArrowUpRight size={15} /></a>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="work-section section-wrap" id="games">
          <div className="section-heading">
            <div><div className="section-kicker">03 / {work.kickerSuffix}</div><h2 id="games-heading">{work.gamesHeading}<span className="heading-period">.</span></h2></div>
          </div>
          <div className="highlights" ref={highlightsRef} role="region" aria-roledescription="carousel" aria-labelledby="games-heading">
            <div className="highlights-scroller" data-hl-scroller tabIndex={0}>
              <div className="highlights-track">
                {games.map((game, index) => (
                  <div className="highlights-item" data-hl-item key={game.title} role="group" aria-roledescription="slide" aria-label={`${index + 1} / ${games.length}`}>
                    <article className="project-card highlight-card accent-violet">
                      <div className="project-card-top" data-hl-copy>
                        <span className="project-number">{pad(index + 1)} / {pad(games.length)}</span>
                      </div>
                      <div className="project-art project-art-image">
                        <img className="project-screenshot" src={game.image} alt={game.title} />
                        <div className="art-grid" />
                      </div>
                      <h3 data-hl-copy>{game.title}</h3>
                      {game.description && <p className="project-description" data-hl-copy>{game.description}</p>}
                      {game.stack.length > 0 && <div className="tag-list" data-hl-copy>{game.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>}
                      <div className="project-links" data-hl-copy>
                        <a className="project-link" href={game.playUrl} target="_blank" rel="noreferrer">{work.play} <ArrowUpRight size={15} /></a>
                        <a className="project-link" href={game.codeUrl} target="_blank" rel="noreferrer">{work.code} <ArrowUpRight size={15} /></a>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            </div>
            <div className="highlights-controls">
              <div className="highlights-dots" role="group" aria-labelledby="games-heading">
                {games.map((game) => (
                  <button className="highlights-dot" data-hl-dot key={game.title} aria-label={game.title}><span className="hl-track"><span className="hl-fill" data-hl-fill /></span></button>
                ))}
              </div>
              <button className="highlights-play" data-hl-play aria-label="Play">
                <Play className="hl-icon-play" size={18} fill="currentColor" strokeWidth={0} />
                <Pause className="hl-icon-pause" size={18} fill="currentColor" strokeWidth={0} />
                <RotateCcw className="hl-icon-replay" size={18} strokeWidth={2.4} />
              </button>
            </div>
          </div>
        </section>

        <section className="about-section section-wrap" id="about">
          <div className="section-heading">
            <div><div className="section-kicker">04 / {about.kicker}</div><h2>{about.heading}<span className="heading-period">.</span></h2></div>
          </div>
          <div className="about-grid">
            <div className="about-main">
              <div className="about-mark">{about.mark}</div>
              <p className="about-statement">{about.statementBefore}<span>{about.statementAccent}</span>{about.statementAfter}</p>
              {about.body.map((paragraph) => <p className="about-body" key={paragraph}>{paragraph}</p>)}
            </div>
            <div className="education-card">
              <div className="ucsc-logo" aria-label={about.education.logoAria}><span className="ucsc-slug">{about.education.logoSlug}</span><span className="ucsc-wordmark">{about.education.logoWordmark}</span></div>
              <div className="education-label">{about.education.label}</div>
              <h3>{about.education.nameLine1}<br />{about.education.nameLine2}</h3>
              <p>{about.education.degree}</p>
              <div className="education-bottom"><span>{about.education.honors}</span><span>{about.education.year}</span></div>
              <div className="edu-watermark">{about.education.watermark}</div>
            </div>
          </div>
        </section>

        <section className="skills-section section-wrap" id="skills">
          <div className="section-heading">
            <div><div className="section-kicker">05 / {skillsSection.kicker}</div><h2>{skillsSection.heading}<span className="heading-period">.</span></h2></div>
            <p>{skillsSection.intro}</p>
          </div>
          <div className="skills-layout">
            <div className="skills-intro"><div className="skills-icon"><Code2 size={22} /></div><h3>{skillsSection.learn}<br /><span>{skillsSection.improve}</span></h3><p>{skillsSection.blurb}</p></div>
            <div className="skills-list">
              {skills.map((group, index) => (
                <div className="skill-row" key={group.label}>
                  <div className="skill-row-label"><span>0{index + 1}</span>{group.label}</div>
                  <div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-card">
            <div className="contact-glow" />
            <div className="section-kicker">06 / {contact.kicker}</div>
            <h2>{contact.headingBefore}<br /><span className="gradient-text">{contact.headingAccent}</span></h2>
            <p>{contact.body}</p>
            <div className="contact-actions">
              <button className="button button-primary" onClick={copyEmail}><Mail size={16} /> {copied ? contact.copied : contact.copy} <ArrowUpRight size={15} /></button>
              <a className="button button-quiet" href={`mailto:${email}`}>{contact.send} <ArrowRight size={15} /></a>
            </div>
            
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">{site.brandMark}<span>{site.brandDot}</span></span><span className="brand-name">{site.brandName}</span></a>
        <span className="footer-copy">{footer.copy}<span>{footer.year}</span></span>
        <div className="social-links">
          <a href={site.githubUrl} target="_blank" rel="noreferrer" aria-label={footer.githubAria}><Github size={17} /></a>
          <a href={site.linkedinUrl} target="_blank" rel="noreferrer" aria-label={footer.linkedinAria}><Linkedin size={17} /></a>
          <a href={`mailto:${email}`} aria-label={footer.emailAria}><Mail size={17} /></a>
        </div>
      </footer>

      {activeProject && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveProject(null) }}>
          <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <button className="modal-close" onClick={() => setActiveProject(null)} aria-label={modal.closeAria}><X size={19} /></button>
            <div className="section-kicker">{pad(projects.indexOf(activeProject) + 1)} / {activeProject.category}</div>
            <div className="modal-title-row"><h2 id="modal-title">{activeProject.name}</h2><span className="project-status">{activeProject.status}</span></div>
            <p className="modal-description">{activeProject.description}</p>
            <div className="modal-detail-label">{modal.scopeLabel}</div>
            <ul className="modal-details">{activeProject.details.map((detail) => <li key={detail}><span><CheckCircle2 size={16} /></span>{detail}</li>)}</ul>
            <div className="modal-stack">{activeProject.stack.map((item) => <span key={item}>{item}</span>)}</div>
            <button className="button button-primary modal-done" onClick={() => setActiveProject(null)}>{modal.close} <X size={15} /></button>
          </section>
        </div>
      )}
    </div>
  )
}

export default App
