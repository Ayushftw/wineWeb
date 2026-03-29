import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { scrollToSection } from '../../utils/scrollToSection'

const links = [
  ['Collection', '#collection', false],
  ['About', '#about', false],
  ['Cellar', '#cellar', false],
  ['Stores', '#stores', true],
  ['Reviews', '#reviews', false],
  ['Pairings', '#pairings', false],
]

function NavLink({ label, href, storesHighlight, onNavigate }) {
  return (
    <a
      href={href}
      className={`nav-link-hover inline-flex items-center font-body text-sm uppercase tracking-[0.2em] text-wine-ivory/80 ${
        storesHighlight ? 'font-medium text-wine-champagne/95' : ''
      }`}
      data-cursor-crosshair
      onClick={(e) => {
        e.preventDefault()
        onNavigate(href)
      }}
    >
      {label}
      {storesHighlight && <span className="nav-live-dot ml-2 shrink-0" aria-hidden />}
    </a>
  )
}

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navigate = (hash) => {
    scrollToSection(hash)
    setMenuOpen(false)
  }

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.35 }}
        className="fixed left-0 right-0 top-0 z-[80] flex items-center justify-between gap-4 bg-wine-ink/40 px-5 py-5 backdrop-blur-md md:px-10 md:py-6 md:pr-8"
      >
        <a
          href="#"
          className="font-display text-lg tracking-[0.35em] text-wine-ivory md:text-xl"
          data-cursor-crosshair
          onClick={(e) => {
            e.preventDefault()
            navigate('#hero')
          }}
        >
          TFW
        </a>

        <nav className="hidden items-center gap-6 md:flex lg:gap-8 xl:gap-10" aria-label="Primary">
          {links.map(([label, href, highlight]) => (
            <NavLink key={href} label={label} href={href} storesHighlight={highlight} onNavigate={navigate} />
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#newsletter"
            data-cursor-crosshair
            className="cta-liquid hidden rounded-full border border-wine-champagne/50 px-5 py-2.5 font-body text-xs uppercase tracking-[0.25em] text-wine-champagne sm:inline-flex"
            onClick={(e) => {
              e.preventDefault()
              navigate('#newsletter')
            }}
          >
            Join
          </a>

          <button
            type="button"
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-wine-champagne/35 md:hidden"
            aria-expanded={menuOpen}
            aria-controls="tfw-mobile-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span
              className={`block h-px w-5 bg-wine-champagne transition-transform ${menuOpen ? 'translate-y-1 rotate-45' : ''}`}
            />
            <span className={`block h-px w-5 bg-wine-champagne transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
            <span
              className={`block h-px w-5 bg-wine-champagne transition-transform ${menuOpen ? '-translate-y-1 -rotate-45' : ''}`}
            />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="tfw-mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[75] bg-wine-ink/95 backdrop-blur-lg md:hidden"
          >
            <motion.nav
              initial={{ y: -12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              className="flex h-full flex-col items-center justify-center gap-8 px-6 pt-20"
              aria-label="Mobile primary"
            >
              {links.map(([label, href, highlight], i) => (
                <motion.a
                  key={href}
                  href={href}
                  className={`flex items-center font-body text-lg uppercase tracking-[0.35em] ${
                    highlight ? 'text-wine-champagne' : 'text-wine-ivory/90'
                  }`}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                  onClick={(e) => {
                    e.preventDefault()
                    navigate(href)
                  }}
                >
                  {label}
                  {highlight && (
                    <span className="ml-2 inline-flex" aria-hidden>
                      <span className="nav-live-dot" />
                    </span>
                  )}
                </motion.a>
              ))}
              <motion.a
                href="#newsletter"
                className="cta-liquid mt-4 rounded-full border border-wine-champagne/50 px-8 py-3 font-body text-xs uppercase tracking-[0.25em] text-wine-champagne"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 * links.length }}
                onClick={(e) => {
                  e.preventDefault()
                  navigate('#newsletter')
                }}
              >
                Join
              </motion.a>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
