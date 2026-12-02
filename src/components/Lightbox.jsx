import { useEffect, useRef, useState } from 'react'
import { ui } from '../content'
import { useLang } from '../i18n'

/**
 * Accessible image viewer built on <dialog>.
 * items: [{ src, caption?: {en,zh} }], title: string, link?: { href, label }
 */
export default function Lightbox({ items, start = 0, title, subtitle, link, onClose }) {
  const { t } = useLang()
  const ref = useRef(null)
  const [index, setIndex] = useState(start)
  const touch = useRef(null)
  const count = items.length

  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    const before = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = before
    }
  }, [])

  // preload neighbours
  useEffect(() => {
    ;[index + 1, index - 1].forEach((i) => {
      const item = items[(i + count) % count]
      if (item) new Image().src = item.src
    })
  }, [index, items, count])

  const move = (d) => setIndex((i) => (i + d + count) % count)
  const item = items[index]

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') move(1)
        if (e.key === 'ArrowLeft') move(-1)
      }}
    >
      <div className="lb-inner">
        <header className="lb-bar">
          <div className="lb-title">
            <strong>{title}</strong>
            {subtitle && <span>{subtitle}</span>}
          </div>
          <span className="lb-count" aria-live="polite">
            {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
          <button type="button" className="lb-close" onClick={onClose} aria-label={t(ui.gallery.close)} autoFocus>
            ×
          </button>
        </header>

        <figure
          className="lb-stage"
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touch.current == null) return
            const dx = e.changedTouches[0].clientX - touch.current
            if (Math.abs(dx) > 40) move(dx < 0 ? 1 : -1)
            touch.current = null
          }}
        >
          <img key={item.src} src={item.src} alt={item.caption ? t(item.caption) : `${title} ${index + 1}`} />
          {count > 1 && (
            <>
              <button type="button" className="lb-nav lb-prev" onClick={() => move(-1)} aria-label={t(ui.gallery.prev)}>
                ‹
              </button>
              <button type="button" className="lb-nav lb-next" onClick={() => move(1)} aria-label={t(ui.gallery.next)}>
                ›
              </button>
            </>
          )}
        </figure>

        <footer className="lb-foot">
          <p className="lb-caption">{item.caption ? t(item.caption) : ''}</p>
          {link && (
            <a href={link.href} target="_blank" rel="noreferrer" className="lb-link">
              {link.label} ↗
            </a>
          )}
        </footer>

        {count > 1 && (
          <div className="lb-thumbs" role="group" aria-label="Thumbnails">
            {items.map((it, i) => (
              <button
                key={it.src}
                type="button"
                className={i === index ? 'is-current' : ''}
                aria-current={i === index ? 'true' : undefined}
                aria-label={`${i + 1}`}
                onClick={() => setIndex(i)}
              >
                <img src={it.src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        )}
      </div>
    </dialog>
  )
}
