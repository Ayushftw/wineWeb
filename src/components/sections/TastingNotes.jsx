import { AnimatePresence, motion, useInView } from 'framer-motion'
import { useEffect, useId, useRef, useState } from 'react'
import { reviews } from '../../data/wines'
import { SectionHeading } from '../ui/SectionHeading'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

function WineGlassIcon({ animKey, reduced }) {
  const id = useId().replace(/:/g, '')
  const clipId = `bowl-${id}`

  return (
    <svg width="52" height="60" viewBox="0 0 52 60" className="shrink-0 text-wine-champagne" aria-hidden>
      <defs>
        <clipPath id={clipId}>
          <path d="M26 10 L44 34 Q26 46 8 34 Z" />
        </clipPath>
      </defs>
      <motion.rect
        key={animKey}
        x="8"
        width="36"
        fill="#7B1D3A"
        clipPath={`url(#${clipId})`}
        initial={reduced ? false : { height: 2, y: 42 }}
        animate={{ height: 30, y: 12 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      />
      <path
        d="M26 8 L46 36 Q26 50 6 36 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.65"
      />
      <path d="M26 50 L26 54 M20 56 H32" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}

function ReviewStars({ count, started, reduced }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${count} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((s) => (
        <motion.span
          key={s}
          className="text-wine-champagne"
          initial={false}
          animate={{
            opacity: started && s <= count ? 1 : 0.12,
            scale: started && s <= count ? 1 : 0.9,
          }}
          transition={{
            delay: reduced ? 0 : started ? 0.09 * s : 0,
            duration: 0.32,
          }}
        >
          ★
        </motion.span>
      ))}
    </div>
  )
}

export function TastingNotes() {
  const reduced = usePrefersReducedMotion()
  const [i, setI] = useState(0)
  const [hover, setHover] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-12%' })
  const r = reviews[i]

  useEffect(() => {
    if (reduced || hover) return
    const t = setInterval(() => setI((v) => (v + 1) % reviews.length), 4000)
    return () => clearInterval(t)
  }, [reduced, hover])

  return (
    <section ref={ref} id="reviews" className="bg-wine-burgundy/25 px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow="Voices" title="Tasting Notes" align="center" />

        <div
          className="relative mx-auto mt-8 min-h-[300px] max-w-lg md:min-h-[320px]"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          {reviews.map((rev, idx) => {
            if (idx === i) return null
            const offset = idx - i
            return (
              <motion.div
                key={rev.id}
                className="absolute left-1/2 top-4 w-[88%] max-w-md -translate-x-1/2 rounded-2xl border border-white/10 bg-wine-burgundy/30 shadow-lg backdrop-blur-sm"
                style={{ zIndex: 5 + idx }}
                initial={false}
                animate={{
                  rotate: hover ? offset * 5 : offset * 2,
                  x: hover ? offset * 14 : offset * 5,
                  y: hover ? 10 + Math.abs(offset) * 8 : 18 + Math.abs(offset) * 4,
                  scale: hover ? 0.98 - Math.abs(offset) * 0.03 : 0.96,
                  opacity: hover ? 0.75 - Math.abs(offset) * 0.12 : 0.4,
                }}
                transition={{ type: 'spring', stiffness: 280, damping: 26 }}
              >
                <p className="truncate px-4 py-3 text-center font-display text-sm italic text-wine-ivory/70">
                  {rev.wine}
                </p>
              </motion.div>
            )
          })}

          <AnimatePresence mode="wait">
            <motion.div
              key={r.id}
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
              className="relative z-20 flex flex-col items-center gap-5 rounded-2xl border border-white/15 bg-wine-ink/85 p-8 shadow-2xl backdrop-blur-md md:p-10"
            >
              <WineGlassIcon animKey={r.id} reduced={reduced} />
              <ReviewStars key={r.id} count={r.stars} started={inView} reduced={reduced} />
              <blockquote className="text-center font-display text-xl italic leading-snug text-wine-ivory md:text-2xl">
                “{r.quote}”
              </blockquote>
              <footer className="text-center font-body text-sm text-wine-champagne/80">
                {r.author} · <span className="text-wine-rose">{r.wine}</span>
              </footer>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex justify-center gap-2">
          {reviews.map((_, idx) => (
            <button
              key={idx}
              type="button"
              data-cursor-crosshair
              aria-label={`Show review ${idx + 1}`}
              onClick={() => setI(idx)}
              className={`h-2 w-2 rounded-full transition-colors ${idx === i ? 'bg-wine-champagne' : 'bg-wine-champagne/25 hover:bg-wine-champagne/45'}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
