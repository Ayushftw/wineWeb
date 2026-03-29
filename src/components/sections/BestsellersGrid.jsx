import { motion } from 'framer-motion'
import { useCallback, useRef } from 'react'
import { bestsellers } from '../../data/wines'
import { WineBottleSvg } from '../ui/WineBottleSvg'
import { SectionHeading } from '../ui/SectionHeading'
import { CountUp } from '../ui/CountUp'
import { SlotPrice } from '../ui/SlotPrice'
import { useShop } from '../../hooks/useShop'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

function MasonCard({ wine }) {
  const tiltRef = useRef(null)
  const headRef = useRef(null)
  const { addToCart, bottleBounceId } = useShop()
  const reduced = usePrefersReducedMotion()

  const onMove = useCallback(
    (e) => {
      if (reduced || !tiltRef.current) return
      const r = tiltRef.current.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width - 0.5
      const py = (e.clientY - r.top) / r.height - 0.5
      const max = 10
      const rx = -py * 2 * max
      const ry = px * 2 * max
      tiltRef.current.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`
    },
    [reduced]
  )
  const onLeave = useCallback(() => {
    if (tiltRef.current) tiltRef.current.style.transform = ''
  }, [])

  return (
    <motion.article
      ref={headRef}
      layout
      className={`wine-grain relative mb-6 break-inside-avoid overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-wine-burgundy/40 to-wine-ink/90 p-5 shadow-xl backdrop-blur-sm ${
        wine.tall ? 'md:pb-10' : ''
      }`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {wine.featured && (
        <div className="absolute right-3 top-3 z-10 rotate-6 border-2 border-wine-champagne/70 bg-wine-burgundy/90 px-2 py-1 font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-wine-champagne shadow-lg">
          Best Seller
        </div>
      )}

      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-wine-champagne/40 bg-wine-burgundy/80 font-display text-lg text-wine-champagne">
        <CountUp end={wine.rank} />
      </div>

      <motion.div
        className="relative mx-auto mt-4 w-[48%] max-w-[110px]"
        animate={
          bottleBounceId === wine.id && !reduced
            ? { y: [0, -8, 0], rotate: [0, -2, 2, 0] }
            : {}
        }
        transition={{ duration: 0.45 }}
      >
        <div
          ref={tiltRef}
          className="transition-transform duration-100 ease-out"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <WineBottleSvg
            className="w-full"
            gradientFrom={wine.gradient[0]}
            gradientTo={wine.gradient[1]}
            idPrefix={`bs-${wine.id}`}
          />
        </div>
      </motion.div>

      <h3 className="mt-4 font-display text-xl text-wine-ivory">{wine.name}</h3>
      <p className="font-body text-sm text-wine-rose/90">{wine.note}</p>
      <div className="mt-3 flex items-end justify-between gap-2">
        <SlotPrice value={wine.price} className="font-display text-xl text-wine-champagne" />
        <button
          type="button"
          data-cursor-crosshair
          onClick={() => addToCart(wine)}
          className="rounded-full border border-wine-champagne/30 px-3 py-1.5 font-body text-[10px] uppercase tracking-[0.15em] text-wine-champagne"
        >
          Add
        </button>
      </div>
    </motion.article>
  )
}

export function BestsellersGrid() {
  return (
    <section className="bg-wine-ink px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="The list" title="House Bestsellers" />
        <div className="columns-1 gap-8 md:columns-2 md:gap-10 lg:columns-3">
          {bestsellers.map((wine) => (
            <MasonCard key={wine.id} wine={wine} />
          ))}
        </div>
      </div>
    </section>
  )
}
