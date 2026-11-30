import type { CSSProperties, HTMLAttributes, ReactNode } from 'react'
import { cx } from '../cx'
import { LineIcon } from '../icons/LineIcon'
import s from './Surfaces.module.css'

/** Atmospheric dusk gradient + haze + film grain. `fixed` pins it behind the page. */
export function Backdrop({ fixed, className, children, style, ...r }: HTMLAttributes<HTMLDivElement> & { fixed?: boolean }) {
  if (fixed) return <div aria-hidden className={cx(s.backdrop, s.fixed, className)} style={style}><div className={s.atmo} /><div className={s.grain} /></div>
  return <div className={cx(s.backdrop, className)} style={style} {...r}><div className={s.atmo} /><div className={s.grain} />{children}</div>
}

export interface PanelProps extends HTMLAttributes<HTMLDivElement> { label?: ReactNode; padding?: 'none' | 'sm' | 'md' | 'lg'; radius?: 'lg' | '2xl'; as?: 'div' | 'section' | 'article' }
/** Milky frosted section card. */
export function Panel({ label, padding = 'md', radius = '2xl', as: As = 'div', className, children, ...r }: PanelProps) {
  return <As className={cx(s.panel, padding !== 'md' && s[`pad-${padding}`], radius === 'lg' && s['radius-lg'], className)} {...r}>
    {label && <h3 className={s.sectionLabel}>{label}</h3>}{children}
  </As>
}

/** Physical white bezel tray with a recessed well. */
export function Tray({ className, children, wellClassName, wellStyle, ...r }: HTMLAttributes<HTMLDivElement> & { wellClassName?: string; wellStyle?: CSSProperties }) {
  return <div className={cx(s.tray, className)} {...r}><div className={cx(s.well, wellClassName)} style={wellStyle}>{children}</div></div>
}
export function Well({ className, ...r }: HTMLAttributes<HTMLDivElement>) { return <div className={cx(s.well, className)} {...r} /> }

interface CardBase extends HTMLAttributes<HTMLDivElement> { interactive?: boolean }
export function Card({ interactive, className, ...r }: CardBase) { return <div className={cx(s.card, interactive && s.interactive, className)} {...r} /> }

export function PhotoCard({ src, alt = '', title, subtitle, icon = 'pin', inset = true, interactive = true, className, ...r }: CardBase & { src: string; alt?: string; title: ReactNode; subtitle?: ReactNode; icon?: 'pin' | null; inset?: boolean }) {
  return <Card interactive={interactive} className={className} {...r}>
    <div className={inset ? s.photoWrap : undefined}><img className={s.photo} src={src} alt={alt} loading="lazy" /></div>
    <div className={s.caption}><p className={s.title}>{title}</p>{subtitle && <p className={s.sub}>{icon && <LineIcon name={icon} size={12} />}{subtitle}</p>}</div>
  </Card>
}

export function TextCard({ title, body, meta, interactive, className, ...r }: CardBase & { title: ReactNode; body: ReactNode; meta?: ReactNode }) {
  return <Card interactive={interactive} className={cx(s.textCard, className)} {...r}><p className={s.title}>{title}</p><p className={s.body}>{body}</p>{meta && <span className={s.meta}>{meta}</span>}</Card>
}

export function EmptyCard({ label = 'Add photo', className, ...r }: HTMLAttributes<HTMLDivElement> & { label?: ReactNode }) {
  return <div className={cx(s.empty, className)} {...r}><div style={{ display: 'grid', justifyItems: 'center', gap: 8 }}><span className={s.emptyIcon}><LineIcon name="image" size={20} /></span>{label}</div></div>
}

export function ListRowCard({ thumb, title, subtitle, trailing, className, ...r }: CardBase & { thumb?: string; title: ReactNode; subtitle?: ReactNode; trailing?: ReactNode }) {
  return <Card interactive className={cx(s.listRow, className)} {...r}>
    {thumb && <img className={s.thumb} src={thumb} alt="" />}
    <div className={s.rowText}><p className={s.title}>{title}</p>{subtitle && <p className={s.sub}>{subtitle}</p>}</div>
    {trailing ?? <LineIcon className={s.chev} name="chevronRight" size={18} />}
  </Card>
}
