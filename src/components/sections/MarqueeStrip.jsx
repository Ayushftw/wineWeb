import { useCallback, useState } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const TEXT =
  'REDS · WHITES · ROSÉ · SPARKLING · CHAMPAGNE · NATURAL · ORGANIC · '

export function MarqueeStrip() {
  const reduced = usePrefersReducedMotion()
  const [reversed, setReversed] = useState(false)
  const [paused, setPaused] = useState(false)

  const toggleDir = useCallback(() => setReversed((v) => !v), [])

  const line = Array(4).fill(TEXT).join('')

  return (
    <div
      role="presentation"
      className="relative overflow-hidden border-y border-wine-burgundy/80 bg-wine-burgundy py-3 md:py-4"
      onMouseEnter={() => !reduced && setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onClick={toggleDir}
      onKeyDown={(e) => e.key === 'Enter' && toggleDir()}
      tabIndex={0}
    >
      <div
        className={`marquee-track flex w-max font-display text-lg italic text-wine-champagne md:text-xl ${
          reversed ? 'marquee-track-reverse' : ''
        } ${paused ? 'marquee-paused' : ''}`}
      >
        <span className="whitespace-nowrap px-8">{line}</span>
        <span className="whitespace-nowrap px-8" aria-hidden>
          {line}
        </span>
      </div>
    </div>
  )
}
