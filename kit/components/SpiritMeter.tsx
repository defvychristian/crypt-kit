/** A labelled progress bar. Same component, two jobs: quest progress and free-shipping progress. */
export default function SpiritMeter({
  value,
  label,
  text,
}: {
  /** 0–100, clamped. */
  value: number
  label: string
  /** Right-side text, e.g. "2 of 4 banished". */
  text: string
}) {
  const pct = Math.max(0, Math.min(100, value))
  return (
    <div className="ck-meter">
      <div className="ck-meter__head">
        <span>{label}</span>
        <strong>{text}</strong>
      </div>
      <div
        className="ck-meter__track"
        role="progressbar"
        aria-valuenow={Math.round(pct)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
      >
        <div className="ck-meter__fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
