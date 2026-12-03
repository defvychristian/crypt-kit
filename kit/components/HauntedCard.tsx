import type { ReactNode } from 'react'

/** The kit's only panel. Title + optional subtitle + body + optional footer. */
export default function HauntedCard({
  title,
  sub,
  children,
  footer,
}: {
  title: string
  sub?: string
  children: ReactNode
  footer?: ReactNode
}) {
  return (
    <section className="ck-card">
      <h3 className="ck-card__title">{title}</h3>
      {sub ? <p className="ck-card__sub">{sub}</p> : null}
      {children}
      {footer ? <div className="ck-card__footer">{footer}</div> : null}
    </section>
  )
}
