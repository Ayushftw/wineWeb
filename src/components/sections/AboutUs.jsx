import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { WineBottleSvg } from '../ui/WineBottleSvg'
import { useCountUp } from '../../hooks/useCountUp'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const HEADLINE = 'We Believe Every Bottle Tells a Story'
const VINE_PATH =
  'M8 280 Q 44 200 72 140 T 120 56 Q 138 28 168 12 T 220 8 Q 268 12 302 48 T 340 118 Q 352 168 322 210 T 260 252 Q 220 272 184 248 T 120 200 Q 88 176 64 200 T 28 268'

function GrapeClusterIcon({ className = '' }) {
  return (
    <svg className={className} width="28" height="32" viewBox="0 0 28 32" aria-hidden>
      <circle cx="14" cy="10" r="5" fill="currentColor" opacity="0.85" />
      <circle cx="8" cy="18" r="4.5" fill="currentColor" opacity="0.7" />
      <circle cx="20" cy="18" r="4.5" fill="currentColor" opacity="0.7" />
      <circle cx="14" cy="24" r="4" fill="currentColor" opacity="0.55" />
      <path d="M14 4v6M12 4h4" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
    </svg>
  )
}

function RibbonIcon({ className = '' }) {
  return (
    <svg className={className} width="30" height="34" viewBox="0 0 30 34" aria-hidden>
      <path
        d="M15 2 L26 8 L24 18 L15 14 L6 18 L4 8 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        opacity="0.75"
      />
      <path d="M15 14 v16 M11 30 h8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
    </svg>
  )
}

function AboutStatsBar({ enabled }) {
  const w = useCountUp(200, { duration: 1.8, enabled })
  const c = useCountUp(12, { duration: 1.8, enabled })
  const b = useCountUp(5000, { duration: 2.2, enabled })
  const y = useCountUp(2018, { duration: 2, enabled })

  return (
    <div className="grid grid-cols-2 border-y border-wine-champagne/25 md:grid-cols-4">
      {[
        { line: `${w}+`, label: 'Wineries' },
        { line: String(c), label: 'Countries' },
        { line: `${b.toLocaleString('en-IN')}+`, label: 'Bottles' },
      ].map((item, i) => (
        <div
          key={item.label}
          className={`flex flex-col items-center justify-center px-4 py-10 text-center ${
            i > 0 ? 'border-t border-wine-champagne/25 md:border-l md:border-t-0' : ''
          }`}
        >
          <p className="font-display text-4xl italic leading-none text-wine-ivory md:text-[56px]">{item.line}</p>
          <p className="mt-2 font-body text-xs uppercase tracking-[0.25em] text-wine-champagne md:text-sm">
            {item.label}
          </p>
        </div>
      ))}
      <div className="flex flex-col items-center justify-center border-t border-wine-champagne/25 px-4 py-10 text-center md:border-l md:border-t-0">
        <p className="font-display text-4xl italic leading-none text-wine-ivory md:text-[56px]">
          <span className="font-display not-italic opacity-90">Est.&nbsp;</span>
          <span>{y}</span>
        </p>
        <p className="mt-2 font-body text-xs uppercase tracking-[0.25em] text-wine-champagne/75 md:text-sm">
          Est. 2018
        </p>
      </div>
    </div>
  )
}

function TeamCard({ member, index, reduced }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <motion.article
      ref={ref}
      initial={reduced ? false : { opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: reduced ? 0 : 0.15 * index, ease: [0.22, 1, 0.36, 1] }}
      whileHover={
        reduced
          ? {}
          : {
              y: -8,
              boxShadow: '0 0 20px rgba(212, 175, 55, 0.33)',
              borderColor: 'rgba(212, 175, 55, 0.5)',
            }
      }
      className="rounded-2xl border border-[rgba(212,175,55,0.35)] bg-[rgba(26,8,16,0.6)] p-6 backdrop-blur-md transition-[border-color] duration-300"
    >
      <div
        className="mx-auto h-[88px] w-[88px] rounded-full bg-gradient-to-br from-wine-aged via-wine-burgundy to-wine-ink shadow-inner"
        aria-hidden
      />
      <h4 className="mt-5 text-center font-display text-xl text-wine-ivory md:text-2xl">{member.name}</h4>
      <p className="mt-1 text-center font-body text-xs uppercase tracking-[0.22em] text-wine-champagne md:text-sm">
        {member.title}
      </p>
      <p className="mt-3 text-center font-body text-sm leading-relaxed text-wine-rose">{member.bio}</p>
    </motion.article>
  )
}

const team = [
  {
    name: 'Sophie Laurent',
    title: 'Head Sommelier',
    bio: 'WSET Diploma, Paris. Shapes our cellar with a thousand quiet obsessions and an ear for terroir.',
  },
  {
    name: 'Marco Rossi',
    title: 'Cellar Master',
    bio: 'Twenty years between Piedmont barrels and Paris service — keeper of temperature, time, and trust.',
  },
  {
    name: 'Aisha Sharma',
    title: 'Curation Lead',
    bio: 'Builds bridges from vineyard to doorstep; every list she signs feels like an invitation, not a catalog.',
  },
]

export function AboutUs() {
  const reduced = usePrefersReducedMotion()
  const openRef = useRef(null)
  const openInView = useInView(openRef, { once: true, margin: '-12%' })
  const splitRef = useRef(null)
  const vineRef = useRef(null)
  const vineInView = useInView(vineRef, { once: true, margin: '-15%' })
  const blocksRef = useRef(null)
  const blocksInView = useInView(blocksRef, { once: true, margin: '-10%' })
  const statsRef = useRef(null)
  const statsInView = useInView(statsRef, { once: true, margin: '-12%' })

  const words = HEADLINE.split(' ')

  const blocks = [
    {
      title: 'Who We Are',
      body: (
        <>
          Time For Wine was born from a single obsession — finding the world&apos;s most extraordinary wines and
          bringing them to your door. We source directly from over 200 family-owned vineyards across 12 countries,
          cutting out middlemen and delivering cellar-fresh quality every time.
        </>
      ),
      icon: null,
    },
    {
      title: 'Our Philosophy',
      body: (
        <>
          We curate only natural, sustainable, and small-batch wines — bottles made by hands we know, in places we have
          walked.{' '}
          <GrapeClusterIcon className="inline-block align-middle text-wine-champagne/80" />{' '}
          <span className="text-wine-ivory/85">
            Every release is tasted blind, debated warmly, and chosen as if it were for our own table.
          </span>
        </>
      ),
      icon: null,
    },
    {
      title: 'The Team',
      body: (
        <>
          Behind each label is a circle of sommeliers, importers, and hosts who live for the pour and the pause after
          it.{' '}
          <RibbonIcon className="inline-block align-middle text-wine-champagne/70" /> We train together, travel
          together, and never stop learning — so your next glass arrives with a story worth whispering.
        </>
      ),
      icon: null,
    },
  ]

  return (
    <section id="about" className="relative scroll-mt-24 bg-wine-ink wine-grain">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-wine-champagne/55 to-transparent" aria-hidden />

      <div ref={openRef} className="mx-auto max-w-5xl px-5 pb-16 pt-16 text-center md:px-10 md:pb-20 md:pt-20">
        <motion.p
          className="font-body text-xs uppercase tracking-[0.3em] text-wine-champagne"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={openInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
        >
          Our Story
        </motion.p>
        <h2 className="mx-auto mt-5 flex max-w-[900px] flex-wrap justify-center gap-x-[0.35em] gap-y-1 font-display text-4xl font-normal italic leading-[1.15] text-wine-ivory sm:text-5xl md:text-6xl lg:text-[72px]">
          {words.map((w, i) => (
            <span key={`${w}-${i}`} className="inline-block overflow-hidden">
              <motion.span
                className="inline-block pb-1"
                initial={reduced ? false : { y: '100%' }}
                animate={openInView ? { y: 0 } : {}}
                transition={{ duration: 0.55, delay: reduced ? 0 : 0.08 * i, ease: [0.22, 1, 0.36, 1] }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h2>
        <motion.p
          className="mx-auto mt-8 max-w-[640px] font-body text-base font-light leading-relaxed text-wine-rose md:text-lg"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={openInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: reduced ? 0 : words.length * 0.08 + 0.12 }}
        >
          Candlelit tastings, honest sourcing, and the belief that a perfect pour turns an ordinary evening into
          something you keep.
        </motion.p>
      </div>

      <div ref={splitRef} className="mx-auto max-w-6xl px-5 pb-16 md:px-10 md:pb-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative lg:sticky lg:top-28 lg:self-start">
            <div
              className="pointer-events-none absolute inset-0 flex select-none items-start justify-center overflow-hidden pt-4 font-display font-semibold not-italic leading-none text-wine-burgundy opacity-[0.18] md:pt-8"
              style={{ fontSize: 'clamp(4rem, 22vw, 11.25rem)' }}
              aria-hidden
            >
              <div className="text-center">
                <span className="block text-[0.35em] font-medium tracking-[0.2em]">EST.</span>
                <span className="block">2018</span>
              </div>
            </div>

            <div ref={vineRef} className="relative z-10 flex justify-center lg:justify-end lg:pr-4">
              <svg
                className="absolute -left-2 top-1/2 hidden w-24 -translate-y-1/2 text-wine-champagne/40 lg:block xl:w-28"
                viewBox="0 0 360 280"
                aria-hidden
              >
                <motion.path
                  d={VINE_PATH}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: vineInView || reduced ? 1 : 0 }}
                  transition={{ duration: reduced ? 0 : 1.8, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>

              <div
                className={`relative w-[min(65%,220px)] ${reduced ? '' : 'about-bottle-pulse'}`}
              >
                <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.35)_0%,transparent_62%)] blur-2xl" />
                <WineBottleSvg
                  className="relative mx-auto h-auto w-full drop-shadow-[0_12px_40px_rgba(0,0,0,0.5)]"
                  gradientFrom="#1a060c"
                  gradientTo="#7b1d3a"
                  idPrefix="about-bottle"
                />
              </div>
            </div>
          </div>

          <div ref={blocksRef}>
            {blocks.map((block, i) => (
              <motion.div
                key={block.title}
                initial={reduced ? false : { opacity: 0, y: 30 }}
                animate={blocksInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: reduced ? 0 : 0.2 * i, ease: [0.22, 1, 0.36, 1] }}
                className="border-t border-wine-champagne/25 py-10 first:border-t-0 first:pt-0"
              >
                <h3 className="font-display text-[28px] text-wine-ivory md:text-[32px]">{block.title}</h3>
                <p className="mt-4 font-body text-[16px] leading-relaxed text-wine-rose">
                  {block.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div ref={statsRef} className="border-t border-wine-champagne/20 bg-wine-burgundy">
        <AboutStatsBar enabled={statsInView} />
      </div>

      <div className="mx-auto max-w-6xl px-5 py-16 md:px-10 md:py-24">
        <div className="grid gap-8 md:grid-cols-3 md:gap-10">
          {team.map((m, i) => (
            <TeamCard key={m.name} member={m} index={i} reduced={reduced} />
          ))}
        </div>
      </div>
    </section>
  )
}
