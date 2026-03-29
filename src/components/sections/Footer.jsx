import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const social = [
  { label: 'Instagram', href: 'https://instagram.com', abbr: 'Ig' },
  { label: 'Pinterest', href: 'https://pinterest.com', abbr: 'Pt' },
  { label: 'Facebook', href: 'https://facebook.com', abbr: 'Fb' },
]

export function Footer() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-8%' })
  const reduced = usePrefersReducedMotion()

  return (
    <footer ref={ref} className="relative overflow-hidden bg-wine-burgundy pt-16 md:pt-24">
      <div className="footer-mist-layer pointer-events-none absolute inset-x-0 top-0 h-24 bg-[radial-gradient(ellipse_at_center,rgba(250,246,240,0.12)_0%,transparent_70%)] blur-2xl" />
      <div className="footer-mist-layer pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-wine-champagne/10 to-transparent opacity-50" style={{ animationDelay: '2s' }} />

      <div className="relative z-10 mx-auto max-w-6xl px-5 pb-16 md:px-10">
        <div className="flex flex-col gap-12 md:flex-row md:justify-between">
          <div>
            <p className="font-body text-xs uppercase tracking-[0.35em] text-wine-champagne/60">Visit</p>
            <p className="mt-3 max-w-xs font-body text-wine-ivory/85">
              18 Rue du Terroir
              <br />
              Paris · By appointment
            </p>
          </div>
          <div className="flex flex-wrap gap-8 md:gap-14">
            <div>
              <p className="font-body text-xs uppercase tracking-[0.35em] text-wine-champagne/60">Shop</p>
              <ul className="mt-4 space-y-2 font-body text-sm">
                <li>
                  <a
                    href="#collection"
                    className="group relative text-wine-ivory/90"
                    data-cursor-crosshair
                  >
                    <span className="relative">
                      Collection
                      <span className="absolute bottom-0 left-0 h-px w-0 bg-wine-champagne transition-[width] duration-300 group-hover:w-full" />
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#pairings" className="group relative text-wine-ivory/90" data-cursor-crosshair>
                    <span className="relative">
                      Pairings
                      <span className="absolute bottom-0 left-0 h-px w-0 bg-wine-champagne transition-[width] duration-300 group-hover:w-full" />
                    </span>
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-body text-xs uppercase tracking-[0.35em] text-wine-champagne/60">Social</p>
              <div className="mt-4 flex gap-4">
                {social.map((s, idx) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    data-cursor-crosshair
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-wine-champagne/30 text-wine-champagne"
                    initial={reduced ? false : { opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{
                      delay: reduced ? 0 : 0.12 * idx,
                      type: 'spring',
                      stiffness: 320,
                      damping: 18,
                    }}
                    whileHover={reduced ? {} : { scale: 1.08, borderColor: 'rgba(242,219,161,0.55)' }}
                  >
                    <span className="font-display text-xs tracking-widest text-wine-champagne">{s.abbr}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none relative mt-20 select-none overflow-hidden border-t border-white/10 pt-12 text-center">
          <p
            className="font-display font-semibold uppercase leading-none text-wine-ivory/[0.07]"
            style={{ fontSize: 'clamp(2.5rem, 12vw, 120px)' }}
          >
            TIME FOR WINE
          </p>
        </div>

        <p className="mt-6 text-center font-body text-[11px] text-wine-champagne/35">
          © {new Date().getFullYear()} TIME FOR WINE. Sip responsibly.
        </p>
      </div>
    </footer>
  )
}
