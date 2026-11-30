import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { cx } from '../cx'
import { LineIcon, type IconName } from '../icons/LineIcon'
import s from './Overlays.module.css'

function useEsc(open: boolean, onClose: () => void) { useEffect(() => { if (!open) return; const f = (e: KeyboardEvent) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', f); return () => window.removeEventListener('keydown', f) }, [open, onClose]) }
const portal = (n: ReactNode) => { const root = document.querySelector('.mg-root') ?? document.body; return createPortal(<div className="mg-root" data-theme={(root as HTMLElement).dataset?.theme}>{n}</div>, root) }

export function Modal({ open, onClose, title, children, actions }: { open: boolean; onClose: () => void; title: ReactNode; children?: ReactNode; actions?: ReactNode }) {
  useEsc(open, onClose); if (!open) return null
  return portal(<div className={s.scrim} onClick={onClose}><div role="dialog" aria-modal="true" className={s.modal} onClick={e => e.stopPropagation()}>
    <h2 className={s.modalTitle}>{title}</h2><div className={s.modalBody}>{children}</div>{actions && <div className={s.modalActions}>{actions}</div>}
  </div></div>)
}

export function Sheet({ open, onClose, children }: { open: boolean; onClose: () => void; children: ReactNode }) {
  useEsc(open, onClose); if (!open) return null
  return portal(<div className={cx(s.scrim, s.sheetScrim)} onClick={onClose}><div role="dialog" aria-modal="true" className={s.sheet} onClick={e => e.stopPropagation()}><div className={s.grabber} />{children}</div></div>)
}

/* ---------- Toast ---------- */
interface ToastItem { id: number; title: ReactNode; body?: ReactNode; icon?: IconName; tone?: 'accent' | 'warm'; action?: ReactNode }
const ToastCtx = createContext<(t: Omit<ToastItem, 'id'>) => void>(() => {})
export const useToast = () => useContext(ToastCtx)
export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, set] = useState<ToastItem[]>([]); const n = useRef(0)
  const push = useCallback((t: Omit<ToastItem, 'id'>) => { const id = ++n.current; set(x => [...x, { ...t, id }]); setTimeout(() => set(x => x.filter(i => i.id !== id)), 3200) }, [])
  return <ToastCtx.Provider value={push}>{children}{portal(<div className={s.toastStack} aria-live="polite">{items.map(t => <Toast key={t.id} {...t} />)}</div>)}</ToastCtx.Provider>
}
export function Toast({ title, body, icon = 'check', tone = 'accent', action }: Omit<ToastItem, 'id'>) {
  return <div className={s.toast} role="status"><span className={cx(s.toastIcon, tone === 'warm' && s.warm)}><LineIcon name={icon} size={16} strokeWidth={1.8} /></span><div className={s.toastText}><strong style={{ fontWeight: 600 }}>{title}</strong>{body && <span>{body}</span>}</div>{action}</div>
}

/* ---------- Tooltip ---------- */
export function Tooltip({ content, children, open }: { content: ReactNode; children: ReactNode; open?: boolean }) {
  return <span className={s.tipWrap}>{children}<span role="tooltip" className={cx(s.tip, open && s.open)}>{content}</span></span>
}

/* ---------- Menu / Popover ---------- */
export interface MenuItem { label: string; icon?: IconName; onSelect?: () => void; danger?: boolean; shortcut?: string; separator?: boolean }
export function Menu({ trigger, items, align = 'right', defaultOpen }: { trigger: (p: { onClick: () => void; 'aria-expanded': boolean }) => ReactNode; items: MenuItem[]; align?: 'left' | 'right'; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen); const ref = useRef<HTMLSpanElement>(null)
  useEsc(open, () => setOpen(false))
  useEffect(() => { if (!open) return; const f = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false) }; document.addEventListener('mousedown', f); return () => document.removeEventListener('mousedown', f) }, [open])
  return <span ref={ref} className={s.menuWrap}>{trigger({ onClick: () => setOpen(o => !o), 'aria-expanded': open })}
    {open && <div role="menu" className={cx(s.menu, align === 'left' && s.left)}>{items.map((i, k) => i.separator ? <div key={k} className={s.menuSep} /> :
      <button key={k} role="menuitem" className={cx(s.menuItem, i.danger && s.danger)} onClick={() => { i.onSelect?.(); setOpen(false) }}>{i.icon && <LineIcon name={i.icon} size={17} />}{i.label}{i.shortcut && <span className={s.kbd}>{i.shortcut}</span>}</button>)}</div>}
  </span>
}
export function Popover({ children, className }: { children: ReactNode; className?: string }) { return <div className={cx(s.menu, className)} style={{ position: 'relative', top: 0, padding: 14 }}>{children}</div> }
