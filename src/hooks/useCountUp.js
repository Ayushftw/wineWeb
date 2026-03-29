import { animate } from 'framer-motion'
import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

/**
 * @param {number} end — target value
 * @param {{ duration?: number; enabled?: boolean; decimals?: number }} [opts]
 */
export function useCountUp(end, { duration = 2, enabled = false, decimals = 0 } = {}) {
  const reduced = usePrefersReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!enabled) return
    if (reduced) {
      queueMicrotask(() => setValue(end))
      return
    }
    const controls = animate(0, end, {
      duration,
      ease: [0.33, 1, 0.68, 1],
      onUpdate: (latest) =>
        setValue(decimals > 0 ? Number(latest.toFixed(decimals)) : Math.round(latest)),
    })
    return () => controls.stop()
  }, [enabled, end, duration, decimals, reduced])

  return value
}
