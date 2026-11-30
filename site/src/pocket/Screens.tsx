import { useEffect, useState } from 'react'
import { Backdrop, Badge, Button, Chip, ChipGroup, IconButton, LineIcon, ListItem, List, Panel, TabBar, Waveform } from '../lib'
import s from './landing.module.css'

/** Phone shell: bezel + island + status bar over the Milkglass backdrop. */
export function Phone({ children, dock, className }: { children: React.ReactNode; dock?: React.ReactNode; className?: string }) {
  return <div className={`${s.phone} ${className ?? ''}`}><div className={s.screen}>
    <Backdrop style={{ position: 'absolute', inset: 0 }} />
    <div className={s.island} /><div className={s.status}><span>9:41</span><span className={s.statusR}><i /><i /><i /><b /></span></div>
    <div className={s.screenInner}>{children}</div>
    {dock && <div className={s.dock}>{dock}</div>}
  </div></div>
}

const fmt = (t: number) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`

/** Capture screen: the app's first tab. */
export function CaptureScreen() {
  const [tab, setTab] = useState('capture'); const [rec, setRec] = useState(true); const [t, setT] = useState(12)
  useEffect(() => { if (!rec) return; const id = setInterval(() => setT(x => (x >= 59 ? 0 : x + 1)), 1000); return () => clearInterval(id) }, [rec])
  return <Phone dock={<TabBar value={tab} onChange={setTab} items={[{ value: 'capture', label: 'Capture', icon: 'mic' }, { value: 'projects', label: 'Projects', icon: 'grid' }, { value: 'mix', label: 'Mix', icon: 'volume' }, { value: 'me', label: 'You', icon: 'user' }]} />}>
    <div className={s.appHead}><div><p className={s.appKicker}>Tuesday, late</p><h3 className={s.appTitle}>New idea</h3></div><IconButton icon="more" label="More" size="sm" /></div>
    <Panel padding="none" className={s.capturePanel}>
      <div className={s.recMeta}>{rec ? <Badge tone="warm" dot>Recording</Badge> : <Badge>Paused</Badge>}<span className={s.recTime}>{fmt(t)}</span></div>
      <Waveform bars={30} height={54} barWidth={3} gap={3} live={rec} progress={1} seed={11} className={s.capWave} />
      <button className={`${s.recBtn} ${rec ? s.recOn : ''}`} aria-pressed={rec} aria-label={rec ? 'Pause recording' : 'Record'} onClick={() => setRec(r => !r)}><span className={s.recPulse} /><span className={s.recCore} /></button>
      <ChipGroup className={s.capChips}><Chip selected leading="music">Hum</Chip><Chip>Beat</Chip><Chip>Lyric</Chip></ChipGroup>
    </Panel>
    <Button block leading="send">Send to Freestyle</Button>
    <p className={s.appSection}>Recent ideas</p>
    <List>
      <ListItem icon3d="music_microphone" title="Late night bassline" subtitle="0:24 · in “Night Drive”" chevron />
      <ListItem icon3d="music_cassette" title="Chorus hum, take 3" subtitle="0:41 · yesterday" chevron />
    </List>
  </Phone>
}

export function SentPill() {
  return <div className={s.sentPill}><span className={s.sentIcon}><LineIcon name="check" size={14} strokeWidth={2} /></span><div><strong>Sent to Freestyle</strong><span>New project · Night Drive</span></div></div>
}
