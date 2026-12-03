export function Logo({ size = 28, accent = 'var(--accent, #FF5B1F)' }: { size?: number; accent?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M2.5 15.5h3M2.5 19.5h3M2.5 23.5h3" stroke="#F2EFE9" strokeWidth="2" strokeLinecap="round" />
      <rect x="6.5" y="11" width="15" height="17" rx="3" fill={accent} stroke="#F2EFE9" strokeWidth="2" />
      <path d="M21.5 14.5h2.5a3 3 0 0 1 3 3v3.5a3 3 0 0 1-3 3h-2.5" stroke="#F2EFE9" strokeWidth="2" strokeLinecap="round" />
      <circle cx="10" cy="10" r="3.4" fill="#F2EFE9" />
      <circle cx="14.5" cy="8" r="4" fill="#F2EFE9" />
      <circle cx="19" cy="10" r="3.4" fill="#F2EFE9" />
      <rect x="6.5" y="9.5" width="15" height="4" fill="#F2EFE9" />
      <circle cx="11" cy="21" r="1.3" fill="#F2EFE9" opacity=".7" />
      <circle cx="16.5" cy="18" r="1" fill="#F2EFE9" opacity=".7" />
      <circle cx="14.5" cy="24.5" r=".9" fill="#F2EFE9" opacity=".7" />
    </svg>
  )
}
