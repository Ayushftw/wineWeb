/** @param {string} hash — e.g. `#about` */
export function scrollToSection(hash) {
  const id = hash.startsWith('#') ? hash.slice(1) : hash
  const el = document.getElementById(id)
  if (!el) return

  const lenis = window.__tfwLenis
  if (lenis) {
    lenis.scrollTo(el, { offset: -88, duration: 1.25 })
    return
  }
  const y = el.getBoundingClientRect().top + window.scrollY - 88
  window.scrollTo({ top: y, behavior: 'smooth' })
}
