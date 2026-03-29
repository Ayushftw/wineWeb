import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const DIGIT_REM = 1.05

export function SlotPrice({ value, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const reduced = usePrefersReducedMotion()
  const s = Math.round(value).toString()
  const chars = s.split('')

  return (
    <span ref={ref} className={`inline-flex items-baseline tabular-nums ${className}`}>
      <span className="mr-0.5 text-wine-champagne/90">€</span>
      {chars.map((ch, i) => {
        if (ch === ',') return <span key={i}>,</span>
        const d = parseInt(ch, 10)
        return (
          <span
            key={i}
            className="relative inline-block overflow-hidden align-bottom"
            style={{ height: `${DIGIT_REM}rem`, width: '0.58em' }}
          >
            <motion.span
              className="absolute left-0 top-0 flex flex-col text-right"
              initial={false}
              animate={{
                y: inView ? (reduced ? `-${d * DIGIT_REM}rem` : `-${d * DIGIT_REM}rem`) : 0,
              }}
              transition={{
                duration: reduced ? 0 : 0.9,
                delay: reduced ? 0 : 0.05 * i,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                <span
                  key={n}
                  className="flex h-[1.05rem] items-center justify-center font-medium"
                  style={{ lineHeight: `${DIGIT_REM}rem` }}
                >
                  {n}
                </span>
              ))}
            </motion.span>
          </span>
        )
      })}
    </span>
  )
}
