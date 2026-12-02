import { useCallback, useState } from 'react'
import { about, capabilities, experience, orderedProjects, site, tools, ui, visualKinds, visualWorks } from '../content'
import { Lines, useLang, Words } from '../i18n'
import { navigate, useReveal } from '../hooks'
import { asset } from '../asset'
import MetaBalls from './MetaBalls'
import ProjectArt from './Art'
import Magnetic from './Magnetic'
import Contact from './Contact'
import Lightbox from './Lightbox'

function SectionHead({ index, label, title }) {
  const { t } = useLang()
  return (
    <div className="section-head">
      <p className="eyebrow" data-reveal>
        <span className="eyebrow-no">{index}</span>
        {t(label)}
      </p>
      {title && (
        <h2 className="section-title split" data-reveal>
          <Words text={t(title)} />
        </h2>
      )}
    </div>
  )
}

export function Arrow({ dir = 'right' }) {
  const rot = { right: 0, down: 90, left: 180, up: -90, 'up-right': -45 }[dir]
  return (
    <svg className="arrow" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style={{ transform: `rotate(${rot}deg)` }}>
      <path d="M2 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Hero() {
  const { t } = useLang()
  const [webgl, setWebgl] = useState(true)
  const onFail = useCallback(() => setWebgl(false), [])
  const words = ['UI/UX', 'Service design', 'Typography', 'Book design', 'Posters', 'Photography', 'Physical computing', 'On-device ML', 'Front-end', '界面设计', '视觉传达', '书籍设计', '硬件交互']
  return (
    <section className="hero" aria-labelledby="hero-title" data-fx>
      <div className="hero-art">{webgl ? <MetaBalls onFail={onFail} /> : <div className="hero-fallback" />}</div>
      <div className="wrap hero-inner">
        <p className="hero-status">
          <span className="pulse" aria-hidden="true" />
          {t(site.availability)}
          <span className="dot-sep" aria-hidden="true">·</span>
          <span>{t(site.location)}</span>
        </p>
        <p className="hero-kicker">{t(ui.hero.kicker)}</p>
        <h1 id="hero-title" className="hero-title split" data-reveal>
          <Words text={t(ui.hero.title)} />
        </h1>
        <div className="hero-foot">
          <p className="hero-intro">{t(ui.hero.intro)}</p>
          <div className="hero-ctas">
            <a href="#/work" className="btn btn-primary">
              {t(ui.hero.ctaWork)}
              <Arrow dir="down" />
            </a>
            <Magnetic href="#/contact" className="btn btn-ghost" strength={0.25}>
              {t(ui.hero.ctaContact)}
            </Magnetic>
          </div>
        </div>
      </div>
      <div className="hero-ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((k) => (
            <span key={k}>
              {words.map((w) => (
                <span key={w + k} className="ticker-item">
                  {w}
                  <i>✦</i>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

function Scene({ project, index, total }) {
  const { t } = useLang()
  const th = project.theme
  const open = (e) => {
    e.preventDefault()
    navigate(`#/work/${project.slug}`, { after: () => window.scrollTo(0, 0) })
  }
  return (
    <section
      id={`scene-${project.slug}`}
      className={`scene${th.dark ? ' scene-dark' : ''}`}
      data-fx
      data-theme
      data-theme-bg={th.bg}
      data-theme-fg={th.fg}
      data-theme-dark={th.dark ? '1' : '0'}
      style={{ '--scene-bg': th.bg, '--scene-fg': th.fg, '--scene-accent': th.accent }}
      aria-labelledby={`scene-title-${project.slug}`}
    >
      <div className="wrap scene-grid">
        <div className="scene-text">
          <p className="scene-index" data-reveal>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <span className="scene-of">/ {String(total).padStart(2, '0')}</span>
            <span className="scene-client">
              {t(project.client)} · {project.year}
            </span>
          </p>
          <h3 id={`scene-title-${project.slug}`} className="scene-title split" data-reveal style={{ viewTransitionName: `title-${project.slug}` }}>
            <Lines text={t(project.title)} />
          </h3>
          <p className="scene-summary split" data-reveal>
            <Lines text={t(project.summary)} />
          </p>
          <ul className="scene-tags" data-reveal>
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
            {project.pending && <li className="scene-pending">{t(ui.work.pending)}</li>}
          </ul>
          <div data-reveal>
            <Magnetic href={`#/work/${project.slug}`} className="scene-link" onClick={open} strength={0.3}>
              {t(ui.work.view)}
              <Arrow dir="up-right" />
            </Magnetic>
          </div>
        </div>
        <a
          href={`#/work/${project.slug}`}
          className="scene-art"
          onClick={open}
          aria-label={`${t(project.title)} — ${t(ui.work.view)}`}
          style={{ viewTransitionName: `art-${project.slug}` }}
        >
          <ProjectArt slug={project.slug} />
        </a>
      </div>
    </section>
  )
}

function Work() {
  return (
    <div id="work" className="work">
      <div className="wrap work-intro">
        <SectionHead index="01" label={ui.work.label} title={ui.work.title} />
      </div>
      {orderedProjects.map((p, i) => (
        <Scene key={p.slug} project={p} index={i} total={orderedProjects.length} />
      ))}
    </div>
  )
}

const SPEEDS = [0.55, -0.15, 0.9]

function Archive() {
  const { t } = useLang()
  const [kind, setKind] = useState('all')
  const [open, setOpen] = useState(null)
  const list = kind === 'all' ? visualWorks : visualWorks.filter((w) => w.kind === kind)
  useReveal([kind])
  const cols = [[], [], []]
  list.forEach((w, i) => cols[i % 3].push([w, i]))

  return (
    <section id="archive" className="section section-dark" data-fx data-dark>
      <div className="wrap">
        <div className="work-head">
          <SectionHead index="02" label={ui.archive.label} title={ui.archive.title} />
          <div className="filters filters-dark" role="group" aria-label="Filter visual work" data-reveal>
            {[{ id: 'all', label: ui.archive.all }, ...visualKinds].map((k) => (
              <button key={k.id} type="button" aria-pressed={kind === k.id} onClick={() => setKind(k.id)}>
                {t(k.label)}
              </button>
            ))}
          </div>
        </div>

        <div className="archive">
          {cols.map((col, ci) => (
            <div key={ci} className="archive-col" data-fx data-speed={list.length > 3 ? SPEEDS[ci] : undefined}>
              {col.map(([w, i]) => (
                <button
                  key={w.id}
                  type="button"
                  className={`tile tile-${w.id}`}
                  data-reveal
                  style={{ '--delay': `${(i % 3) * 70}ms` }}
                  onClick={() => setOpen(w)}
                  aria-label={`${t(w.title)} — ${t(ui.archive.open)} (${w.images.length} ${t(ui.archive.images)})`}
                >
                  <span className="tile-media">
                    <img src={asset(w.images[0])} alt="" loading="lazy" />
                    <span className="tile-count">
                      {w.images.length} {t(ui.archive.images)}
                    </span>
                  </span>
                  <span className="tile-text">
                    <strong>{t(w.title)}</strong>
                    <span>{t(w.category)}</span>
                  </span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      {open && (
        <Lightbox
          items={open.images.map((src) => ({ src: asset(src) }))}
          title={t(open.title)}
          subtitle={t(open.description)}
          link={open.url ? { href: open.url, label: t(ui.gallery.source) } : undefined}
          onClose={() => setOpen(null)}
        />
      )}
    </section>
  )
}

function ToolCard({ tool, i }) {
  const { t } = useLang()
  return (
    <li data-reveal style={{ '--delay': `${i * 80}ms` }}>
      <a href={tool.href} target="_blank" rel="noreferrer" className="tool">
        <span className="tool-name">{tool.name}</span>
        <span className="tool-kind">{t(tool.kind)}</span>
        <p className="tool-body">{t(tool.body)}</p>
        <ul className="tags">
          {tool.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <span className="tool-link">
          {t(ui.tools.repo)}
          <Arrow dir="up-right" />
        </span>
      </a>
    </li>
  )
}

function Tools() {
  return (
    <section className="section section-tools">
      <div className="wrap">
        <SectionHead index="03" label={ui.tools.label} title={ui.tools.title} />
        <ul className="tools">
          {tools.map((tool, i) => (
            <ToolCard key={tool.name} tool={tool} i={i} />
          ))}
        </ul>
      </div>
    </section>
  )
}

function Capabilities() {
  const { t } = useLang()
  return (
    <section className="section section-alt caps-section" data-fx>
      <div className="wrap">
        <SectionHead index="04" label={ui.capabilities.label} title={ui.capabilities.title} />
        <div className="caps">
          {capabilities.map((c, i) => (
            <div className="cap" key={c.no} data-reveal style={{ '--delay': `${i * 90}ms`, '--k': i }}>
              <span className="cap-no">{c.no}</span>
              <h3>{t(c.title)}</h3>
              <p>{t(c.body)}</p>
              <ul className="tags tags-quiet">
                {c.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  const { t } = useLang()
  return (
    <section id="about" className="section" data-fx>
      <div className="wrap about">
        <div className="about-portrait" data-reveal>
          {/* TODO: 换成你的照片：把 portrait.jpg 放进 public/，再改成 <img src={asset('/portrait.jpg')} alt="Suzy Yifei Liu" /> */}
          <div className="portrait-placeholder">
            <span className="portrait-initials">SL</span>
            <span className="portrait-label">Suzy Yifei Liu</span>
          </div>
        </div>
        <div className="about-text">
          <SectionHead index="05" label={ui.about.label} />
          {about.paragraphs.map((p, i) =>
            i === 0 ? (
              <p key={i} className="lead split" data-reveal>
                <Words text={t(p)} />
              </p>
            ) : (
              <p key={i} data-reveal>
                {t(p)}
              </p>
            ),
          )}
          <h3 className="principles-title" data-reveal>
            {t(ui.about.principlesTitle)}
          </h3>
          <ol className="principles">
            {about.principles.map((p, i) => (
              <li key={i} data-reveal style={{ '--delay': `${i * 80}ms` }}>
                <strong>{t(p.title)}</strong>
                <span>{t(p.body)}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function Experience() {
  const { t } = useLang()
  return (
    <section id="experience" className="section section-alt">
      <div className="wrap">
        <SectionHead index="06" label={ui.experience.label} title={ui.experience.title} />
        <ol className="timeline" data-fx>
          {experience.map((e, i) => (
            <li key={i} data-reveal style={{ '--delay': `${i * 70}ms` }}>
              <span className="tl-period">{e.period}</span>
              <div className="tl-main">
                <h3>{t(e.role)}</h3>
                <p className="tl-org">{t(e.org)}</p>
              </div>
              <p className="tl-note">{t(e.note)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default function Home() {
  useReveal([])
  return (
    <main id="main" tabIndex={-1}>
      <Hero />
      <Work />
      <Archive />
      <Tools />
      <Capabilities />
      <About />
      <Experience />
      <Contact index="07" />
    </main>
  )
}
