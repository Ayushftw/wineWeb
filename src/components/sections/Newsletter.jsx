import { motion } from 'framer-motion'
import { useCallback, useMemo, useState } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

function ConfettiBurst({ active, reduced }) {
  const pieces = useMemo(() => {
    if (!active || reduced) return []
    return Array.from({ length: 42 }, (_, i) => {
      const r = () => Math.random()
      return {
        id: i,
        x: (r() - 0.5) * 420,
        y: -80 - r() * 120,
        rot: (r() - 0.5) * 720,
        delay: r() * 0.08,
        hue: r() > 0.5 ? '#7B1D3A' : r() > 0.5 ? '#F2DBA1' : '#C9A0A0',
        round: r() > 0.5,
      }
    })
  }, [active, reduced])

  if (!pieces.length) return null

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className="absolute left-1/2 top-1/2"
          style={{
            width: p.round ? 10 : 5,
            height: p.round ? 10 : 12,
            borderRadius: p.round ? '50%' : 2,
            background: p.hue,
            marginLeft: -5,
            marginTop: -5,
          }}
          initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
          animate={{
            x: p.x,
            y: p.y,
            rotate: p.rot,
            opacity: 0,
          }}
          transition={{ duration: 1.2, delay: p.delay, ease: 'easeOut' }}
        />
      ))}
    </div>
  )
}

export function Newsletter() {
  const reduced = usePrefersReducedMotion()
  const [submitted, setSubmitted] = useState(false)
  const [val, setVal] = useState('')
  const [burst, setBurst] = useState(false)

  const onSubmit = useCallback(
    (e) => {
      e.preventDefault()
      if (!val.trim()) return
      setSubmitted(true)
      setBurst(true)
      window.setTimeout(() => setBurst(false), 1500)
    },
    [val]
  )

  return (
    <section
      id="newsletter"
      data-cursor-wine-drop
      className="relative overflow-hidden px-5 py-24 md:py-32"
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-wine-burgundy via-wine-ink to-wine-ink"
        animate={
          reduced
            ? {}
            : {
                backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
              }
        }
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        style={{ backgroundSize: '200% 200%' }}
      />
      <div className="relative z-10 mx-auto max-w-xl text-center">
        <motion.h2
          className="font-display text-3xl text-wine-ivory md:text-5xl"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Join the cellar list
        </motion.h2>
        <p className="mt-4 font-body text-wine-ivory/75">
          Limited releases, private tastings, and pairing notes — delivered with restraint.
        </p>

        <form onSubmit={onSubmit} className="relative mt-10">
          <ConfettiBurst active={burst} reduced={reduced} />
          <div className="nl-underline mx-auto flex max-w-md border-b border-white/20">
            <label htmlFor="news-email" className="sr-only">
              Email
            </label>
            <input
              id="news-email"
              type="email"
              value={val}
              onChange={(e) => setVal(e.target.value)}
              placeholder="you@domain.com"
              className="w-full bg-transparent py-3 font-body text-wine-ivory placeholder:text-wine-ivory/35 focus:outline-none"
            />
          </div>
          <motion.button
            type="submit"
            data-cursor-crosshair
            className="cta-liquid mt-8 rounded-full border border-wine-champagne/55 px-10 py-4 font-body text-xs uppercase tracking-[0.35em] text-wine-champagne"
            whileTap={reduced ? {} : { scale: 0.97 }}
          >
            {submitted ? 'Welcome' : 'Subscribe'}
          </motion.button>
        </form>
      </div>
    </section>
  )
}
