import type { CSSProperties, HTMLAttributes, ReactNode } from 'react'
import { cx } from '../cx'
import { LineIcon, type IconName } from '../icons/LineIcon'
import s from './Display.module.css'

let ICON_BASE = (import.meta as any).env?.BASE_URL ?? '/'
export const setIcon3DBase = (b: string) => { ICON_BASE = b }
/** Airbnb-style 3D miniature icon (transparent WebP with PNG fallback). */
export function Icon3D({ name, size = 64, res, alt = '', className, style }: { name: string; size?: number; res?: 512 | 1024; alt?: string; className?: string; style?: CSSProperties }) {
  const r = res ?? (size > 200 ? 1024 : 512)
  return <picture><source srcSet={`${ICON_BASE}icons3d/${r}/${name}.webp`} type="image/webp" /><img className={cx(s.icon3d, className)} src={`${ICON_BASE}icons3d/${r}/${name}.png`} width={size} height={size} alt={alt} loading="lazy" decoding="async" style={style} draggable={false} /></picture>
}

export function Avatar({ src, name = '', size = 36, status }: { src?: string; name?: string; size?: number; status?: boolean }) {
  const initials = name.split(' ').map(w => w[0]).slice(0, 2).join('')
  return <span className={s.avatar} style={{ width: size, height: size, fontSize: size * 0.36 }} title={name}>{src ? <img src={src} alt={name} /> : initials}{status && <span className={s.status} />}</span>
}
export function AvatarGroup({ children }: { children: ReactNode }) { return <span className={s.avGroup}>{children}</span> }

export type BadgeTone = 'neutral' | 'accent' | 'warm' | 'success' | 'danger' | 'solid'
export function Badge({ tone = 'neutral', dot, count, children }: { tone?: BadgeTone; dot?: boolean; count?: boolean; children: ReactNode }) {
  return <span className={cx(s.badge, s[tone], count && s.count)}>{dot && <span className={s.dot} />}{children}</span>
}

export function ProgressBar({ value, tone = 'accent', thick, indeterminate, label = 'Progress' }: { value?: number; tone?: 'accent' | 'warm'; thick?: boolean; indeterminate?: boolean; label?: string }) {
  return <div className={cx(s.progress, tone === 'warm' && s.warmBar, thick && s.thick, indeterminate && s.indeterminate)} role="progressbar" aria-label={label} aria-valuenow={indeterminate ? undefined : value} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${value ?? 0}%` }} /></div>
}

export function ProgressRing({ value, size = 64, stroke = 7, tone = 'accent', label }: { value: number; size?: number; stroke?: number; tone?: 'accent' | 'warm'; label?: ReactNode }) {
  const r = (size - stroke) / 2 - 1; const c = 2 * Math.PI * r; const id = `ring-${tone}`
  return <span className={s.ringWrap} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: 'rotate(-90deg)', overflow: 'visible' }}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1">{tone === 'accent' ? <><stop offset="0" stopColor="var(--mg-accent-fill-top)" /><stop offset="1" stopColor="var(--mg-accent-fill-bottom)" /></> : <><stop offset="0" stopColor="var(--mg-accent2-fill-top)" /><stop offset="1" stopColor="var(--mg-accent2-fill-bottom)" /></>}</linearGradient>
        <filter id={`${id}-g`} x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="0" stdDeviation="1.6" floodColor={tone === 'accent' ? '#4f7bf5' : '#f8936c'} floodOpacity="0.45" /></filter></defs>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--mg-surface-recessed)" strokeWidth={stroke} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={`url(#${id})`} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - value / 100)} filter={`url(#${id}-g)`} style={{ transition: 'stroke-dashoffset 380ms var(--mg-ease-soft)' }} />
    </svg>
    <span className={s.ringLabel}>{label ?? `${Math.round(value)}%`}</span>
  </span>
}

export function Skeleton({ width = '100%', height = 14, radius, style, className }: { width?: number | string; height?: number | string; radius?: number; style?: CSSProperties; className?: string }) {
  return <span className={cx(s.skeleton, className)} style={{ display: 'block', width, height, borderRadius: radius, ...style }} />
}

export function EmptyState({ icon3d, title, body, action }: { icon3d?: string; title: ReactNode; body?: ReactNode; action?: ReactNode }) {
  return <div className={s.emptyState}>{icon3d && <Icon3D name={icon3d} size={112} />}<h4>{title}</h4>{body && <p>{body}</p>}{action}</div>
}

export function Divider({ label }: { label?: ReactNode }) { return label ? <div className={s.dividerLabel}>{label}</div> : <hr className={s.divider} /> }

export function List({ children, className, ...r }: HTMLAttributes<HTMLDivElement>) { return <div className={cx(s.list, className)} role="list" {...r}>{children}</div> }
export function ListItem({ icon, icon3d, leading, title, subtitle, trailing, chevron, onClick }: { icon?: IconName; icon3d?: string; leading?: ReactNode; title: ReactNode; subtitle?: ReactNode; trailing?: ReactNode; chevron?: boolean; onClick?: () => void }) {
  const C: any = onClick ? 'button' : 'div'
  return <C className={s.listItem} role="listitem" onClick={onClick}>
    {leading ?? (icon3d ? <Icon3D name={icon3d} size={40} className={s.liIcon3d} /> : icon && <span className={s.liIcon}><LineIcon name={icon} size={18} /></span>)}
    <span className={s.liText}><strong>{title}</strong>{subtitle && <span>{subtitle}</span>}</span>
    {(trailing || chevron) && <span className={s.liTrail}>{trailing}{chevron && <LineIcon name="chevronRight" size={16} />}</span>}
  </C>
}
