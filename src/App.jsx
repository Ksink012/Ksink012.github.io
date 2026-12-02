import { useEffect } from 'react'
import { LangProvider, useLang } from './i18n'
import { useHashRoute, prefersReducedMotion } from './hooks'
import { useScrollFX } from './scrollfx'
import { projects, site, ui } from './content'
import Nav from './components/Nav'
import Home from './components/Home'
import CaseStudy from './components/CaseStudy'

function Footer() {
  const { t } = useLang()
  return (
    <footer className="footer" data-dark>
      <div className="wrap footer-inner">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span className="footer-built">{t(ui.footer.built)}</span>
        <a href="#/" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' }) }}>
          {t(ui.footer.top)} ↑
        </a>
      </div>
    </footer>
  )
}

function Shell() {
  const route = useHashRoute()
  const { t } = useLang()
  useScrollFX([route])

  // Page title follows route + language
  useEffect(() => {
    const project = route.name === 'case' ? projects.find((p) => p.slug === route.slug) : null
    document.title = project ? `${t(project.title)} — ${site.name}` : `${site.name} — ${t(ui.hero.kicker)}`
  }, [route, t])

  // Scroll handling only when the route itself changes
  useEffect(() => {
    if (route.noScroll) return
    if (route.name === 'case' || !route.anchor) {
      window.scrollTo(0, 0)
      return
    }
    // wait a frame so the home sections exist after navigating back from a case study
    const id = requestAnimationFrame(() => {
      const el = document.getElementById(route.anchor)
      if (el) el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
    })
    return () => cancelAnimationFrame(id)
  }, [route])

  return (
    <>
      <a href="#main" className="skip-link" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }}>
        Skip to content
      </a>
      <div className="page-progress" aria-hidden="true" />
      <Nav onHome={route.name === 'home'} />
      {route.name === 'case' ? <CaseStudy key={route.slug} slug={route.slug} /> : <Home />}
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <LangProvider>
      <Shell />
    </LangProvider>
  )
}
