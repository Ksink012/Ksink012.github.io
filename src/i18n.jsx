import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { splitWords } from './scrollfx'

const LangContext = createContext(null)
const STORAGE_KEY = 'portfolio-lang'

function initialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'zh') return saved
  } catch {
    /* storage unavailable */
  }
  return typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('zh') ? 'zh' : 'en'
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* ignore */
    }
  }, [lang])

  const t = useCallback((value) => {
    if (value == null) return ''
    if (typeof value === 'string') return value
    return value[lang] ?? value.en ?? ''
  }, [lang])

  const toggle = useCallback(() => setLang((l) => (l === 'en' ? 'zh' : 'en')), [])
  const ctx = useMemo(() => ({ lang, setLang, toggle, t }), [lang, toggle, t])

  return <LangContext.Provider value={ctx}>{children}</LangContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLang() {
  return useContext(LangContext)
}

/**
 * Renders a string where *words* become an italic serif emphasis.
 */
export function Rich({ text }) {
  const parts = text.split(/(\*[^*]+\*)/g)
  return parts.map((part, i) =>
    part.startsWith('*') && part.endsWith('*') ? (
      <em key={i} className="serif-em">{part.slice(1, -1)}</em>
    ) : (
      part
    ),
  )
}

/**
 * Text split into masked words grouped by rendered line: when the nearest [data-reveal]
 * parent becomes visible, each line slides up after the previous one.
 */
export function Lines({ text }) {
  const ref = useRef(null)
  const parts = splitWords(text)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const assign = () => {
      let line = -1
      let last = null
      el.querySelectorAll(':scope > .w').forEach((w) => {
        const top = w.offsetTop
        if (last === null || Math.abs(top - last) > 4) {
          line += 1
          last = top
        }
        w.style.setProperty('--i', line)
      })
    }
    assign()
    const ro = new ResizeObserver(assign)
    ro.observe(el)
    return () => ro.disconnect()
  }, [text])

  return (
    <span className="lines" ref={ref}>
      {parts.map((p) =>
        p.space ? (
          ' '
        ) : (
          <span key={p.key} className={`w${p.em ? ' serif-em' : ''}`}>
            <span className="wi">{p.word}</span>
          </span>
        ),
      )}
    </span>
  )
}

export const Words = Lines
