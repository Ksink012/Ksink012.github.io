import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

/** Minimal hash router: '#/work/slug' → { name: 'case', slug }, anything else → home. */
function parseHash() {
  const hash = window.location.hash || ''
  const match = hash.match(/^#\/work\/([\w-]+)/)
  if (match) return { name: 'case', slug: match[1] }
  return { name: 'home', anchor: hash.replace(/^#\/?/, '') || null }
}

let current = typeof window !== 'undefined' ? parseHash() : { name: 'home', anchor: null }
const listeners = new Set()
const emit = () => listeners.forEach((l) => l(current))

export function useHashRoute() {
  const [route, setRoute] = useState(current)
  useEffect(() => {
    listeners.add(setRoute)
    const onChange = () => {
      current = parseHash()
      emit()
    }
    window.addEventListener('hashchange', onChange)
    return () => {
      listeners.delete(setRoute)
      window.removeEventListener('hashchange', onChange)
    }
  }, [])
  return route
}

/**
 * Navigate to a hash route. Where supported, the change runs inside a View Transition so
 * elements sharing a view-transition-name (project artwork, titles) morph between pages.
 * `after` runs synchronously once the new page is rendered (e.g. to set the scroll position).
 */
export function navigate(hash, { after } = {}) {
  const run = () => {
    history.pushState(null, '', hash)
    current = { ...parseHash(), noScroll: !!after }
    flushSync(emit)
    after?.()
  }
  if (document.startViewTransition && !prefersReducedMotion()) document.startViewTransition(run)
  else run()
}

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

/** Adds `is-visible` to elements with [data-reveal] as they scroll into view. */
export function useReveal(deps = []) {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]:not(.is-visible)')
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            io.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

/** True once the page has scrolled past `offset` pixels. */
export function useScrolled(offset = 24) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [offset])
  return scrolled
}

/** Id of the section currently in view, for nav highlighting. */
export function useActiveSection(ids) {
  const [active, setActive] = useState(null)
  const key = ids.join(',')
  const idsRef = useRef(ids)
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    idsRef.current.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [key])
  return active
}
