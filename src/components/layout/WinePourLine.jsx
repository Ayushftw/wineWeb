import { motion } from 'framer-motion'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export function WinePourLine() {
  const reduced = usePrefersReducedMotion()

  if (reduced) return null

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[85] w-px bg-gradient-to-b from-wine-aged via-wine-champagne/60 to-transparent"
      initial={{ height: 0, opacity: 0.9 }}
      animate={{ height: '100vh', opacity: 0.35 }}
      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      aria-hidden
    />
  )
}
