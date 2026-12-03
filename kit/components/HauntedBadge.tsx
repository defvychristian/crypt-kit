export type BadgeTone = 'cursed' | 'banished' | 'stock' | 'low' | 'soldout' | 'info'

/** A small status pill. Tone is also written as text, never colour-only. */
export default function HauntedBadge({
  tone = 'info',
  children,
}: {
  tone?: BadgeTone
  children: React.ReactNode
}) {
  return <span className={`ck-badge ck-badge--${tone}`}>{children}</span>
}
