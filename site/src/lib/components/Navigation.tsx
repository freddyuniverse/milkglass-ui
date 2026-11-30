import type { ReactNode } from 'react'
import { cx } from '../cx'
import { LineIcon, type IconName } from '../icons/LineIcon'
import s from './Navigation.module.css'

export function NavBar({ title, subtitle, leading, actions, className }: { title: ReactNode; subtitle?: ReactNode; leading?: ReactNode; actions?: ReactNode; className?: string }) {
  return <header className={cx(s.navbar, className)} style={leading ? { paddingLeft: 6 } : undefined}>
    {leading}<div className={s.navTitle}><strong>{title}</strong>{subtitle && <span>{subtitle}</span>}</div>{actions && <div className={s.navActions}>{actions}</div>}
  </header>
}

export interface TabBarItem { value: string; label: string; icon: IconName; badge?: boolean }
export function TabBar({ items, value, onChange, className }: { items: TabBarItem[]; value: string; onChange: (v: string) => void; className?: string }) {
  return <nav className={cx(s.tabbar, className)} aria-label="Primary">
    {items.map(i => <button key={i.value} className={s.tabItem} aria-current={i.value === value ? 'page' : undefined} onClick={() => onChange(i.value)}>
      <LineIcon name={i.icon} size={21} />{i.label}{i.badge && <span className={s.badgeDot} />}
    </button>)}
  </nav>
}

export interface SidebarSection { title?: string; items: { value: string; label: string; icon: IconName; count?: number }[] }
export function Sidebar({ brand, sections, value, onChange, footer, className }: { brand?: ReactNode; sections: SidebarSection[]; value: string; onChange: (v: string) => void; footer?: ReactNode; className?: string }) {
  return <aside className={cx(s.sidebar, className)}>
    {brand && <div className={s.brand}>{brand}</div>}
    {sections.map((sec, k) => <div key={k} style={{ display: 'grid', gap: 2 }}>
      {sec.title && <div className={s.group}>{sec.title}</div>}
      {sec.items.map(i => <button key={i.value} className={s.sideItem} aria-current={i.value === value ? 'page' : undefined} onClick={() => onChange(i.value)}><LineIcon name={i.icon} size={18} />{i.label}{i.count != null && <span className={s.count}>{i.count}</span>}</button>)}
    </div>)}
    {footer && <div style={{ marginTop: 'auto' }}>{footer}</div>}
  </aside>
}
