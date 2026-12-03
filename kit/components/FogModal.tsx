import { useEffect, type ReactNode } from 'react'

/** Fog modal. Closes on backdrop click, Escape, or its own actions. Renders nothing when closed. */
export default function FogModal({
  open,
  onClose,
  title,
  children,
  actions,
}: {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  actions?: ReactNode
}) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null
  return (
    <div
      className="ck-modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="ck-modal" role="dialog" aria-modal="true" aria-label={title}>
        <h2 className="ck-modal__title">{title}</h2>
        {children}
        {actions ? <div className="ck-modal__actions">{actions}</div> : null}
      </div>
    </div>
  )
}
