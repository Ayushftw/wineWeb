import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

/** Floating wine-glass silhouettes drifting upward */
export function HeroCanvas() {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) return
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let raf = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const glasses = Array.from({ length: 24 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      vy: 0.08 + Math.random() * 0.12,
      s: 0.4 + Math.random() * 0.5,
      wobble: Math.random() * Math.PI * 2 + i * 0.01,
      phase: Math.random() * Math.PI * 2 + i * 0.15,
    }))

    const drawGlass = (cx, cy, scale, rot) => {
      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(rot)
      ctx.scale(scale, scale)
      ctx.globalAlpha = 0.12
      ctx.strokeStyle = 'rgba(242, 219, 161, 0.7)'
      ctx.lineWidth = 1.2
      ctx.beginPath()
      ctx.moveTo(0, 14)
      ctx.lineTo(0, 22)
      ctx.moveTo(-8, 22)
      ctx.lineTo(8, 22)
      ctx.moveTo(-10, -6)
      ctx.quadraticCurveTo(-10, 12, 0, 14)
      ctx.quadraticCurveTo(10, 12, 10, -6)
      ctx.lineTo(6, -10)
      ctx.lineTo(-6, -10)
      ctx.closePath()
      ctx.stroke()
      ctx.restore()
    }

    const tick = (t) => {
      const { clientWidth: w, clientHeight: h } = canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const time = t * 0.001
      for (const g of glasses) {
        g.y -= g.vy * 0.0022
        if (g.y < -0.1) g.y = 1.05
        g.wobble += 0.02
        const px = (g.x + Math.sin(g.wobble) * 0.02) * w
        const py = g.y * h
        drawGlass(px, py, 18 * g.s, Math.sin(time + g.phase) * 0.08)
      }
      raf = requestAnimationFrame(tick)
    }

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = canvas
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [reduced])

  if (reduced) return null

  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden />
}
