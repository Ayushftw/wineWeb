import { useRef, useCallback } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const RANGE = 80
const MAX_PULL = 14

export function Magnetic({ children, className = '', strength = 1 }) {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()

  const onMove = useCallback(
    (e) => {
      if (reduced || !ref.current) return
      const el = ref.current
      const r = el.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const dist = Math.hypot(dx, dy)
      if (dist > RANGE) {
        el.style.transform = 'translate(0,0)'
        return
      }
      const pull = (1 - dist / RANGE) * MAX_PULL * strength
      const ux = (dx / (dist || 1)) * pull
      const uy = (dy / (dist || 1)) * pull
      el.style.transform = `translate(${ux}px,${uy}px)`
    },
    [reduced, strength]
  )

  const onLeave = useCallback(() => {
    if (ref.current) ref.current.style.transform = 'translate(0,0)'
  }, [])

  return (
    <span
      ref={ref}
      className={className}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ display: 'inline-flex', transition: reduced ? undefined : 'transform 0.2s ease-out' }}
    >
      {children}
    </span>
  )
}
