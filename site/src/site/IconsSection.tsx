import { useMemo, useState } from 'react'
import { Icon3D, LineIcon, Panel, SegmentedControl, iconNames, useToast } from '../lib'
import { icons3D, themes3D, type Theme3D } from './data'
import { Code } from './Code'
import s from './site.module.css'

export function Icons3DGallery() {
  const opts = ['All', ...themes3D.map(t => t.label.split(' ')[0])] as const
  const [f, setF] = useState<string>('All'); const [onPanel, setOnPanel] = useState('Raised tile')
  const list = useMemo(() => f === 'All' ? icons3D : icons3D.filter(i => themes3D.find(t => t.value === i.theme)!.label.startsWith(f)), [f])
  const label = (t: Theme3D) => themes3D.find(x => x.value === t)!.label
  return <Panel>
    <div className={s.galleryBar}>
      <div className={s.segScroll}><SegmentedControl options={opts} value={f} onChange={setF} label="Theme" /></div>
      <SegmentedControl options={['Raised tile', 'On panel']} value={onPanel} onChange={setOnPanel} label="Presentation" />
    </div>
    <div className={s.gallery}>{list.map(i => <a key={i.name} className={`${s.tile} ${onPanel === 'On panel' ? s.tileOnPanel : ''}`} href={`${import.meta.env.BASE_URL}icons3d/1024/${i.name}.png`} target="_blank" rel="noreferrer">
      <Icon3D name={i.name} size={132} alt={i.label} /><strong>{i.label}</strong><span>{label(i.theme)}</span></a>)}</div>
    <p className={s.note} style={{ marginTop: 16 }}>{icons3D.length} icons · transparent PNG + WebP at 512 and 1024 · the contact shadow is baked in as an indigo alpha, so each icon sits correctly on light and dark surfaces. Click a tile to open the 1024px file.</p>
    <Code>{`<Icon3D name="music_headphones" size={96} />   // /icons3d/{512|1024}/{name}.{webp|png}`}</Code>
  </Panel>
}

export function LineIconsGrid() {
  const toast = useToast()
  return <Panel label={`Line icons · ${iconNames.length} · 1.5px stroke · 24 grid`}>
    <div className={s.lineGrid}>{iconNames.map(n => <button key={n} className={s.lineCell} onClick={() => { navigator.clipboard?.writeText(`<LineIcon name="${n}" />`); toast({ title: 'Copied', body: `<LineIcon name="${n}" />`, icon: 'check' }) }}><LineIcon name={n} size={22} />{n}</button>)}</div>
    <Code>{`<LineIcon name="home" size={20} />   // currentColor · strokeWidth 1.5 (non-scaling)`}</Code>
  </Panel>
}
