import { useEffect, useMemo, useState } from 'react'
import { cx } from '../cx'
import { LineIcon } from '../icons/LineIcon'
import { Slider } from './Selection'
import s from './Media.module.css'

const seeded = (n: number, seed = 7) => { let x = seed; return Array.from({ length: n }, (_, i) => { x = (x * 9301 + 49297) % 233280; const r = x / 233280; const env = Math.sin((i / n) * Math.PI) * 0.55 + 0.45; return Math.max(0.14, Math.min(1, env * (0.45 + r * 0.75))) }) }

export function Waveform({ bars = 32, progress, height = 32, barWidth = 3, gap = 3, live, seed, className }: { bars?: number; progress?: number; height?: number; barWidth?: number; gap?: number; live?: boolean; seed?: number; className?: string }) {
  const h = useMemo(() => seeded(bars, seed), [bars, seed])
  return <div className={cx(s.wave, live && s.live, className)} style={{ ['--h' as any]: `${height}px`, ['--bw' as any]: `${barWidth}px`, ['--gap' as any]: `${gap}px` }} aria-hidden>
    {h.map((v, i) => <span key={i} className={progress != null && i / bars < progress ? s.on : undefined} style={{ height: `${v * 100}%`, animationDelay: live ? `${(i % 7) * -0.17}s` : undefined }} />)}
  </div>
}

const Pause = ({ size = 18 }: { size?: number }) => <svg width={size} height={size} viewBox="0 0 24 24"><rect x="6.5" y="5" width="3.6" height="14" rx="1.4" fill="currentColor" /><rect x="13.9" y="5" width="3.6" height="14" rx="1.4" fill="currentColor" /></svg>
const Play = ({ size = 18 }: { size?: number }) => <svg width={size} height={size} viewBox="0 0 24 24"><path d="M8 5.6v12.8c0 .8.9 1.3 1.6.9l10-6.4c.6-.4.6-1.3 0-1.7l-10-6.4C8.9 4.3 8 4.8 8 5.6Z" fill="currentColor" /></svg>

export function CompactPlayer({ thumb, title, artist, playing: p, onToggle, className }: { thumb: string; title: string; artist: string; playing?: boolean; onToggle?: (v: boolean) => void; className?: string }) {
  const [inner, set] = useState(true); const playing = p ?? inner; const toggle = () => { onToggle ? onToggle(!playing) : set(!playing) }
  return <div className={cx(s.compact, className)}>
    <img className={s.cThumb} src={thumb} alt="" />
    <div className={s.meta}><strong>{title}</strong><span>{artist}</span></div>
    <div className={s.ctrls}>
      <button className={s.ghostBtn} aria-label="Previous"><LineIcon name="prev" size={17} /></button>
      <button className={cx(s.playBtn, 'mg-raised')} aria-label={playing ? 'Pause' : 'Play'} onClick={toggle}>{playing ? <Pause size={15} /> : <Play size={15} />}</button>
      <button className={s.ghostBtn} aria-label="Next"><LineIcon name="next" size={17} /></button>
      <Waveform bars={5} height={16} barWidth={2} gap={2} live={playing} className={s.miniWave} />
    </div>
  </div>
}

const fmt = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`
export function PlayerCard({ art, title, artist, duration = 214 }: { art: string; title: string; artist: string; duration?: number }) {
  const [t, setT] = useState(71); const [playing, setPlaying] = useState(false); const [liked, setLiked] = useState(true); const [shuffle, setShuffle] = useState(false)
  useEffect(() => { if (!playing) return; const id = setInterval(() => setT(x => (x + 1) % duration), 1000); return () => clearInterval(id) }, [playing, duration])
  return <div className={s.player}>
    <div className={s.art}><img src={art} alt="" /></div>
    <div className={s.pHead}><div className={s.meta}><strong>{title}</strong><span>{artist}</span></div>
      <button className={cx(s.ghostBtn)} style={{ color: liked ? 'var(--mg-accent2-solid)' : undefined }} aria-pressed={liked} aria-label="Like" onClick={() => setLiked(!liked)}><LineIcon name="heart" size={19} fill={liked ? 'currentColor' : 'none'} /></button></div>
    <div className={s.scrub}><Waveform bars={46} height={34} progress={t / duration} barWidth={3} gap={2.5} seed={3} /><Slider value={t} min={0} max={duration} onChange={setT} label="Seek" /><div className={s.times} style={{ marginTop: -2 }}><span>{fmt(t)}</span><span>-{fmt(duration - t)}</span></div></div>
    <div className={s.pCtrls}>
      <button className={cx(s.ghostBtn, shuffle && s.on)} aria-label="Shuffle" aria-pressed={shuffle} onClick={() => setShuffle(!shuffle)}><LineIcon name="shuffle" size={18} /></button>
      <button className={s.ghostBtn} aria-label="Previous" onClick={() => setT(0)}><LineIcon name="prev" size={21} /></button>
      <button className={cx(s.playBtn, s.lg, s.accent)} aria-label={playing ? 'Pause' : 'Play'} onClick={() => setPlaying(!playing)}>{playing ? <Pause size={24} /> : <Play size={24} />}</button>
      <button className={s.ghostBtn} aria-label="Next"><LineIcon name="next" size={21} /></button>
      <button className={s.ghostBtn} aria-label="Repeat"><LineIcon name="repeat" size={18} /></button>
    </div>
  </div>
}

export function AudioRecordButton({ onChange }: { onChange?: (recording: boolean) => void }) {
  const [on, setOn] = useState(false); const [t, setT] = useState(0)
  useEffect(() => { if (!on) return; const id = setInterval(() => setT(x => x + 1), 1000); return () => clearInterval(id) }, [on])
  return <div className={s.recWrap}>
    <Waveform bars={28} height={36} live={on} progress={on ? 1 : 0} seed={11} />
    <button className={cx(s.rec, on && s.on)} aria-pressed={on} aria-label={on ? 'Stop recording' : 'Start recording'} onClick={() => { const n = !on; setOn(n); if (n) setT(0); onChange?.(n) }}><span className={s.pulse} /><span className={s.recCore} /></button>
    <span className={s.recTime}>{on && <span className={s.recDot} />}{on ? fmt(t) : 'Tap to record'}</span>
  </div>
}
