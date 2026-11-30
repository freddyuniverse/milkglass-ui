import { forwardRef, useId, useState, type InputHTMLAttributes, type ReactNode } from 'react'
import { cx } from '../cx'
import { LineIcon, type IconName } from '../icons/LineIcon'
import { IconButton } from './Buttons'
import s from './Fields.module.css'

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: ReactNode; helper?: ReactNode; error?: ReactNode; leading?: IconName; trailing?: ReactNode; shape?: 'pill' | 'square'; forceFocus?: boolean
}
export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField({ label, helper, error, leading, trailing, shape = 'pill', disabled, forceFocus, className, id, ...r }, ref) {
  const auto = useId(); const fid = id ?? auto
  return <div className={cx(s.field, className)}>
    {label && <label className={s.label} htmlFor={fid}>{label}</label>}
    <div className={cx(s.control, shape === 'square' && s.square, disabled && s.disabled, !!error && s.error, forceFocus && s.forceFocus)}>
      {leading && <LineIcon name={leading} size={17} />}
      <input ref={ref} id={fid} className={s.input} disabled={disabled} aria-invalid={!!error || undefined} {...r} />
      {trailing}
    </div>
    {(error || helper) && <span className={cx(s.helper, !!error && s.helperError)}>{error || helper}</span>}
  </div>
})

export interface SearchFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange'> { onFilter?: () => void; value?: string; onChange?: (v: string) => void; filter?: boolean }
export function SearchField({ onFilter, value, onChange, filter = true, placeholder = 'Search', className, ...r }: SearchFieldProps) {
  const [inner, setInner] = useState('')
  const v = value ?? inner; const set = (x: string) => { onChange ? onChange(x) : setInner(x) }
  return <div className={cx(s.search, className)}>
    <div className={s.control}>
      <LineIcon name="search" size={17} />
      <input className={s.input} type="search" placeholder={placeholder} value={v} onChange={e => set(e.target.value)} {...r} />
      {v && <button className={s.clear} aria-label="Clear" onClick={() => set('')}><LineIcon name="close" size={12} /></button>}
    </div>
    {filter && <IconButton icon="filter" label="Filters" onClick={onFilter} style={{ width: 42, height: 42 }} />}
  </div>
}

export function Stepper({ value, onChange, min = 0, max = 99, step = 1, label = 'Quantity' }: { value: number; onChange: (v: number) => void; min?: number; max?: number; step?: number; label?: string }) {
  return <div className={s.stepper} role="group" aria-label={label}>
    <button className={cx(s.stepBtn, 'mg-raised')} aria-label="Decrease" disabled={value <= min} onClick={() => onChange(Math.max(min, value - step))}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M5 12h14" /></svg></button>
    <span className={s.stepVal} aria-live="polite">{value}</span>
    <button className={cx(s.stepBtn, 'mg-raised')} aria-label="Increase" disabled={value >= max} onClick={() => onChange(Math.min(max, value + step))}><LineIcon name="plus" size={14} strokeWidth={1.8} /></button>
  </div>
}
