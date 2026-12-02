import { useEffect, useState } from 'react'
import { site, ui } from '../content'
import { useLang } from '../i18n'
import { useActiveSection, useScrolled } from '../hooks'

const SECTIONS = ['work', 'archive', 'about', 'contact']

export default function Nav({ onHome }) {
  const { t, lang, setLang } = useLang()
  const scrolled = useScrolled()
  const active = useActiveSection(onHome ? SECTIONS : [])
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`nav${scrolled ? ' nav-scrolled' : ''}${open ? ' nav-open' : ''}`}>
      <div className="nav-inner">
        <a href="#/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true" />
          {site.name}
        </a>

        <nav className="nav-links" aria-label="Primary">
          {SECTIONS.map((id) => (
            <a
              key={id}
              href={`#/${id}`}
              className={active === id ? 'is-active' : ''}
              aria-current={active === id ? 'true' : undefined}
              onClick={() => setOpen(false)}
            >
              {t(ui.nav[id])}
            </a>
          ))}
        </nav>

        <div className="nav-tools">
          <div className="lang-switch" role="group" aria-label="Language">
            <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>
              EN
            </button>
            <button type="button" aria-pressed={lang === 'zh'} onClick={() => setLang('zh')}>
              中
            </button>
          </div>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
