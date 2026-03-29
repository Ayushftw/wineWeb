import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Magnetic } from '../ui/Magnetic'
import { WineBottleSvg } from '../ui/WineBottleSvg'
import { HeroCanvas } from './HeroCanvas'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const TITLE = 'TIME FOR WINE'

export function Hero() {
  const reduced = usePrefersReducedMotion()
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const yBg = useTransform(scrollYProgress, [0, 1], [0, 140])
  const yBottle = useTransform(scrollYProgress, [0, 1], [0, 80])
  const yText = useTransform(scrollYProgress, [0, 1], [0, 40])
  const letters = TITLE.split('')

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-wine-ink px-4 pb-28 pt-24 md:pb-32 md:pt-28"
    >
      <motion.div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(123,29,58,0.5)_0%,transparent_58%)]"
        style={{ y: reduced ? 0 : yBg }}
      />
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[min(85vw,480px)] w-[min(85vw,480px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(242,219,161,0.24)_0%,transparent_62%)] blur-2xl"
        animate={
          reduced
            ? {}
            : {
                scale: [1, 1.08, 1],
                opacity: [0.45, 0.82, 0.45],
              }
        }
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        style={{ y: reduced ? 0 : yBg }}
      />

      <HeroCanvas />

      <motion.div
        className="relative z-10 flex w-full max-w-5xl flex-col items-center text-center"
        style={{ y: reduced ? 0 : yText }}
      >
        <div className="mb-2 flex flex-wrap justify-center gap-0.5 sm:gap-1 md:mb-4">
          {letters.map((ch, i) => (
            <motion.span
              key={`${ch}-${i}`}
              className="font-display text-[10vw] font-semibold leading-none tracking-[0.02em] text-wine-ivory sm:text-6xl md:text-7xl lg:text-8xl"
              initial={reduced ? false : { opacity: 0, y: 56 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: reduced ? 0 : 1.25 + i * 0.06,
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {ch === ' ' ? '\u00a0' : ch}
            </motion.span>
          ))}
        </div>

        <motion.div
          className="relative z-[5] -my-2 w-[min(48vw,200px)] shrink-0 md:-my-4 md:w-[min(36vw,260px)]"
          style={{ y: reduced ? 0 : yBottle }}
          initial={reduced ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: reduced ? 0 : 1.15, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="drop-shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
            <WineBottleSvg
              className="mx-auto h-auto w-full"
              gradientFrom="#1a060c"
              gradientTo="#7b1d3a"
              idPrefix="hero"
            />
          </div>
        </motion.div>

        <motion.p
          className="mt-4 max-w-lg px-2 font-display text-lg italic text-wine-champagne/88 md:mt-6 md:text-2xl"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: reduced ? 0 : 1.25 + letters.length * 0.06 + 0.2,
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          Every Moment Deserves a Perfect Pour
        </motion.p>

        <motion.div
          className="mt-10"
          initial={reduced ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: reduced ? 0 : 2.05, duration: 0.5 }}
        >
          <Magnetic strength={1.1}>
            <motion.a
              href="#collection"
              data-cursor-crosshair
              className="cta-liquid relative inline-block rounded-full border border-wine-champagne/60 bg-wine-burgundy/35 px-10 py-4 font-body text-sm uppercase tracking-[0.35em] text-wine-champagne backdrop-blur-sm"
              whileHover={reduced ? {} : { scale: 1.03 }}
              whileTap={reduced ? {} : { scale: 0.98 }}
            >
              Shop Now
            </motion.a>
          </Magnetic>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 flex flex-col items-center gap-2 md:bottom-10"
        aria-hidden
      >
        <motion.svg
          width="28"
          height="40"
          viewBox="0 0 28 40"
          className="text-wine-champagne/55"
          animate={reduced ? {} : { y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M14 4C10 10 6 16 6 22a8 8 0 1016 0c0-6-4-12-8-18z"
            fill="currentColor"
            opacity="0.85"
          />
          <path
            d="M14 34v4M10 38h8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </motion.svg>
        <span className="font-body text-[10px] uppercase tracking-[0.35em] text-wine-champagne/35">
          Scroll
        </span>
      </motion.div>
    </section>
  )
}
