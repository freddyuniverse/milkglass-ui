import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { cx } from '../cx'
import { Tray } from './Surfaces'
import { Waveform } from './Media'
import s from './Hero.module.css'

export type StackItem = { kind: 'photo'; src: string; alt?: string } | { kind: 'note'; text: string } | { kind: 'custom'; node: ReactNode }

/** Overlapping, right-offset cards with soft cast shadows. The last item sits on top. */
export function FannedCardStack({ items, top, className, style }: { items: StackItem[]; top?: ReactNode; className?: string; style?: CSSProperties }) {
  const rot = [-2.5, -1.2, 0.6, 0, 0]
  return <div className={cx(s.stack, className)} style={{ ['--n' as any]: items.length, ...style }}>
    {items.map((it, i) => <div key={i} className={cx(s.card, it.kind === 'photo' && s.photo, it.kind === 'note' && s.note)} style={{ ['--i' as any]: i, ['--r' as any]: `${rot[i] ?? 0}deg`, zIndex: i }}>
      {it.kind === 'photo' && <img src={it.src} alt={it.alt ?? ''} draggable={false} />}
      {it.kind === 'note' && <><p>{it.text}</p><span className={s.fade} /></>}
      {it.kind === 'custom' && it.node}
    </div>)}
    {top && <div className={cx(s.card, s.top)} style={{ ['--i' as any]: items.length, zIndex: items.length }}>{top}</div>}
  </div>
}

/** The glossy top card: raised orb with a waveform and a blue progress pill. */
export function AudioNoteCard({ progress: p, playing: pl }: { progress?: number; playing?: boolean }) {
  const [playing, setPlaying] = useState(pl ?? false); const [prog, setProg] = useState(p ?? 0.42)
  useEffect(() => { if (!playing) return; const id = setInterval(() => setProg(x => (x >= 1 ? 0 : x + 0.01)), 120); return () => clearInterval(id) }, [playing])
  return <>
    <button className={s.orb} aria-label={playing ? 'Pause voice note' : 'Play voice note'} onClick={() => setPlaying(!playing)}><Waveform bars={9} height={26} barWidth={3} gap={3} live={playing} seed={5} /></button>
    <div className={s.progress}><span style={{ width: `${prog * 100}%` }} /></div>
  </>
}

export function AddSlot({ onAdd, label = 'Add' }: { onAdd?: () => void; label?: string }) {
  return <div className={s.slot}><button className={s.add} aria-label={label} onClick={onAdd}><svg width="38%" height="38%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"><path d="M12 4.5v15M4.5 12h15" /></svg></button></div>
}

/** Signature hero: Tray → well → FannedCardStack + AddSlot. */
export function HeroTray({ items, size, onAdd, className }: { items: StackItem[]; size?: number | string; onAdd?: () => void; className?: string }) {
  return <div className={cx(s.hero, className)} style={size ? { ['--hero-size' as any]: typeof size === 'number' ? `${size}px` : size } : undefined}>
    <Tray wellClassName={s.trayWell}>
      <FannedCardStack items={items} top={<AudioNoteCard />} />
      <AddSlot onAdd={onAdd} />
    </Tray>
  </div>
}
