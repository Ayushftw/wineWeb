import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export function CustomCursor() {
  const reduced = usePrefersReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 500, damping: 35 })
  const sy = useSpring(y, { stiffness: 500, damping: 35 })
  const [mode, setMode] = useState('default')
  const [trail, setTrail] = useState([])

  useEffect(() => {
    if (reduced) return

    document.body.classList.add('tfwno-cursor')
    const onMove = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setTrail((t) => {
        const next = [{ x: e.clientX, y: e.clientY, id: e.timeStamp }, ...t].slice(0, 8)
        return next
      })

      const el = document.elementFromPoint(e.clientX, e.clientY)
      const newsletter = el?.closest?.('[data-cursor-wine-drop]')
      const hoverBtn = el?.closest?.('button,a,[data-cursor-crosshair]')
      if (newsletter) setMode('wine-drop')
      else if (hoverBtn) setMode('crosshair')
      else setMode('default')
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.body.classList.remove('tfwno-cursor')
    }
  }, [reduced, x, y])

  if (reduced) return null

  const orbSize = mode === 'crosshair' ? 48 : mode === 'wine-drop' ? 22 : 14

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[200] mix-blend-screen"
        style={{ x: sx, y: sy }}
      >
        {mode === 'crosshair' ? (
          <div
            className="-translate-x-1/2 -translate-y-1/2"
            style={{ width: orbSize, height: orbSize }}
          >
            <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-wine-champagne/80" />
            <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-wine-champagne/80" />
            <div className="absolute inset-2 rounded-full border border-wine-champagne/50 bg-wine-burgundy/30" />
          </div>
        ) : mode === 'wine-drop' ? (
          <svg
            width="28"
            height="36"
            className="-translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_12px_rgba(123,29,58,0.8)]"
            viewBox="0 0 28 36"
            aria-hidden
          >
            <path
              d="M14 2c-4 6-11 14-11 22a11 11 0 1022 0C25 16 18 8 14 2z"
              fill="#7B1D3A"
              stroke="#F2DBA1"
              strokeWidth="0.5"
              opacity="0.95"
            />
          </svg>
        ) : (
          <div
            className="-translate-x-1/2 -translate-y-1/2 rounded-full bg-wine-aged/90 shadow-[0_0_18px_rgba(123,29,58,0.85),0_0_4px_rgba(242,219,161,0.4)]"
            style={{ width: orbSize, height: orbSize }}
          />
        )}
      </motion.div>
      {trail.map((pt, i) => (
        <div
          key={pt.id}
          className="pointer-events-none fixed z-[199] rounded-full bg-wine-aged"
          style={{
            left: pt.x,
            top: pt.y,
            width: 6 - i * 0.5,
            height: 6 - i * 0.5,
            opacity: 0.35 - i * 0.035,
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}
    </>
  )
}
