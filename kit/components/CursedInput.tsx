import { useId, type InputHTMLAttributes, type SelectHTMLAttributes } from 'react'

/** Labelled text input from the kit. Label is bound to the input via htmlFor. */
export function CursedInput({
  label,
  id,
  ...rest
}: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  const autoId = useId()
  const inputId = id ?? `cursed-${autoId}`
  return (
    <span className="ck-field">
      <label className="ck-field__label" htmlFor={inputId}>
        {label}
      </label>
      <input id={inputId} className="ck-input" {...rest} />
    </span>
  )
}

/** Labelled select from the kit. Label is bound to the select via htmlFor. */
export function CursedSelect({
  label,
  id,
  children,
  ...rest
}: { label: string; children: React.ReactNode } & SelectHTMLAttributes<HTMLSelectElement>) {
  const autoId = useId()
  const inputId = id ?? `cursed-${autoId}`
  return (
    <span className="ck-field">
      <label className="ck-field__label" htmlFor={inputId}>
        {label}
      </label>
      <select id={inputId} className="ck-input ck-select" {...rest}>
        {children}
      </select>
    </span>
  )
}
