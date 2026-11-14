import { useEffect, useRef, useState } from 'react'
import {
  profile, links, researchInterests, thesis, news, publications, projects,
  teaching, timeline, skills, certificates, events, certificateFolder, contact,
} from './data.js'

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const isPlaceholder = (v) => typeof v === 'string' && v.trim().startsWith('[PLACEHOLDER')

/** Renders text; if it is a placeholder it gets an amber badge instead. */
function T({ children, as: Tag = 'span', ...rest }) {
  if (isPlaceholder(children)) {
    const msg = children.replace(/^\[PLACEHOLDER:?\s*/, '').replace(/\]$/, '')
    return (
      <Tag {...rest}>
        <mark className="ph" title="Placeholder: edit src/data.js">
          <span className="ph-tag">Placeholder</span> {msg}
        </mark>
      </Tag>
    )
  }
  return <Tag {...rest}>{children}</Tag>
}

function Highlight({ text, needle }) {
  const parts = text.split(needle)
  return (
    <>
      {parts.map((p, i) => (
        <span key={i}>
          {p}
          {i < parts.length - 1 && <strong className="me">{needle}</strong>}
        </span>
      ))}
    </>
  )
}

function LabLinked({ text }) {
  const key = 'GeoScape Analytics Lab'
  const parts = text.split(key)
  return (
    <>
      {parts.map((p, i) => (
        <span key={i}>
          {p}
          {i < parts.length - 1 && <a href={profile.labUrl} target="_blank" rel="noreferrer">{key}</a>}
        </span>
      ))}
    </>
  )
}

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch (e) {}
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const lastName = (authors) => (authors.match(/^([^,]+),/) || [, 'anon'])[1].trim()

function toBibtex(p) {
  const authors = p.authors
    .replace(/\s*&\s*/g, ' and ')
    .replace(/,\s*(?=[A-Z][a-z]+,)/g, ' and ')
    .replace(/…,?\s*/g, '')
    .replace(/,\s*et al\./, ' and others')
  const note = p.status ? `${p.status}.` : ''
  const common = [
    `  title   = {${p.title}}`,
    `  author  = {${authors}}`,
    `  year    = {${p.year}}`,
    note && `  note    = {${note}}`,
    p.doi && `  doi     = {${p.doi}}`,
    p.url && `  url     = {${p.url}}`,
  ].filter(Boolean)
  if (p.type === 'chapter') {
    return `@incollection{${p.key},\n${[...common.slice(0, 2), `  booktitle = {${p.venue}}`, ...common.slice(2)].join(',\n')}\n}`
  }
  if (p.doi || /published|accepted|in press/i.test(p.status || '')) {
    return `@article{${p.key},\n${[...common.slice(0, 2), `  journal = {${p.venue}}`, ...common.slice(2)].join(',\n')}\n}`
  }
  return `@unpublished{${p.key},\n${[...common.slice(0, 2), `  journal = {${p.venue}}`, ...common.slice(2)].join(',\n')}\n}`
}

/* ------------------------------------------------------------------ */
/*  Icons (simple, generic line icons)                                 */
/* ------------------------------------------------------------------ */

const I = {
  email: <path d="M3 6h18v12H3zM3 7l9 6 9-6" />,
  scholar: <path d="M12 4 2 9l10 5 10-5-10-5zM6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5M20 9v6" />,
  orcid: <><circle cx="12" cy="12" r="9" /><path d="M9 8.5v7M14 8.5h-1.5v7H14a3.5 3.5 0 0 0 0-7z" /><circle cx="9" cy="6.3" r=".6" /></>,
  linkedin: <path d="M4 4h16v16H4zM8 10v6M8 7.5v.1M12 16v-3.5a2 2 0 0 1 4 0V16M12 10v6" />,
  github: <path d="M6 3v12M6 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 9c0 4-4 5-8 6" />,
  huggingface: <><circle cx="12" cy="12" r="9" /><path d="M8.5 10h.1M15.5 10h.1M8 14c1 2 2.5 3 4 3s3-1 4-3" /></>,
  cv: <path d="M7 3h7l5 5v13H7zM14 3v5h5M9.5 13h5M9.5 17h5" />,
  external: <path d="M14 4h6v6M20 4l-9 9M19 14v6H4V5h6" />,
  copy: <path d="M9 9h11v11H9zM5 15H4V4h11v1" />,
  check: <path d="m5 12 5 5L20 7" />,
  pin: <path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />,
  sun: <><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  moon: <path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1z" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
}

function Icon({ name, size = 18 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{I[name]}</svg>
  )
}

/* ------------------------------------------------------------------ */
/*  Navigation                                                          */
/* ------------------------------------------------------------------ */

const NAV = [
  ['about', 'About'],
  ['research', 'Research'],
  ['news', 'News'],
  ['publications', 'Publications'],
  ['projects', 'Projects'],
  ['teaching', 'Teaching'],
  ['cv', 'CV'],
  ['contact', 'Contact'],
]

function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!('IntersectionObserver' in window) || !els.length) return
    const visible = new Map()
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0))
        let best = null, bestRatio = 0
        els.forEach((el) => {
          const r = visible.get(el.id) || 0
          if (r > bestRatio) { best = el.id; bestRatio = r }
        })
        if (best) setActive(best)
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.1, 0.5, 1] },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ids])
  return active
}

function Header({ theme, onTheme }) {
  const [open, setOpen] = useState(false)
  const active = useScrollSpy(NAV.map(([id]) => id))
  const next = theme === 'dark' ? 'light' : 'dark'
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="brand" href="#top">{profile.name}</a>
        <button className="icon-btn nav-toggle" type="button" aria-expanded={open} aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}>
          <Icon name={open ? 'close' : 'menu'} size={20} />
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
        <nav id="site-nav" className={`site-nav${open ? ' open' : ''}`} aria-label="Sections">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <button className="icon-btn theme" type="button" onClick={onTheme} aria-label={`Switch to ${next} mode`} title={`Switch to ${next} mode`}>
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
        </nav>
      </div>
    </header>
  )
}

/* ------------------------------------------------------------------ */
/*  Sections                                                           */
/* ------------------------------------------------------------------ */

function LinkRow({ compact = false }) {
  return (
    <ul className={`links${compact ? ' compact' : ''}`}>
      {links.filter((l) => l.url).map((l) => {
        const ph = isPlaceholder(l.url)
        const external = /^https?:/.test(l.url)
        return (
          <li key={l.id}>
            {ph ? (
              <span className="link-chip is-ph" title={l.url}>
                <Icon name={l.id} /> <span>{l.label}</span><span className="ph-tag">add URL</span>
              </span>
            ) : (
              <a className="link-chip" href={l.url} target={external ? '_blank' : undefined} rel={external ? 'noreferrer me' : undefined}
                download={l.id === 'cv' ? '' : undefined}>
                <Icon name={l.id} /> <span>{compact ? l.label : (l.text || l.label)}</span>
              </a>
            )}
          </li>
        )
      })}
    </ul>
  )
}

function Hero() {
  return (
    <section id="about" className="hero" aria-labelledby="name">
      <figure className="banner">
        <img src={profile.banner} alt="" width="1800" height="1012" loading="eager" fetchPriority="high" />
        <figcaption>{profile.bannerCredit}</figcaption>
      </figure>
      <div className="wrap hero-grid">
        <img className="portrait" src={profile.photo} alt={`Portrait of ${profile.name}`} width="244" height="244" />
        <div className="hero-text">
          <h1 id="name">{profile.name}</h1>
          <p className="role">{profile.title}</p>
          <p className="affil">
            {profile.position} · {profile.department}, {profile.university}<br />
            <a href={profile.labUrl} target="_blank" rel="noreferrer">{profile.lab}</a> · {profile.location}
          </p>
          <LinkRow compact />
        </div>
        <div className="hero-body">
          <p className="lede"><LabLinked text={profile.intro} /></p>
          <p className="seeking"><Icon name="pin" /> {profile.seeking}</p>
          <div className="actions">
            <a className="btn primary" href={profile.cv} download>Download CV (PDF)</a>
            <a className="btn" href="#contact">Get in touch</a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Section({ id, title, kicker, children, className = '' }) {
  return (
    <section id={id} className={`section wrap ${className}`} aria-labelledby={`${id}-h`}>
      <header className="section-head">
        <h2 id={`${id}-h`}>{title}</h2>
        {kicker && <p className="kicker">{kicker}</p>}
      </header>
      {children}
    </section>
  )
}

function Research() {
  return (
    <Section id="research" title="Research">
      <h3 className="sub">Research interests</h3>
      <ul className="interests">
        {researchInterests.map((r) => (
          <li key={r.title}>
            <h4><T>{r.title}</T></h4>
            <p><T>{r.text}</T></p>
          </li>
        ))}
      </ul>

      <h3 className="sub">Current project</h3>
      <article className="thesis">
        <h4 className="thesis-title">{thesis.title}</h4>
        <p className="meta">{thesis.role}. <span className="status">{thesis.status}.</span></p>
        {thesis.paragraphs.map((t, i) => <p key={i}>{t}</p>)}
      </article>
    </Section>
  )
}

function News() {
  return (
    <Section id="news" title="News">
      <ol className="news">
        {news.map((n, i) => (
          <li key={i} className={n.placeholder ? 'is-ph' : ''}>
            <T as="time" className="when">{n.date}</T>
            <T as="p">{n.text}</T>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Publication({ p }) {
  const [showBib, setShowBib] = useState(false)
  const [copied, setCopied] = useState(false)
  const bib = toBibtex(p)
  const copy = async () => {
    try { await navigator.clipboard.writeText(bib); setCopied(true); setTimeout(() => setCopied(false), 1600) } catch (e) { setShowBib(true) }
  }
  const typeLabel = { article: 'Journal article', review: 'Systematic review', chapter: 'Book chapter' }[p.type] || 'Manuscript'
  return (
    <li className="pub">
      <p className="pub-title">{p.title}</p>
      <p className="pub-authors"><Highlight text={p.authors} needle="Mehdi, M." /></p>
      <p className="pub-venue">
        <span className="type">{typeLabel}</span> · <em>{p.venue}</em>, {p.year}.{' '}
        {p.status && <span className="status">{p.status}.</span>}
      </p>
      <p className="pub-links">
        {p.doi && <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noreferrer">DOI</a>}
        {p.pdf && <a href={p.pdf} target="_blank" rel="noreferrer">PDF</a>}
        {p.url && !p.doi && <a href={p.url} target="_blank" rel="noreferrer">Link</a>}
        <button type="button" className="linkish" aria-expanded={showBib} onClick={() => setShowBib((s) => !s)}>BibTeX</button>
        <button type="button" className="linkish" onClick={copy}>
          <Icon name={copied ? 'check' : 'copy'} size={14} /> {copied ? 'Copied' : 'Copy BibTeX'}
        </button>
      </p>
      {showBib && <pre className="bib" tabIndex="0"><code>{bib}</code></pre>}
    </li>
  )
}

function Publications() {
  const groups = [
    ['Journal articles and reviews', publications.filter((p) => p.type !== 'chapter')],
    ['Book chapters', publications.filter((p) => p.type === 'chapter')],
  ].filter(([, list]) => list.length)
  return (
    <Section id="publications" title="Publications" kicker="Submitted manuscripts and book chapters; DOI and PDF links will appear as each item is published.">
      {groups.map(([label, list]) => (
        <div key={label}>
          <h3 className="sub">{label}</h3>
          <ol className="pubs">{list.map((p) => <Publication key={p.key} p={p} />)}</ol>
        </div>
      ))}
    </Section>
  )
}

function Projects() {
  return (
    <Section id="projects" title="Projects" kicker="GeoAI, web-mapping and application projects.">
      <ul className="cards">
        {projects.map((p) => (
          <li key={p.name} className="card">
            <h3><a href={p.link} target="_blank" rel="noreferrer">{p.name}</a></h3>
            <p className="meta">{p.role}</p>
            <p>{p.text}</p>
            <p className="card-foot">
              <a href={p.link} target="_blank" rel="noreferrer">{p.linkText} <Icon name="external" size={14} /></a>
              {p.tags && <span className="tags">{p.tags.map((t) => <span key={t} className="tag">{t}</span>)}</span>}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

function Teaching() {
  if (!teaching.length) return null
  return (
    <Section id="teaching" title="Teaching & mentoring">
      <ol className="timeline">
        {teaching.map((t, i) => (
          <li key={i} className={t.placeholder ? 'is-ph' : ''}>
            <T className="when">{t.when}</T>
            <div>
              <T as="p" className="entry-title">{t.what}</T>
              {t.detail && <T as="p">{t.detail}</T>}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function CV() {
  return (
    <Section id="cv" title="Curriculum vitae" kicker="A summary; the full CV is available as a PDF.">
      <p className="actions"><a className="btn primary" href={profile.cv} download>Download CV (PDF)</a></p>

      <h3 className="sub">Experience and education</h3>
      <ol className="timeline">
        {timeline.map((t) => (
          <li key={t.what}>
            <span className="when">{t.when}</span>
            <div>
              <p className="entry-title">{t.what}</p>
              {t.detail && <p>{t.detail}</p>}
              {t.bullets && <ul className="bullets">{t.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
              {t.link && <a href={t.link} target="_blank" rel="noreferrer">{t.linkText}</a>}
            </div>
          </li>
        ))}
      </ol>

      <h3 className="sub">Skills</h3>
      <dl className="skills">
        {skills.map((s) => (
          <div key={s.group}><dt>{s.group}</dt><dd>{s.items}</dd></div>
        ))}
      </dl>

      <div className="two">
        <div>
          <h3 className="sub">Certificates and training</h3>
          <ul className="plain small">
            {certificates.map((c) => (
              <li key={c.name}>
                <span className="when">{c.when}</span>
                <span>{c.name}, {c.by}{c.link && <> (<a href={c.link} target="_blank" rel="noreferrer">verify</a>)</>}</span>
              </li>
            ))}
          </ul>
          <p className="small"><a href={certificateFolder} target="_blank" rel="noreferrer">Scanned copies of all certificates</a></p>
        </div>
        <div>
          <h3 className="sub">Awards, events and fieldwork</h3>
          <ul className="plain small">
            {events.map((e) => (
              <li key={e.name}><span className="when">{e.when}</span><span>{e.name}, {e.by}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}

function Contact() {
  return (
    <Section id="contact" title="Contact" className="contact">
      <div className="two">
        <div>
          <p>{contact.blurb}</p>
          <LinkRow />
        </div>
        <address>
          <p className="entry-title">{profile.name}</p>
          {contact.address.map((l) => <p key={l}>{l}</p>)}
          <p><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
        </address>
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ */
/*  App                                                                */
/* ------------------------------------------------------------------ */

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch (e) {}
  }, [theme])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div id="top" />
      <Header theme={theme} onTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
      <main id="main">
        <Hero />
        <Research />
        <News />
        <Publications />
        <Projects />
        <Teaching />
        <CV />
        <Contact />
      </main>
      <footer className="wrap foot">
        <p>© {new Date().getFullYear()} {profile.name}, {profile.location}. Last updated {new Date(document.lastModified).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}.</p>
        <p className="credit">Banner photo: {profile.bannerCredit} · <a href="https://github.com/MUHAMMAD-MEHDI12/muhammad-mehdi12.github.io" target="_blank" rel="noreferrer">Site source</a></p>
      </footer>
    </>
  )
}
