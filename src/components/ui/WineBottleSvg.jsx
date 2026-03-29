export function WineBottleSvg({ className = '', gradientFrom, gradientTo, idPrefix = 'b' }) {
  const gid = `${idPrefix}-g`
  return (
    <svg
      className={className}
      viewBox="0 0 120 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id={gid} x1="60" y1="0" x2="60" y2="340" gradientUnits="userSpaceOnUse">
          <stop stopColor={gradientFrom} />
          <stop offset="0.45" stopColor={gradientTo} />
          <stop offset="1" stopColor={gradientFrom} />
        </linearGradient>
        <linearGradient id={`${gid}-hl`} x1="24" y1="40" x2="96" y2="320" gradientUnits="userSpaceOnUse">
          <stop stopColor="rgba(250,246,240,0.22)" />
          <stop offset="0.35" stopColor="rgba(250,246,240,0.02)" />
          <stop offset="1" stopColor="rgba(0,0,0,0.35)" />
        </linearGradient>
      </defs>
      <path
        d="M60 8c-6 0-12 4-12 12v38c0 8-18 28-22 48-4 22-6 70-6 118 0 52 10 92 40 104 30-12 40-52 40-104 0-48-2-96-6-118-4-20-22-40-22-48V20c0-8-6-12-12-12z"
        fill={`url(#${gid})`}
      />
      <path
        d="M60 8c-6 0-12 4-12 12v38c0 8-18 28-22 48-4 22-6 70-6 118 0 52 10 92 40 104 30-12 40-52 40-104 0-48-2-96-6-118-4-20-22-40-22-48V20c0-8-6-12-12-12z"
        fill={`url(#${gid}-hl)`}
      />
      <ellipse cx="60" cy="14" rx="18" ry="6" fill="rgba(13,6,8,0.5)" />
      <path
        d="M42 42h36v8H42z"
        fill="rgba(250,246,240,0.08)"
      />
    </svg>
  )
}
