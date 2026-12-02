import { useEffect } from 'react'
import { prefersReducedMotion } from './hooks'

/**
 * Tiny scroll-driven effects engine (no dependencies).
 *
 * Every element with [data-fx] gets CSS custom properties updated on scroll:
 *   --p  progress through the viewport: 0 when its top meets the viewport bottom,
 *        1 when its bottom leaves the viewport top
 *   --e  "enter" progress: 0 when its top meets the viewport bottom,
 *        1 when its top reaches 35% of the viewport height
 *   --c  centred progress: -1 … 1, 0 when the element is centred
 *
 * data-fx="pin" elements (a tall section with a sticky child) also get
 *   --pin  0 … 1 while the sticky child is pinned
 * and drive an optional horizontal [data-track] inside them.
 *
 * [data-speed] on an element makes it translate by --c × speed (parallax).
 */
function update(els, vh) {
  for (const el of els) {
    const r = el.getBoundingClientRect()
    if (r.bottom < -vh || r.top > vh * 2) continue
    const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)))
    const e = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.65)))
    const c = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2)))
    const s = el.style
    s.setProperty('--p', p.toFixed(4))
    s.setProperty('--e', e.toFixed(4))
    s.setProperty('--c', c.toFixed(4))

    const speed = el.dataset.speed
    if (speed) el.style.transform = `translate3d(0, ${(c * parseFloat(speed) * 100).toFixed(1)}px, 0)`

    if (el.dataset.fx === 'pin') {
      const travel = r.height - vh
      const pin = travel > 0 ? Math.min(1, Math.max(0, -r.top / travel)) : 0
      s.setProperty('--pin', pin.toFixed(4))
      const track = el.querySelector('[data-track]')
      if (track) {
        const max = track.scrollWidth - track.parentElement.clientWidth
        track.style.transform = `translate3d(${(-pin * Math.max(0, max)).toFixed(1)}px, 0, 0)`
        const items = track.children.length
        const counter = el.querySelector('[data-counter]')
        if (counter && items) {
          const idx = Math.min(items, Math.floor(pin * items * 0.999) + 1)
          const txt = String(idx).padStart(2, '0')
          if (counter.textContent !== txt) counter.textContent = txt
        }
      }
    }
  }
}

export function useScrollFX(deps = []) {
  useEffect(() => {
    if (prefersReducedMotion()) {
      document.documentElement.classList.add('fx-off')
      return
    }
    document.documentElement.classList.add('fx-on')
    let els = []
    let raf = 0
    const collect = () => {
      els = Array.from(document.querySelectorAll('[data-fx]'))
    }
    const frame = () => {
      raf = 0
      const vh = window.innerHeight
      update(els, vh)
      const doc = document.documentElement
      const max = doc.scrollHeight - vh
      doc.style.setProperty('--page', max > 0 ? (window.scrollY / max).toFixed(4) : '0')
      // the project scene crossing the middle of the viewport sets the page colour
      let theme = null
      for (const el of document.querySelectorAll('[data-theme]')) {
        const r = el.getBoundingClientRect()
        if (r.top <= vh * 0.5 && r.bottom >= vh * 0.5) theme = el
      }
      if (theme) {
        doc.style.setProperty('--theme-bg', theme.dataset.themeBg)
        doc.style.setProperty('--theme-fg', theme.dataset.themeFg)
        doc.classList.add('has-theme')
      } else if (doc.classList.contains('has-theme')) {
        doc.classList.remove('has-theme')
        doc.style.removeProperty('--theme-fg')
      }
      // dark sections (or a dark theme) under the nav bar → dark nav
      const probe = 36
      let dark = !!theme && theme.dataset.themeDark === '1'
      for (const el of document.querySelectorAll('[data-dark]')) {
        const r = el.getBoundingClientRect()
        if (r.top <= probe && r.bottom >= probe) dark = true
      }
      doc.classList.toggle('nav-dark', dark)
    }
    const request = () => {
      if (!raf) raf = requestAnimationFrame(frame)
    }

    collect()
    frame()
    const mo = new MutationObserver(() => {
      collect()
      request()
    })
    mo.observe(document.getElementById('root'), { childList: true, subtree: true })
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    return () => {
      cancelAnimationFrame(raf)
      mo.disconnect()
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

/** Split text into word spans for staggered reveals; keeps *emphasis* markers working. */
export function splitWords(text) {
  const out = []
  let i = 0
  text.split(/(\*[^*]+\*)/g).forEach((chunk) => {
    if (!chunk) return
    const em = chunk.startsWith('*') && chunk.endsWith('*')
    const body = em ? chunk.slice(1, -1) : chunk
    // CJK: 1–2 characters per token with trailing punctuation attached (no line starts with 、，。); Latin: per word
    // CJK: break only after punctuation so words stay whole; very long clauses are chunked so they can still wrap
    const tokens = /[㐀-鿿]/.test(body)
      ? (body.match(/[^、，。！？：；）」』”…]+[、，。！？：；）」』”…]*|[、，。！？：；）」』”…]+/g) || []).flatMap((clause) =>
          clause.length > 9 ? clause.match(/[㐀-鿿]{1,4}[、，。！？：；）」』”…]*|[^㐀-鿿]+/g) || [clause] : [clause],
        )
      : body.split(/(\s+)/)
    tokens.forEach((tok) => {
      if (!tok) return
      if (/^\s+$/.test(tok)) {
        out.push({ space: true, key: i++ })
        return
      }
      // keep spaces between CJK and Latin runs (e.g. 连接 ESP32)
      if (/^\s/.test(tok)) out.push({ space: true, key: i++ })
      out.push({ word: tok.trim(), em, key: i++ })
      if (/\s$/.test(tok)) out.push({ space: true, key: i++ })
    })
  })
  return out
}
