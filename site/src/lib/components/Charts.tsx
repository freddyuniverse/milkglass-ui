import { useEffect, useId, useMemo, useRef, useState } from 'react'
import s from './Charts.module.css'

function smooth(pts: [number, number][]) {
  if (pts.length < 2) return ''
  let d = `M${pts[0][0]},${pts[0][1]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i - 1] ?? pts[i], [x1, y1] = pts[i], [x2, y2] = pts[i + 1], [x3, y3] = pts[i + 2] ?? pts[i + 1]
    const t = 0.18
    d += ` C${x1 + (x2 - x0) * t},${y1 + (y2 - y0) * t} ${x2 - (x3 - x1) * t},${y2 - (y3 - y1) * t} ${x2},${y2}`
  }
  return d
}

/** measure the chart box so the SVG draws 1:1 (axis text never scales) */
function useWidth(fallback = 520) {
  const ref = useRef<HTMLDivElement>(null); const [w, setW] = useState(fallback)
  useEffect(() => { const el = ref.current; if (!el) return; const ro = new ResizeObserver(([e]) => { const v = Math.round(e.contentRect.width); if (v > 0) setW(v) }); ro.observe(el); return () => ro.disconnect() }, [])
  return [ref, w] as const
}

export interface Series { name: string; data: number[]; tone?: 'accent' | 'warm' }
export function LineChart({ series, labels, height = 180, format = (v: number) => v.toLocaleString() }: { series: Series[]; labels: string[]; height?: number; format?: (v: number) => string }) {
  const uid = useId().replace(/:/g, ''); const [ref, W] = useWidth(); const H = height, pl = 4, pr = 4, pt = 12, pb = 22
  const all = series.flatMap(s => s.data); const min = Math.min(...all), max = Math.max(...all); const pad = (max - min) * 0.15 || 1
  const lo = min - pad, hi = max + pad; const n = labels.length
  const x = (i: number) => pl + (i / (n - 1)) * (W - pl - pr); const y = (v: number) => pt + (1 - (v - lo) / (hi - lo)) * (H - pt - pb)
  const [hover, setHover] = useState<number | null>(n - 1)
  const col = (t?: string) => t === 'warm' ? 'var(--mg-accent2-solid)' : 'var(--mg-accent-solid)'
  return <div className={s.chart} ref={ref}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} onMouseLeave={() => setHover(n - 1)} onMouseMove={e => { const r = (e.currentTarget as SVGSVGElement).getBoundingClientRect(); setHover(Math.round(((e.clientX - r.left) / r.width) * (n - 1))) }}>
      <defs>{series.map((sr, k) => <linearGradient key={k} id={`${uid}a${k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={col(sr.tone)} stopOpacity="0.26" /><stop offset="1" stopColor={col(sr.tone)} stopOpacity="0" /></linearGradient>)}
        <filter id={`${uid}glow`} x="-10%" y="-30%" width="120%" height="160%"><feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#4f7bf5" floodOpacity="0.35" /></filter></defs>
      {[0.25, 0.5, 0.75].map(f => <line key={f} className={s.grid} x1={0} x2={W} y1={pt + f * (H - pt - pb)} y2={pt + f * (H - pt - pb)} strokeDasharray="2 4" />)}
      {series.map((sr, k) => { const pts = sr.data.map((v, i) => [x(i), y(v)] as [number, number]); const d = smooth(pts)
        return <g key={k}><path d={`${d} L${x(n - 1)},${H - pb} L${x(0)},${H - pb} Z`} fill={`url(#${uid}a${k})`} /><path d={d} fill="none" stroke={col(sr.tone)} strokeWidth={2.2} strokeLinecap="round" filter={k === 0 ? `url(#${uid}glow)` : undefined} /></g> })}
      {hover != null && <g><line x1={x(hover)} x2={x(hover)} y1={pt} y2={H - pb} stroke="var(--mg-border-strong)" strokeDasharray="3 3" />
        {series.map((sr, k) => <circle key={k} cx={x(hover)} cy={y(sr.data[hover])} r={4.5} fill="#fff" stroke={col(sr.tone)} strokeWidth={2} style={{ filter: 'drop-shadow(0 1px 2px rgba(30,30,80,.3))' }} />)}</g>}
      {labels.map((l, i) => (i % Math.ceil(n / 6) === 0 || i === n - 1) && <text key={i} className={s.axis} x={x(i)} y={H - 4} textAnchor={i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'}>{l}</text>)}
    </svg>
    {hover != null && <div className={s.tip} style={{ left: x(hover), ['--tx' as string]: x(hover) / W > 0.85 ? '-92%' : x(hover) / W < 0.15 ? '-8%' : '-50%', top: y(series[0].data[hover]), ['--ty' as string]: y(series[0].data[hover]) / H < 0.4 ? '14px' : 'calc(-100% - 12px)' }}><strong>{format(series[0].data[hover])}</strong>{labels[hover]}</div>}
    {series.length > 1 && <div className={s.legend}>{series.map(sr => <span key={sr.name}><i style={{ background: col(sr.tone) }} />{sr.name}</span>)}</div>}
  </div>
}

export function BarChart({ data, labels, height = 160, highlight, format = (v: number) => String(v) }: { data: number[]; labels: string[]; height?: number; highlight?: number; format?: (v: number) => string }) {
  const uid = useId().replace(/:/g, ''); const [ref, W] = useWidth(); const H = height + 36, pb = 22, pt = 44; const max = Math.max(...data) * 1.1
  const bw = Math.min((W / data.length) * 0.46, 34); const [hover, setHover] = useState<number | null>(null); const active = hover ?? highlight ?? null
  const bars = useMemo(() => data.map((v, i) => { const cx = (i + 0.5) * (W / data.length); const h = (v / max) * (H - pb - pt); return { cx, h, y: H - pb - h } }), [data, max, H, W])
  return <div className={s.chart} ref={ref}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} onMouseLeave={() => setHover(null)}>
      <defs>
        <linearGradient id={`${uid}b`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--mg-accent-fill-top)" /><stop offset="1" stopColor="var(--mg-accent-fill-bottom)" /></linearGradient>
        <linearGradient id={`${uid}m`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--mg-lavender-200)" /><stop offset="1" stopColor="var(--mg-lavender-300)" /></linearGradient>
      </defs>
      {bars.map((b, i) => <g key={i} onMouseEnter={() => setHover(i)} style={{ cursor: 'pointer' }}>
        <rect x={b.cx - bw / 2} y={pt} width={bw} height={H - pb - pt} rx={bw / 2} fill="var(--mg-surface-recessed)" opacity={0.75} />
        <rect x={b.cx - bw / 2} y={b.y} width={bw} height={b.h} rx={Math.min(bw / 2, b.h / 2)} fill={i === active ? `url(#${uid}b)` : `url(#${uid}m)`} style={{ transition: 'fill 160ms', filter: i === active ? 'drop-shadow(0 4px 6px rgba(79,123,245,.45))' : undefined }} />
        <text className={s.axis} x={b.cx} y={H - 5} textAnchor="middle">{labels[i]}</text>
      </g>)}
    </svg>
    {active != null && <div className={s.tip} style={{ left: bars[active].cx, ['--tx' as string]: bars[active].cx / W > 0.85 ? '-92%' : bars[active].cx / W < 0.15 ? '-8%' : '-50%', top: bars[active].y }}><strong>{format(data[active])}</strong>{labels[active]}</div>}
  </div>
}
