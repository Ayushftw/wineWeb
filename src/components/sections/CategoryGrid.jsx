import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { CATEGORIES, catalogWines } from '../../data/wines'
import { WineBottleSvg } from '../ui/WineBottleSvg'
import { Magnetic } from '../ui/Magnetic'
import { useShop } from '../../hooks/useShop'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export function CategoryGrid() {
  const [cat, setCat] = useState('All')
  const { addToCart, bottleBounceId } = useShop()
  const reduced = usePrefersReducedMotion()

  const filtered = useMemo(() => {
    if (cat === 'All') return catalogWines
    return catalogWines.filter((w) => w.category === cat)
  }, [cat])

  return (
    <section className="bg-gradient-to-b from-wine-ink to-wine-burgundy/30 px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="mb-8 font-body text-xs uppercase tracking-[0.35em] text-wine-champagne/60">
          Browse by mood
        </p>
        <div className="mb-12 flex flex-wrap gap-2 md:gap-3">
          {CATEGORIES.map((c) => {
            const active = cat === c
            return (
              <Magnetic key={c} strength={0.85}>
                <button
                  type="button"
                  data-cursor-crosshair
                  onClick={() => setCat(c)}
                  className={`rounded-full border px-4 py-2.5 font-body text-xs uppercase tracking-[0.18em] transition-colors md:px-5 md:py-3 md:text-sm ${
                    active
                      ? 'border-wine-champagne/40 bg-wine-burgundy text-wine-champagne'
                      : 'border-white/15 bg-wine-ink/50 text-wine-ivory/70 hover:border-wine-champagne/25'
                  }`}
                >
                  {c}
                </button>
              </Magnetic>
            )
          })}
        </div>

        <AnimatePresence mode="popLayout">
          <motion.div
            key={cat}
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-8"
          >
            {filtered.map((wine, i) => (
              <motion.div
                key={wine.id}
                layout
                initial={reduced ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: reduced ? 0 : 0.05 * i,
                  duration: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="wine-shimmer group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-md md:p-6"
              >
                <motion.div
                  animate={
                    bottleBounceId === wine.id && !reduced
                      ? { y: [0, -10, 0], rotate: [0, -4, 4, 0] }
                      : {}
                  }
                  transition={{ duration: 0.45 }}
                  className="flex justify-center"
                >
                  <div className="w-[45%] max-w-[100px] md:w-[40%] md:max-w-[120px]">
                    <WineBottleSvg
                      className="w-full"
                      gradientFrom={wine.gradient[0]}
                      gradientTo={wine.gradient[1]}
                      idPrefix={`cat-${wine.id}`}
                    />
                  </div>
                </motion.div>
                <h4 className="mt-3 text-center font-display text-lg text-wine-ivory">{wine.name}</h4>
                <p className="text-center font-body text-xs text-wine-rose/85">{wine.note}</p>
                <button
                  type="button"
                  data-cursor-crosshair
                  onClick={() => addToCart(wine)}
                  className="mt-4 w-full rounded-lg border border-wine-champagne/25 py-2 font-body text-[10px] uppercase tracking-[0.2em] text-wine-champagne opacity-80 transition-opacity hover:opacity-100"
                >
                  Add — €{wine.price}
                </button>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
