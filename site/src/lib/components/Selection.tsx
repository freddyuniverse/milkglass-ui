import { useCallback, useLayoutEffect, useRef, useState, type InputHTMLAttributes, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { cx } from '../cx'
import { LineIcon, type IconName } from '../icons/LineIcon'
import s from './Selection.module.css'

/* ---------- Chip ---------- */
export interface ChipProps { children: ReactNode; selected?: boolean; onClick?: () => void; onRemove?: () => void; leading?: IconName; className?: string }
export function Chip({ children, selected, onClick, onRemove, leading, className }: ChipProps) {
  return <button type="button" className={cx(s.chip, 'mg-raised', selected && s.selected, onRemove && s.removable, className)} aria-pressed={onClick ? !!selected : undefined} onClick={onClick}>
    {leading && <LineIcon name={leading} size={14} />}{children}
    {onRemove && <span className={s.chipX} role="button" aria-label={`Remove ${typeof children === 'string' ? children : ''}`} onClick={e => { e.stopPropagation(); onRemove() }}><LineIcon name="close" size={11} strokeWidth={1.7} /></span>}
  </button>
}
export function ChipAdd({ onClick, label = 'Add' }: { onClick?: () => void; label?: string }) {
  return <button type="button" aria-label={label} className={cx(s.chip, s.chipAdd, 'mg-raised')} onClick={onClick}><LineIcon name="plus" size={15} /></button>
}
export function ChipGroup({ children, className }: { children: ReactNode; className?: string }) { return <div className={cx(s.chips, className)}>{children}</div> }

/* ---------- Tabs ---------- */
export function Tabs<T extends string>({ items, value, onChange, className }: { items: readonly T[] | { value: T; label: ReactNode }[]; value: T; onChange: (v: T) => void; className?: string }) {
  const list = (items as any[]).map(i => typeof i === 'string' ? { value: i as T, label: i } : i) as { value: T; label: ReactNode }[]
  const ref = useRef<HTMLDivElement>(null); const [ink, setInk] = useState({ left: 0, width: 0 })
  useLayoutEffect(() => {
    const el = ref.current?.querySelector<HTMLElement>(`[data-v="${CSS.escape(value)}"]`); if (el) setInk({ left: el.offsetLeft, width: el.offsetWidth })
  }, [value, list.length])
  const onKey = (e: KeyboardEvent) => { const i = list.findIndex(x => x.value === value); if (e.key === 'ArrowRight') onChange(list[(i + 1) % list.length].value); if (e.key === 'ArrowLeft') onChange(list[(i - 1 + list.length) % list.length].value) }
  return <div ref={ref} role="tablist" className={cx(s.tabs, className)} onKeyDown={onKey}>
    {list.map(t => <button key={t.value} role="tab" data-v={t.value} aria-selected={t.value === value} tabIndex={t.value === value ? 0 : -1} className={s.tab} onClick={() => onChange(t.value)}>{t.label}</button>)}
    <span className={s.ink} style={ink} />
  </div>
}

/* ---------- SegmentedControl ---------- */
export function SegmentedControl<T extends string>({ options, value, onChange, className, label = 'View' }: { options: readonly T[]; value: T; onChange: (v: T) => void; className?: string; label?: string }) {
  const i = Math.max(0, options.indexOf(value))
  return <div role="radiogroup" aria-label={label} className={cx(s.seg, className)}>
    <span className={s.segPill} style={{ width: `calc((100% - 6px) / ${options.length})`, transform: `translateX(${i * 100}%)` }} />
    {options.map(o => <button key={o} role="radio" aria-checked={o === value} className={s.segBtn} onClick={() => onChange(o)}>{o}</button>)}
  </div>
}

/* ---------- Switch ---------- */
export function Switch({ checked, onChange, disabled, label }: { checked: boolean; onChange: (v: boolean) => void; disabled?: boolean; label?: string }) {
  return <button type="button" role="switch" aria-checked={checked} aria-label={label} disabled={disabled} className={s.switch} onClick={() => onChange(!checked)}><span className={s.knob} /></button>
}
export function SwitchRow({ label, hint, ...p }: { label: ReactNode; hint?: ReactNode; checked: boolean; onChange: (v: boolean) => void; disabled?: boolean }) {
  return <label className={s.row}><span className={s.rowLabel}>{label}{hint && <span className={s.rowHint}>{hint}</span>}</span><Switch {...p} label={typeof label === 'string' ? label : undefined} /></label>
}

/* ---------- Slider ---------- */
export function Slider({ value, onChange, min = 0, max = 100, step = 1, showScale, label = 'Value', className }: { value: number; onChange: (v: number) => void; min?: number; max?: number; step?: number; showScale?: boolean; label?: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const pct = ((value - min) / (max - min)) * 100
  const set = useCallback((clientX: number) => { const r = ref.current!.getBoundingClientRect(); const p = Math.min(1, Math.max(0, (clientX - r.left) / r.width)); onChange(Math.round((min + p * (max - min)) / step) * step) }, [min, max, step, onChange])
  const down = (e: PointerEvent) => { (e.target as Element).setPointerCapture?.(e.pointerId); set(e.clientX) }
  const key = (e: KeyboardEvent) => { if (e.key === 'ArrowRight' || e.key === 'ArrowUp') onChange(Math.min(max, value + step)); if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') onChange(Math.max(min, value - step)) }
  return <div className={className}>
    <div ref={ref} className={s.slider} role="slider" tabIndex={0} aria-label={label} aria-valuemin={min} aria-valuemax={max} aria-valuenow={value}
      onPointerDown={down} onPointerMove={e => e.buttons && set(e.clientX)} onKeyDown={key}>
      <span className={s.track} /><span className={s.fill} style={{ width: `${pct}%` }} /><span className={s.thumb} style={{ left: `${pct}%` }} />
    </div>
    {showScale && <div className={s.scale}><span>{min}</span><span>{max}</span></div>}
  </div>
}

/* ---------- Checkbox / Radio ---------- */
export function Checkbox({ label, className, ...r }: InputHTMLAttributes<HTMLInputElement> & { label: ReactNode }) {
  return <label className={cx(s.check, className)}><input type="checkbox" {...r} /><span className={s.box}><LineIcon name="check" size={13} strokeWidth={2} /></span>{label}</label>
}
export function Radio({ label, className, ...r }: InputHTMLAttributes<HTMLInputElement> & { label: ReactNode }) {
  return <label className={cx(s.check, s.radio, className)}><input type="radio" {...r} /><span className={s.box}><span className={s.dot} /></span>{label}</label>
}
export function RadioGroup<T extends string>({ name, options, value, onChange }: { name: string; options: { value: T; label: ReactNode; disabled?: boolean }[]; value: T; onChange: (v: T) => void }) {
  return <div role="radiogroup" className={s.group}>{options.map(o => <Radio key={o.value} name={name} label={o.label} checked={value === o.value} disabled={o.disabled} onChange={() => onChange(o.value)} />)}</div>
}
