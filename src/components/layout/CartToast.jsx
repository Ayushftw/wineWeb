import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import { useShop } from '../../hooks/useShop'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export function CartToast() {
  const { toast, dismissToast } = useShop()
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (!toast) return
    const t = window.setTimeout(dismissToast, 3400)
    return () => window.clearTimeout(t)
  }, [toast, dismissToast])

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={reduced ? false : { x: 120, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={reduced ? {} : { x: 80, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="fixed bottom-6 right-6 z-[250] flex max-w-[calc(100vw-2rem)] items-center gap-3 rounded-xl border border-wine-champagne/30 bg-wine-burgundy/95 px-4 py-3 shadow-2xl backdrop-blur-md md:bottom-10 md:right-10"
        >
          <svg width="36" height="40" viewBox="0 0 36 40" className="shrink-0 text-wine-champagne" aria-hidden>
            <path
              d="M18 4c-5 7-10 14-9 20a8 8 0 1018 0c1-6-4-13-9-20z"
              fill="#7B1D3A"
              stroke="currentColor"
              strokeWidth="0.8"
            />
            <path d="M18 32v5M14 39h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
          <div>
            <p className="font-body text-[10px] uppercase tracking-[0.2em] text-wine-champagne/70">Added</p>
            <p className="font-display text-base text-wine-ivory">{toast.name}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
