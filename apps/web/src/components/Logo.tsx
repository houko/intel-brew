export function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id="logo-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffcf70" />
          <stop offset="1" stopColor="#f08a24" />
        </linearGradient>
      </defs>
      <g stroke="#5b8def" strokeWidth="2" strokeLinecap="round">
        {[11, 16, 21].map((p) => (
          <g key={p}>
            <line x1={p} y1="2" x2={p} y2="6" />
            <line x1={p} y1="26" x2={p} y2="30" />
            <line x1="2" y1={p} x2="6" y2={p} />
            <line x1="26" y1={p} x2="30" y2={p} />
          </g>
        ))}
      </g>
      <rect x="6" y="6" width="20" height="20" rx="5" fill="url(#logo-fill)" />
      <path d="M12 13h7v6.5a2.5 2.5 0 0 1-2.5 2.5h-2a2.5 2.5 0 0 1-2.5-2.5z M19 15h1.5a1.75 1.75 0 0 1 0 3.5H19" fill="none" stroke="#3a1f05" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M12.5 11.2c.8-.9 1.8-.9 2.6 0 .8-.9 1.8-.9 2.6 0" fill="none" stroke="#3a1f05" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}
