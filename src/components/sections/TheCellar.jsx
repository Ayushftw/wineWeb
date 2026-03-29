import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { useRef } from 'react'
import { SectionHeading } from '../ui/SectionHeading'
import { CountUp } from '../ui/CountUp'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const VINE_D =
  'M -20 420 Q 80 360 120 280 T 200 140 Q 220 80 280 40 T 420 20 Q 520 10 600 60 T 750 120 Q 800 160 820 220 T 840 320 Q 850 400 780 460 T 620 520 Q 500 540 400 480 T 260 400 Q 200 380 180 320 T 160 220 Q 155 140 220 100'

export function TheCellar() {
  const reduced = usePrefersReducedMotion()
  const sectionRef = useRef(null)
  const quoteRef = useRef(null)
  const qInView = useInView(quoteRef, { once: true, margin: '-15%' })
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end center'],
  })
  const yLeft = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 80])
  const yRight = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -55])
  const pathDraw = useTransform(scrollYProgress, [0.15, 0.85], [0, 1])

  return (
    <section ref={sectionRef} id="cellar" className="relative overflow-hidden bg-wine-ink py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <SectionHeading eyebrow="Our story" title="The Cellar" />

        <div className="relative grid min-h-[480px] grid-cols-1 gap-0 overflow-hidden rounded-2xl border border-white/10 md:grid-cols-2 md:min-h-[520px]">
          <motion.div
            className="relative min-h-[220px] bg-[#141011] md:min-h-full"
            style={{ y: yLeft }}
          >
            <div
              className="absolute inset-0 opacity-90"
              style={{
                backgroundImage: `repeating-linear-gradient(
                  90deg,
                  transparent,
                  transparent 2px,
                  rgba(255,255,255,0.03) 2px,
                  rgba(255,255,255,0.03) 4px
                ),
                repeating-linear-gradient(
                  0deg,
                  #0d0608 0px,
                  #151016 3px,
                  #0d0608 6px
                )`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-wine-burgundy/30 to-transparent" />
            <p className="relative z-10 p-8 font-body text-sm leading-relaxed text-wine-ivory/80 md:max-w-sm md:p-12">
              Stone, silence, and slow-aged bottles — our cellar is a quiet conversation between time,
              terroir, and the hands that tended each vine.
            </p>
          </motion.div>

          <motion.div
            className="relative min-h-[260px] bg-[#2a1418]"
            style={{ y: yRight }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(242,219,161,0.35)_0%,transparent_50%),radial-gradient(circle_at_80%_80%,rgba(123,29,58,0.45)_0%,transparent_45%)]" />
            <div className="absolute inset-0 bg-gradient-to-t from-wine-ink via-transparent to-transparent opacity-80" />
            <div className="relative z-10 flex h-full flex-col justify-end p-8 md:p-12">
              <p className="font-body text-sm text-wine-ivory/85">
                Candle-warm tastings, handwritten tasting notes, and pairings chosen as carefully as
                the pours themselves.
              </p>
            </div>
          </motion.div>

          <svg
            className="pointer-events-none absolute left-0 top-8 h-[calc(100%-4rem)] w-14 text-wine-champagne/30 sm:w-20 md:w-36 md:text-wine-champagne/35"
            viewBox="0 0 880 560"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden
          >
            <motion.path
              d={VINE_D}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={{ pathLength: reduced ? 1 : pathDraw }}
            />
          </svg>
        </div>

        <motion.blockquote
          ref={quoteRef}
          className="mx-auto mt-16 max-w-3xl text-center font-display text-2xl italic leading-snug text-wine-champagne md:mt-24 md:text-4xl"
          initial={reduced ? false : { opacity: 0, scale: 0.96, y: 30 }}
          animate={qInView ? { opacity: 1, scale: 1, y: 0 } : {}}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          “Wine is the rope that ties feast, friendship, and memory into one golden hour.”
        </motion.blockquote>

        <div className="mt-12 flex flex-wrap justify-center gap-8 border-t border-white/10 pt-12 font-display text-lg text-wine-ivory/90 md:gap-16 md:text-xl">
          <p>
            <CountUp end={200} suffix="+" /> Wineries
          </p>
          <span className="hidden text-wine-champagne/40 md:inline">·</span>
          <p>
            <CountUp end={12} /> Countries
          </p>
          <span className="hidden text-wine-champagne/40 md:inline">·</span>
          <p>
            <CountUp end={5000} suffix="+" /> Bottles
          </p>
        </div>
      </div>
    </section>
  )
}
