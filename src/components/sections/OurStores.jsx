import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { storeDirectionsUrl, storeLocations, storeMapEmbedUrl } from '../../data/stores'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

function PhoneIcon({ className = '' }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6.6 10.8c1.5 3 4.2 5.6 7.2 7.2l2.4-2.4c.4-.4 1-.5 1.4-.3 1 .4 2.1.6 3.3.6.8 0 1.4.6 1.4 1.4V21c0 .8-.6 1.4-1.4 1.4C9.9 22.4 1.6 14.1 1.6 3.5 1.6 2.7 2.2 2 3 2h3.6c.8 0 1.4.6 1.4 1.4 0 1.1.2 2.3.6 3.3.2.4.1 1-.3 1.4L6.6 10.8z"
        fill="currentColor"
        opacity="0.9"
      />
    </svg>
  )
}

function MapPinIcon({ className = '' }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 2C8.7 2 6 4.7 6 8c0 5.2 6 12 6 12s6-6.8 6-12c0-3.3-2.7-6-6-6z"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="none"
      />
      <circle cx="12" cy="8" r="2.2" fill="currentColor" />
    </svg>
  )
}

function StoreCard({ store, index, reduced }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-12%' })
  const mapSrc = storeMapEmbedUrl(store.address)
  const dirUrl = storeDirectionsUrl(store.address)

  return (
    <motion.article
      ref={ref}
      initial={reduced ? false : { opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: reduced ? 0 : 0.2 * index, ease: [0.22, 1, 0.36, 1] }}
      whileHover={
        reduced
          ? {}
          : {
              y: -10,
              borderColor: 'rgba(212, 175, 55, 0.8)',
              boxShadow: '0 20px 60px rgba(212, 175, 55, 0.15)',
            }
      }
      className="wine-grain overflow-hidden rounded-2xl border border-[rgba(212,175,55,0.3)] bg-[#1A0810] transition-[border-color] duration-300"
    >
      <div className="overflow-hidden rounded-t-2xl">
        <iframe
          title={`Map — ${store.label}`}
          src={mapSrc}
          width="100%"
          height="220"
          className="block border-0"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="p-5 md:p-6">
        <h3 className="font-display text-xl text-wine-ivory md:text-2xl">{store.label}</h3>
        <p className="mt-2 font-body text-sm text-wine-rose">{store.address}</p>
        <p className="mt-2 font-body text-[13px] text-wine-rose/60">
          Mon–Sat: 11am – 10pm · Sun: 12pm – 8pm
        </p>
        <a
          href={`tel:${store.phoneTel}`}
          className="mt-3 inline-flex items-center gap-2 font-body text-sm text-wine-champagne/90 hover:text-wine-champagne"
          data-cursor-crosshair
        >
          <PhoneIcon />
          {store.phoneDisplay}
        </a>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <motion.a
            href={dirUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-crosshair
            className="directions-liquid inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-center font-body text-sm font-semibold text-wine-ink"
            whileHover={reduced ? {} : { scale: 1.03 }}
            whileTap={reduced ? {} : { scale: 0.98 }}
          >
            <MapPinIcon className="relative z-[1] text-wine-ink" />
            <span className="relative z-[1]">Get Directions</span>
          </motion.a>
          <a
            href={`tel:${store.phoneTel}`}
            data-cursor-crosshair
            className="call-store-ghost cta-liquid inline-flex flex-1 items-center justify-center rounded-xl border border-wine-champagne/55 px-4 py-3 text-center font-body text-sm font-medium text-wine-champagne transition-colors hover:text-wine-ivory"
          >
            Call Store
          </a>
        </div>
      </div>
    </motion.article>
  )
}

export function OurStores() {
  const reduced = usePrefersReducedMotion()
  const headRef = useRef(null)
  const headInView = useInView(headRef, { once: true, margin: '-15%' })

  const titleWords = 'Visit Our Stores'.split(' ')

  return (
    <section id="stores" className="relative scroll-mt-24 overflow-hidden bg-[#0A0305] py-20 md:py-28">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,10,31,0.55)_0%,transparent_55%)]"
        aria-hidden
      />

      {!reduced && (
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[min(140vw,900px)] w-[min(140vw,900px)] -translate-x-1/2 -translate-y-1/2"
          aria-hidden
        >
          {[0, 1.1, 2.2, 3.3].map((d) => (
            <span key={d} className="stores-sonar__ring" style={{ animationDelay: `${d}s` }} />
          ))}
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-6xl px-5 md:px-10">
        <div ref={headRef} className="mx-auto max-w-3xl text-center">
          <motion.p
            className="font-body text-xs uppercase tracking-[0.4em] text-wine-champagne"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45 }}
          >
            Find Us
          </motion.p>
          <h2 className="mt-5 flex flex-wrap justify-center gap-x-3 gap-y-1 font-display text-5xl font-normal italic text-wine-ivory sm:text-6xl md:text-7xl lg:text-[80px]">
            {titleWords.map((w, i) => (
              <span key={w + i} className="inline-block overflow-hidden">
                <motion.span
                  className="inline-block"
                  initial={reduced ? false : { y: '100%', opacity: 0 }}
                  animate={headInView ? { y: 0, opacity: 1 } : {}}
                  transition={{ duration: 0.55, delay: reduced ? 0 : 0.09 * i + 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h2>
          <motion.p
            className="mx-auto mt-6 max-w-xl font-body text-lg font-light text-wine-rose"
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: reduced ? 0 : 0.35 }}
          >
            Walk in, pour a glass, and let our sommeliers guide you.
          </motion.p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 md:gap-10">
          {storeLocations.map((store, i) => (
            <StoreCard key={store.id} store={store} index={i} reduced={reduced} />
          ))}
        </div>

        <motion.div
          className="mx-auto mt-16 max-w-xl text-center md:mt-20"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-body text-base text-wine-ivory">Can&apos;t find a store near you?</p>
          <a
            href="https://www.google.com/maps/search/Time+For+Wine"
            target="_blank"
            rel="noopener noreferrer"
            className="stores-map-link group mt-3 inline-flex items-center gap-2 font-body text-lg font-semibold text-wine-champagne"
            data-cursor-crosshair
          >
            <MapPinIcon className="stores-pin-pulse text-wine-champagne" />
            View All Locations on Google Maps →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
