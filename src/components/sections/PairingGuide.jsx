import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { SectionHeading } from '../ui/SectionHeading'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const pairings = [
  { title: 'Wine + Cheese', copy: 'Soft triple-cream with sparkling, aged hard cheeses with bold reds.' },
  { title: 'Wine + Steak', copy: 'Cabernets love char; peppercorn crust sings with Rhône Syrah.' },
  { title: 'Wine + Chocolate', copy: 'Dark cacao meets late-harvest and ruby ports — slow, velvet sips.' },
]

export function PairingGuide() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const reduced = usePrefersReducedMotion()

  return (
    <section ref={ref} id="pairings" className="bg-wine-ink px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Harmony" title="Pairing Guide" />

        <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 pt-2 [-ms-overflow-style:none] [scrollbar-width:none] md:gap-8 [&::-webkit-scrollbar]:hidden">
          {pairings.map((p, idx) => (
            <motion.article
              key={p.title}
              className="wine-shimmer group relative min-w-[85vw] max-w-md snap-center rounded-2xl border border-white/10 bg-gradient-to-br from-wine-burgundy/35 to-wine-ink/90 p-8 shadow-xl md:min-w-[380px]"
              initial={reduced ? false : { opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: reduced ? 0 : 0.1 * idx, duration: 0.55 }}
              whileHover={
                reduced
                  ? {}
                  : {
                      y: -10,
                      boxShadow: '0 28px 60px rgba(59,10,31,0.45)',
                    }
              }
            >
              <div className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_30%_20%,rgba(242,219,161,0.15)_0%,transparent_55%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <h3 className="font-display text-2xl text-wine-champagne md:text-3xl">{p.title}</h3>
              <p className="mt-4 font-body text-sm leading-relaxed text-wine-ivory/85 md:text-base">
                {p.copy}
              </p>
              <a
                href="#collection"
                data-cursor-crosshair
                className="nav-link-hover mt-6 inline-block font-body text-xs uppercase tracking-[0.25em] text-wine-champagne/90"
              >
                Explore bottles
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
