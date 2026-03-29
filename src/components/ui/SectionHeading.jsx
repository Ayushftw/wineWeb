import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export function SectionHeading({ eyebrow, title, align = 'left' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-12% 0px' })
  const reduced = usePrefersReducedMotion()
  const words = title.split(' ')

  return (
    <div
      ref={ref}
      className={`mb-12 md:mb-16 ${align === 'center' ? 'text-center' : 'text-left'}`}
    >
      {eyebrow && (
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={inView ? { opacity: 0.85, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-body text-xs uppercase tracking-[0.35em] text-wine-champagne/70 mb-4"
        >
          {eyebrow}
        </motion.p>
      )}
      <h2
        className={`font-display text-4xl md:text-5xl lg:text-6xl text-wine-ivory font-semibold leading-tight flex flex-wrap gap-x-4 gap-y-1 ${
          align === 'center' ? 'justify-center w-full' : 'justify-start'
        }`}
      >
        {words.map((word, i) => (
          <span key={i} className="inline-block overflow-hidden pb-1">
            <motion.span
              className="inline-block"
              initial={reduced ? false : { y: '115%' }}
              animate={inView ? { y: 0 } : {}}
              transition={{
                duration: 0.65,
                delay: reduced ? 0 : 0.08 * i,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </h2>
    </div>
  )
}
