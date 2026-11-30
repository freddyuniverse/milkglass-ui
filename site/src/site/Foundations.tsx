import { useState } from 'react'
import tokens from '../../../tokens/tokens.json'
import { Backdrop, Button, Panel, Tray } from '../lib'
import { Code } from './Code'
import s from './site.module.css'

const ramps: { key: keyof typeof tokens.palette; label: string; note: string }[] = [
  { key: 'ink', label: 'Ink', note: 'lavender-grey neutrals: text, surfaces, borders' },
  { key: 'blue', label: 'Blue · primary', note: 'one primary action per view' },
  { key: 'peach', label: 'Peach · secondary', note: 'record, live, new, warm highlights' },
  { key: 'lavender', label: 'Lavender', note: 'tints, chart fills, selection' },
  { key: 'night', label: 'Night', note: 'dark-mode material' },
]

export function Foundations() {
  const [play, setPlay] = useState(0)
  return <div className={s.grid}>
    <Panel label="Colour" className={s.c12}>
      <div className={s.stack} style={{ gap: 18 }}>
        {ramps.map(r => <div key={r.key}><div className={s.rampName}>{r.label}<span>{r.note}</span></div>
          <div className={s.ramp}>{Object.entries(tokens.palette[r.key]).map(([k, v]) => <div key={k} className={s.sw}><i style={{ background: v as string }} /><b>{k}</b>{String(v)}</div>)}</div></div>)}
        <p className={s.note} style={{ margin: 0 }}><b style={{ color: 'var(--mg-text-primary)' }}>Why peach for the second accent?</b> It's the warm glow at the bottom of the backdrop, the only warm note in the whole look, and it sits opposite blue on the colour wheel. Blue says "press this". Peach says "notice this". Lavender was out because every neutral surface already has a lavender tint.</p>
      </div>
    </Panel>

    <Panel label="Backdrop gradient + grain" className={s.c7}>
      <Backdrop className={s.gradSwatch} />
      <div className={s.gradStops}>{Object.entries(tokens.palette.backdrop).map(([k, v]) => <span key={k}><i style={{ background: v }} />{k} {v}</span>)}</div>
      <Code>{`<Backdrop fixed />   // gradient → haze glows → soft-light veil → feTurbulence grain (overlay 16%)`}</Code>
    </Panel>

    <Panel label="Surface tiers" className={s.c5}>
      <div className={s.tiers}>
        <div className={s.tier}><div><Tray style={{ width: '100%' }} wellStyle={{ height: 64 }} /></div><strong>Tray</strong><span>bezel + recessed well · 36</span></div>
        <div className={s.tier}><div style={{ borderRadius: 22, background: 'var(--mg-surface-panel)', boxShadow: 'var(--mg-shadow-panel)' }} /><strong>Panel</strong><span>milky frosted · blur 22 · 26</span></div>
        <div className={s.tier}><div><span style={{ width: 64, height: 64, borderRadius: 999, background: 'var(--mg-surface-raised)', boxShadow: 'var(--mg-shadow-raised-lg)' }} /></div><strong>Raised</strong><span>controls · pill / circle</span></div>
        <div className={s.tier}><div><span style={{ width: '86%', height: 40, borderRadius: 999, background: 'var(--mg-surface-recessed)', boxShadow: 'var(--mg-shadow-recessed)' }} /></div><strong>Recessed</strong><span>tracks · wells · fields</span></div>
      </div>
    </Panel>

    <Panel label="Shadows" className={s.c6}>
      <div className={s.shadowGrid}>
        {['flat', 'raised', 'raised-lg', 'float', 'pressed', 'recessed'].map(k => <div key={k} className={s.tier}><div className={s.shadowBox} style={{ boxShadow: `var(--mg-shadow-${k})`, background: k === 'pressed' || k === 'recessed' ? 'var(--mg-surface-recessed)' : undefined }} /><strong>{k}</strong></div>)}
        <div className={s.tier}><div className={s.shadowBox} style={{ background: 'linear-gradient(180deg,var(--mg-accent-fill-top),var(--mg-accent-fill-bottom))', boxShadow: 'var(--mg-shadow-accent-glow)' }} /><strong>accent-glow</strong></div>
        <div className={s.tier}><div className={s.shadowBox} style={{ boxShadow: 'var(--mg-shadow-focus-ring)' }} /><strong>focus-ring</strong></div>
      </div>
      <p className={s.note}>Every shadow has a rim, a contact layer and an ambient layer, all tinted indigo. Nothing uses a plain black drop shadow.</p>
    </Panel>

    <Panel label="Type · Inter Variable" className={s.c6}>
      {([['hero', 56, 600], ['display', 40, 600], ['heading', 28, 600], ['title', 20, 600], ['bodyLg', 16, 400], ['body', 14, 400], ['bodySm', 13, 500], ['label', 12, 600], ['caption', 11, 500]] as const).map(([k, sz, w]) =>
        <div key={k} className={s.typeRow}><small>{k}<br />{sz}/{tokens.font.lineHeight[k]} · {w}</small>
          <span style={{ fontSize: Math.min(sz, 44), fontWeight: w, letterSpacing: sz >= 28 ? '-0.025em' : sz >= 20 ? '-0.01em' : 0, color: k === 'caption' ? 'var(--mg-text-secondary)' : undefined, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', lineHeight: 1.3, paddingBottom: 2 }}>{sz >= 28 ? 'Day well spent' : 'Beautiful places, 24 locations'}</span></div>)}
    </Panel>

    <Panel label="Radius" className={s.c4}>
      <div className={s.radii}>{Object.entries(tokens.radius).map(([k, v]) => <div key={k} className={s.radius} style={{ borderRadius: Math.min(v, 32) }}>{k} · {v === 999 ? '∞' : v}</div>)}</div>
      <p className={s.note}>Nested rule: inner radius = outer radius − padding. A Tray of 36 with 10px padding gives a well of 26.</p>
    </Panel>
    <Panel label="Spacing · 4pt" className={s.c4}>
      <div className={s.space}>{Object.entries(tokens.space).filter(([, v]) => v > 0).sort((a, b) => a[1] - b[1]).map(([k, v]) => <div key={k} className={s.spaceRow}><span>{v}</span><i style={{ width: v * 2.4 }} /></div>)}</div>
    </Panel>
    <Panel label="Motion" className={s.c4}>
      <div className={s.stack}>
        {(['soft', 'spring', 'press'] as const).map(k => <div key={k}><div className={s.rampName} style={{ margin: 0 }}>{k}<span>{tokens.motion.easing[k]}</span></div>
          <div className={`${s.motionTrack} mg-recessed`}><span className={`${s.motionDot} mg-raised`} style={{ transform: `translateX(${play % 2 ? 'calc(min(260px, 60vw))' : '0'})`, transition: `transform ${tokens.motion.duration.lazy}ms ${tokens.motion.easing[k]}` }} /></div></div>)}
        <div className={s.row}><Button size="sm" variant="secondary" leading="play" onClick={() => setPlay(p => p + 1)}>Play</Button><span className={s.note}>press: scale .97 + inset shadow, 90ms</span></div>
      </div>
    </Panel>
  </div>
}
