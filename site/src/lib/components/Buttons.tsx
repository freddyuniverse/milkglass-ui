import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { cx } from '../cx'
import { LineIcon, type IconName } from '../icons/LineIcon'
import s from './Buttons.module.css'

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'ghost' | 'accent2'
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant; size?: 'sm' | 'md' | 'lg'; leading?: IconName; trailing?: IconName; block?: boolean; loading?: boolean; children?: ReactNode
}
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button({ variant = 'primary', size = 'md', leading, trailing, block, loading, className, children, disabled, ...r }, ref) {
  const is = size === 'sm' ? 16 : size === 'lg' ? 20 : 18
  return <button ref={ref} className={cx(s.btn, s[variant], size !== 'md' && s[size], block && s.block, className)} disabled={disabled || loading} {...r}>
    {loading ? <span className={s.spinner} /> : leading && <LineIcon name={leading} size={is} />}
    {children}
    {trailing && <LineIcon name={trailing} size={is} />}
  </button>
})

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> { icon: IconName; label: string; variant?: ButtonVariant; size?: 'sm' | 'md' | 'lg'; shape?: 'circle' | 'pill' }
/** Raised round icon button (the white '+' / filter buttons in the kit). */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton({ icon, label, variant = 'secondary', size = 'md', shape = 'circle', className, ...r }, ref) {
  const is = size === 'sm' ? 16 : size === 'lg' ? 22 : 19
  return <button ref={ref} aria-label={label} title={label} className={cx(s.btn, s.icon, s.iconBtn, s[variant], size !== 'md' && s[size], shape === 'circle' && s.round, className)} {...r}><LineIcon name={icon} size={is} /></button>
})
