import type { ReactNode } from 'react'
import Ghost from './Ghost'

/** Empty state: a floating ghost, a title, a message, and one action. */
export default function EmptyCrypt({
  title,
  message,
  action,
}: {
  title: string
  message: string
  action?: ReactNode
}) {
  return (
    <div className="ck-empty">
      <Ghost tone="blue" size={56} label="An empty crypt" float />
      <p className="ck-empty__title">{title}</p>
      <p>{message}</p>
      {action}
    </div>
  )
}
