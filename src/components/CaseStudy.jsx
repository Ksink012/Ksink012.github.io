import { useState } from 'react'
import { orderedProjects, ui } from '../content'
import { Lines, useLang } from '../i18n'
import { navigate, useReveal } from '../hooks'
import { asset } from '../asset'
import ProjectArt from './Art'
import Contact from './Contact'
import Lightbox from './Lightbox'
import { Arrow } from './Home'

function Block({ title, children, wide = false }) {
  return (
    <section className={`case-block${wide ? ' case-block-wide' : ''}`}>
      <h2 data-reveal>{title}</h2>
      {children}
    </section>
  )
}

export default function CaseStudy({ slug }) {
  const { t, lang } = useLang()
  const index = orderedProjects.findIndex((p) => p.slug === slug)
  const project = orderedProjects[index]
  const next = orderedProjects[(index + 1) % orderedProjects.length]
  const [viewer, setViewer] = useState(null)
  useReveal([slug, lang])

  if (!project) {
    return (
      <main id="main" tabIndex={-1} className="case-missing wrap">
        <h1>404</h1>
        <a href="#/work" className="btn btn-primary">
          <Arrow dir="left" />
          {t(ui.case.back)}
        </a>
      </main>
    )
  }

  const gallery = (project.gallery || []).map((g) => ({ ...g, src: asset(g.src) }))

  const th = project.theme
  const back = (e) => {
    e.preventDefault()
    navigate('#/work', {
      after: () => document.getElementById(`scene-${project.slug}`)?.scrollIntoView({ block: 'center' }),
    })
  }

  return (
    <main
      id="main"
      tabIndex={-1}
      className="case"
      style={{ '--tone': th.accent, '--scene-bg': th.bg, '--scene-fg': th.fg, '--scene-accent': th.accent }}
    >
      <header className={`case-hero${th.dark ? ' scene-dark' : ''}`} data-fx data-dark={th.dark ? '' : undefined}>
        <div className="wrap case-hero-grid">
          <div className="case-hero-text">
            <a href="#/work" className="back-link" onClick={back}>
              <Arrow dir="left" />
              {t(ui.case.back)}
            </a>
            <p className="scene-index">
              <span>{String(index + 1).padStart(2, '0')}</span>
              <span className="scene-client">
                {t(project.client)} · {project.year}
              </span>
            </p>
            <h1 className="case-title" style={{ viewTransitionName: `title-${project.slug}` }}>
              {t(project.title)}
            </h1>
            <p className="case-summary split" data-reveal>
              <Lines text={t(project.summary)} />
            </p>
            {project.pending && <p className="case-sample">{t(ui.case.pendingNote)}</p>}
          </div>
          <div className="case-hero-art" style={{ viewTransitionName: `art-${project.slug}` }}>
            <ProjectArt slug={project.slug} />
          </div>
        </div>
      </header>

      <div className="wrap">
        {project.facts?.length > 0 && (
          <dl className="facts" style={{ '--cols': Math.min(project.facts.length, 4) }}>
            {project.facts.map((f) => (
              <div key={f.label.en} data-reveal>
                <dt>{t(f.label)}</dt>
                <dd>{t(f.value)}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      <div className="wrap case-body">
        {project.challenge && (
          <Block title={t(ui.case.challenge)}>
            <p className="case-lead split" data-reveal>
              <Lines text={t(project.challenge)} />
            </p>
          </Block>
        )}

        {project.sections?.map((s) => (
          <Block key={s.heading.en} title={t(s.heading)}>
            <p className="case-text" data-reveal>
              {t(s.body)}
            </p>
          </Block>
        ))}

        {project.decisions?.length > 0 && (
          <Block title={t(ui.case.approach)}>
            <ol className="decisions">
              {project.decisions.map((d, i) => (
                <li key={i} data-reveal>
                  <span className="decision-no">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{t(d.title)}</h3>
                    <p>{t(d.body)}</p>
                    {d.tradeoff && (
                      <p className="tradeoff">
                        <span>{t(ui.case.tradeoff)}</span>
                        {t(d.tradeoff)}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </Block>
        )}
      </div>

      {project.flow?.length > 0 && (
        <div className="wrap case-flow-wrap">
          <Block title={t(ui.case.flow)} wide>
            <ol className="flow">
              {project.flow.map((f, i) => (
                <li key={i} data-reveal style={{ '--delay': `${i * 60}ms` }}>
                  <span className="flow-step">{String(i + 1).padStart(2, '0')}</span>
                  <span className="flow-actor">{t(f.actor)}</span>
                  <h3>{t(f.title)}</h3>
                  <p>{t(f.body)}</p>
                </li>
              ))}
            </ol>
          </Block>
        </div>
      )}

      {project.system?.length > 0 && (
        <div className="wrap case-body">
          <Block title={t(ui.case.system)}>
            <ul className="system" data-reveal>
              {project.system.map((s, i) => (
                <li key={i}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {t(s)}
                </li>
              ))}
            </ul>
          </Block>
        </div>
      )}

      {gallery.length > 0 && (
        <div className="wrap wrap-wide case-gallery-wrap">
          <Block title={t(ui.case.gallery)} wide>
            <div className={`case-gallery count-${Math.min(gallery.length, 3)}`}>
              {gallery.map((g, i) => (
                <figure key={g.src} data-reveal style={{ '--delay': `${(i % 3) * 70}ms` }}>
                  <button type="button" onClick={() => setViewer(i)} aria-label={`${t(ui.case.gallery)} ${i + 1}`}>
                    <img src={g.src} alt={t(g.caption)} loading="lazy" />
                  </button>
                  <figcaption>{t(g.caption)}</figcaption>
                </figure>
              ))}
            </div>
          </Block>
        </div>
      )}

      {(project.learned || project.links?.length > 0) && (
        <div className="wrap case-body">
          {project.learned && (
            <Block title={t(ui.case.learned)}>
              <blockquote className="learned" data-reveal>
                {t(project.learned)}
              </blockquote>
            </Block>
          )}

          {project.links?.length > 0 && (
            <Block title={t(ui.case.links)}>
              <ul className="case-links" data-reveal>
                {project.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} target="_blank" rel="noreferrer">
                      {t(l.label)}
                      <Arrow dir="up-right" />
                    </a>
                  </li>
                ))}
              </ul>
            </Block>
          )}
        </div>
      )}

      {next && next.slug !== project.slug && (
        <div className="wrap">
          <a
            href={`#/work/${next.slug}`}
            className="next-project"
            data-reveal
            style={{ '--scene-bg': next.theme.bg, '--scene-fg': next.theme.fg, '--scene-accent': next.theme.accent }}
            onClick={(e) => {
              e.preventDefault()
              navigate(`#/work/${next.slug}`, { after: () => window.scrollTo(0, 0) })
            }}
          >
            <span className="next-label">{t(ui.case.next)}</span>
            <span className="next-title">
              {t(next.title)}
              <Arrow />
            </span>
            <span className={`next-cover${next.theme.dark ? ' scene-dark' : ''}`}>
              <ProjectArt slug={next.slug} />
            </span>
          </a>
        </div>
      )}

      <Contact index="→" />

      {viewer != null && <Lightbox items={gallery} start={viewer} title={t(project.title)} onClose={() => setViewer(null)} />}
    </main>
  )
}
