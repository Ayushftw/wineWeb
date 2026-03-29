import { motion, useInView } from 'framer-motion'
import { useCallback, useRef } from 'react'
import { featuredWines } from '../../data/wines'
import { WineBottleSvg } from '../ui/WineBottleSvg'
import { SectionHeading } from '../ui/SectionHeading'
import { useShop } from '../../hooks/useShop'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

function FeaturedCard({ wine, index }) {
  const ref = useRef(null)
  const wrapRef = useRef(null)
  const inView = useInView(wrapRef, { once: true, margin: '-8%' })
  const { addToCart, bottleBounceId } = useShop()
  const reduced = usePrefersReducedMotion()

  const onMove = useCallback(
    (e) => {
      if (reduced || !ref.current) return
      const r = ref.current.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width - 0.5
      const py = (e.clientY - r.top) / r.height - 0.5
      const rx = py * -16
      const ry = px * 16
      ref.current.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02,1.02,1.02)`
    },
    [reduced]
  )

  const onLeave = useCallback(() => {
    if (ref.current) ref.current.style.transform = ''
  }, [])

  return (
    <motion.article
      ref={wrapRef}
      className="group relative"
      initial={reduced ? false : { opacity: 0, y: 48 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: reduced ? 0 : 0.15 * index, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduced ? {} : { y: -12 }}
    >
      <div
        className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-shadow duration-500 group-hover:shadow-[0_28px_70px_rgba(0,0,0,0.55)]"
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(242,201,120,0.35)_0%,transparent_70%)] opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />

        <motion.div
          animate={
            bottleBounceId === wine.id && !reduced
              ? { y: [0, -12, 0], rotate: [0, -3, 3, 0] }
              : {}
          }
          transition={{ duration: 0.5 }}
          className="relative mx-auto flex min-h-[200px] w-[55%] max-w-[140px] items-center justify-center md:min-h-[240px]"
        >
          <div
            ref={ref}
            className="flex h-full w-full items-center justify-center transition-transform duration-150 ease-out"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <WineBottleSvg
              className="h-full w-full"
              gradientFrom={wine.gradient[0]}
              gradientTo={wine.gradient[1]}
              idPrefix={wine.id}
            />
          </div>
        </motion.div>

        <div className="mt-5 text-center">
          <h3 className="font-display text-xl text-wine-ivory md:text-2xl">{wine.name}</h3>
          <p className="mt-1 font-body text-sm text-wine-rose/90">{wine.note}</p>
          <p className="mt-2 font-display text-lg text-wine-champagne">€{wine.price}</p>
        </div>

        <div className="pointer-events-none absolute bottom-0 left-0 right-0 translate-y-full opacity-0 transition-all duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
          <button
            type="button"
            data-cursor-crosshair
            onClick={() => addToCart(wine)}
            className="w-full rounded-t-none rounded-b-2xl bg-wine-aged py-3.5 font-body text-xs uppercase tracking-[0.25em] text-wine-ivory"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </motion.article>
  )
}

export function FeaturedCollection() {
  return (
    <section id="collection" className="bg-wine-ink px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Curated" title="Featured Collection" />
        <div className="grid gap-8 md:grid-cols-3 md:gap-10">
          {featuredWines.map((wine, i) => (
            <FeaturedCard key={wine.id} wine={wine} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
