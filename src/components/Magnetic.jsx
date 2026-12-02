import { useRef } from 'react'

/**
 * A link/button that is pulled toward the pointer while hovered; its label moves a little
 * further than its body for depth. Falls back to a normal element on touch / reduced motion.
 */
export default function Magnetic({ as: Tag = 'a', strength = 0.35, className = '', children, ...props }) {
  const ref = useRef(null)
  const move = (e) => {
    const el = ref.current
    if (!el || e.pointerType === 'touch' || document.documentElement.classList.contains('fx-off')) return
    const r = el.getBoundingClientRect()
    const x = e.clientX - (r.left + r.width / 2)
    const y = e.clientY - (r.top + r.height / 2)
    el.style.setProperty('--mx', `${(x * strength).toFixed(1)}px`)
    el.style.setProperty('--my', `${(y * strength).toFixed(1)}px`)
    el.style.setProperty('--fx', `${((e.clientX - r.left) / r.width) * 100}%`)
    el.style.setProperty('--fy', `${((e.clientY - r.top) / r.height) * 100}%`)
  }
  const leave = () => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--mx', '0px')
    el.style.setProperty('--my', '0px')
  }
  return (
    <Tag ref={ref} className={`magnetic ${className}`} onPointerMove={move} onPointerLeave={leave} {...props}>
      <span className="magnetic-fill" aria-hidden="true" />
      <span className="magnetic-label">{children}</span>
    </Tag>
  )
}
