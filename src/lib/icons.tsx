// Feature icons: one consistent stroke, drawn from the product's own vocabulary.
type IconProps = { className?: string }

const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const

export function TagIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden>
      <path d="M4 4h7l9 9-7 7-9-9V4z" />
      <circle cx="8.5" cy="8.5" r="1.4" />
    </svg>
  )
}
export function RotateIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden>
      <path d="M20 12a8 8 0 1 1-2.34-5.66" />
      <path d="M20 3v4h-4" />
      <circle cx="12" cy="12" r="2.4" />
    </svg>
  )
}
export function BundleIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden>
      <path d="M4 7l8-4 8 4-8 4-8-4z" />
      <path d="M4 12l8 4 8-4" />
      <path d="M4 17l8 4 8-4" />
    </svg>
  )
}
export function EngineIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden>
      <rect x="3" y="8" width="7" height="8" rx="2" />
      <rect x="14" y="8" width="7" height="8" rx="2" />
      <path d="M10 12h4" />
      <path d="M12 9.5v5" />
    </svg>
  )
}
export function DashboardIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18" />
      <path d="M9 9v11" />
      <path d="M12.5 13.5h5" />
    </svg>
  )
}
export function TuneIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden>
      <path d="M4 7h10M18 7h2" />
      <path d="M4 17h4M12 17h8" />
      <circle cx="16" cy="7" r="2" />
      <circle cx="10" cy="17" r="2" />
    </svg>
  )
}

export function LogoMark({ className }: IconProps) {
  return <img src="./media/logo.svg" alt="" className={className} />
}

export function GitHubIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="currentColor" aria-hidden>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
    </svg>
  )
}
