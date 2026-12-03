import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type GhostButtonVariant = 'primary' | 'ghost' | 'danger'

/** The kit's only button. Three variants, one look, everywhere. */
export default function GhostButton({
  variant = 'primary',
  small = false,
  children,
  ...rest
}: {
  variant?: GhostButtonVariant
  small?: boolean
  children: ReactNode
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  const cls = `ck-btn ck-btn--${variant}${small ? ' ck-btn--small' : ''}`
  return (
    <button type="button" className={cls} {...rest}>
      {children}
    </button>
  )
}
