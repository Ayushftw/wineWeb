import { motion } from 'framer-motion'
import { useState } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export function CurtainReveal({ children, onComplete }) {
  const reduced = usePrefersReducedMotion()
  const [done, setDone] = useState(reduced)

  if (reduced) {
    return <>{children}</>
  }

  return (
    <>
      {children}
      {!done && (
        <div className="pointer-events-none fixed inset-0 z-[100] flex flex-col">
          <motion.div
            className="h-1/2 w-full origin-top bg-wine-burgundy shadow-[inset_0_-40px_80px_rgba(0,0,0,0.35)]"
            initial={{ y: 0 }}
            animate={{ y: '-100%' }}
            transition={{ duration: 1.15, ease: [0.76, 0, 0.24, 1], delay: 0.15 }}
          />
          <motion.div
            className="h-1/2 w-full origin-bottom bg-wine-burgundy shadow-[inset_0_40px_80px_rgba(0,0,0,0.35)]"
            initial={{ y: 0 }}
            animate={{ y: '100%' }}
            transition={{ duration: 1.15, ease: [0.76, 0, 0.24, 1], delay: 0.15 }}
            onAnimationComplete={() => {
              setDone(true)
              onComplete?.()
            }}
          />
          <motion.div
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
          >
            <span className="font-display text-2xl tracking-[0.55em] text-wine-champagne/90 md:text-3xl">
              TIME FOR WINE
            </span>
          </motion.div>
        </div>
      )}
    </>
  )
}
