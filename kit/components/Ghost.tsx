export type GhostTone = 'white' | 'pink' | 'amber' | 'blue' | 'green'

const COLORS: Record<GhostTone, { body: string; face: string }> = {
  white: { body: '#f4f4ff', face: '#241d3a' },
  pink: { body: '#ff8fa3', face: '#3a0f16' },
  amber: { body: '#ffc95e', face: '#3a2a08' },
  blue: { body: '#8fd0ff', face: '#0f2a3a' },
  green: { body: '#a6ff00', face: '#1d2f00' },
}

/** A ghost drawn with pure inline SVG — no AI images, no external assets. */
export default function Ghost({
  tone = 'white',
  size = 44,
  label = 'A friendly ghost',
  float = false,
}: {
  tone?: GhostTone
  size?: number
  label?: string
  float?: boolean
}) {
  const c = COLORS[tone]
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label={label}
      className={float ? 'ck-ghost-float' : undefined}
      style={{ flex: 'none' }}
    >
      <path
        d="M32 6c-11 0-18 8.5-18 20v26l6-5 6 5 6-5 6 5 6-5 6 5V26C50 14.5 43 6 32 6z"
        fill={c.body}
      />
      <circle cx="25" cy="27" r="3.4" fill={c.face} />
      <circle cx="39" cy="27" r="3.4" fill={c.face} />
      <ellipse cx="32" cy="39" rx="4" ry="5.4" fill={c.face} />
    </svg>
  )
}
