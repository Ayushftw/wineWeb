import { animate } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export function CountUp({ end, suffix = '', duration = 1.6 }) {
  const [v, setV] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-5%' })
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (!inView) return
    if (reduced) {
      queueMicrotask(() => setV(end))
      return
    }
    const c = animate(0, end, {
      duration,
      ease: [0.33, 1, 0.68, 1],
      onUpdate: (latest) => setV(Math.round(latest)),
    })
    return () => c.stop()
  }, [inView, end, duration, reduced])

  return (
    <span ref={ref}>
      {v}
      {suffix}
    </span>
  )
}
