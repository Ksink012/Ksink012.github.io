import { useState } from 'react'
import { site, ui } from '../content'
import { Lines, useLang } from '../i18n'
import Magnetic from './Magnetic'
import { Arrow } from './Home'

export default function Contact({ index = '07' }) {
  const { t } = useLang()
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }

  return (
    <section
      id="contact"
      className="section contact"
      data-fx
      data-dark
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--gx', `${e.clientX - r.left}px`)
        e.currentTarget.style.setProperty('--gy', `${e.clientY - r.top}px`)
      }}
    >
      <span className="contact-glow" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow eyebrow-light" data-reveal>
          <span className="eyebrow-no">{index}</span>
          {t(ui.contact.label)}
        </p>
        <div className="contact-top">
          <h2 className="contact-title split" data-reveal>
            <Lines text={t(ui.contact.title)} />
          </h2>
          <div className="contact-cta" data-reveal>
            <Magnetic href={`mailto:${site.email}`} className="contact-me" strength={0.45}>
              {t(ui.contact.me)}
              <Arrow dir="up-right" />
            </Magnetic>
          </div>
        </div>
        <div className="contact-row" data-reveal>
          <a className="contact-email" href={`mailto:${site.email}`}>
            {site.email}
            <Arrow dir="up-right" />
          </a>
          <button type="button" className="btn btn-light" onClick={copy} aria-live="polite">
            {copied ? t(ui.contact.copied) : t(ui.contact.copy)}
          </button>
        </div>
        <p className="contact-note" data-reveal>
          {t(ui.contact.reply)}
        </p>
        <ul className="socials" data-reveal>
          {site.socials.filter((s) => s.href).map((s) => (
            <li key={s.label}>
              <a href={s.href} target={s.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                {s.label}
                <Arrow dir="up-right" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
