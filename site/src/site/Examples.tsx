import { useState } from 'react'
import {
  Backdrop, Badge, BarChart, Button, Chip, ChipGroup, CompactPlayer, HeroTray, Icon3D, IconButton, LineChart, List, ListItem, NavBar, Panel,
  PhotoCard, PlayerCard, SearchField, SegmentedControl, Sidebar, Stepper, TabBar, Tabs, TextCard, useToast, Avatar,
} from '../lib'
import { photo } from './data'
import s from './site.module.css'

function Phone({ children, dock }: { children: React.ReactNode; dock?: React.ReactNode }) {
  return <div className={s.phone}><div className={s.screen}><Backdrop style={{ position: 'absolute', inset: 0 }} /><div className={s.island} /><div className={s.statusBar}><span>9:41</span><span>●●● ⌁</span></div>
    <div className={s.screenInner}>{children}</div>{dock && <div className={s.tabDock}>{dock}</div>}</div></div>
}

export function MobileExample() {
  const [tab, setTab] = useState('home'); const [t2, setT2] = useState('Explore')
  return <Phone dock={<TabBar value={tab} onChange={setTab} items={[{ value: 'home', label: 'Home', icon: 'home' }, { value: 'map', label: 'Map', icon: 'compass' }, { value: 'saved', label: 'Saved', icon: 'heart', badge: true }, { value: 'me', label: 'Profile', icon: 'user' }]} />}>
    <div><h3 className={s.screenTitle}>Good morning, Freddy</h3><p className={s.screenSub}>3 new places near Yosemite</p></div>
    <SearchField placeholder="Where to next?" />
    <HeroTray size="7.9px" items={[{ kind: 'photo', src: photo('yosemite', '_sq') }, { kind: 'note', text: "I had an incredible time at Yosemite. The waterfalls were absolutely breathtaking, and I can't wait to go back and hike Half Dome." }, { kind: 'photo', src: photo('forest', '_sq') }]} />
    <Panel padding="sm" radius="lg"><Tabs items={['Explore', 'Saved', 'Trips']} value={t2} onChange={setT2} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 12 }}>
        <PhotoCard src={photo('yosemite', '_sq')} title="Yosemite Valley" subtitle="California" />
        <PhotoCard src={photo('lake', '_sq')} title="Lake Tenaya" subtitle="Tioga Pass" />
      </div></Panel>
    <CompactPlayer thumb={photo('lake', '_thumb')} title="Morning Light" artist="John Denver" />
  </Phone>
}

export function MusicExample() {
  return <Phone>
    <NavBar leading={<IconButton icon="chevronDown" label="Close" size="sm" />} title="Now playing" subtitle="From “Sunday drive”" actions={<IconButton icon="more" label="More" size="sm" />} />
    <PlayerCard art={photo('lake', '_sq')} title="Morning Light" artist="John Denver" />
    <Panel padding="sm" radius="lg" label="Up next">
      <List><ListItem icon3d="music_turntable" title="Rocky Mountain High" subtitle="John Denver · 4:41" trailing="4:41" /><ListItem icon3d="music_cassette" title="Country Roads" subtitle="John Denver · 3:10" trailing="3:10" /><ListItem icon3d="music_guitar" title="Annie's Song" subtitle="John Denver · 2:58" trailing="2:58" /></List>
    </Panel>
  </Phone>
}

export function DashboardExample() {
  const [nav, setNav] = useState('overview'); const [range, setRange] = useState('1M')
  return <Panel className={s.dash} padding="none" style={{ padding: 16 }}>
    <Sidebar value={nav} onChange={setNav} brand={<><Icon3D name="finance_piggybank" size={30} />Pocket</>} sections={[{ items: [{ value: 'overview', label: 'Overview', icon: 'grid' }, { value: 'wallet', label: 'Wallets', icon: 'wallet', count: 3 }, { value: 'markets', label: 'Markets', icon: 'chart' }, { value: 'activity', label: 'Activity', icon: 'clock' }] }, { title: 'Account', items: [{ value: 'cards', label: 'Cards', icon: 'tag' }, { value: 'settings', label: 'Settings', icon: 'settings' }] }]} footer={<div style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '8px 10px', fontSize: 12.5 }}><Avatar name="Freddy Helps" size={30} status /><div style={{ display: 'grid' }}><strong>Freddy</strong><span style={{ color: 'var(--mg-text-secondary)', fontSize: 11 }}>Pro plan</span></div></div>} />
    <div style={{ display: 'grid', gap: 14, alignContent: 'start', minWidth: 0 }}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}><div style={{ flex: 1, minWidth: 180 }}><div style={{ fontSize: 22, fontWeight: 640, letterSpacing: '-0.02em' }}>Overview</div><div style={{ fontSize: 12.5, color: 'var(--mg-text-secondary)' }}>Monday, Nov 30</div></div><div style={{ width: 220, maxWidth: "100%" }}><SearchField placeholder="Search assets" filter={false} /></div><Button leading="plus" size="md">Add funds</Button></div>
      <div className={s.kpis}>
        {[['finance_coins', 'Balance', '$24,816.40', '+6.8%', 'success'], ['finance_crypto', 'Crypto', '$8,402.11', '+12.4%', 'success'], ['finance_safe', 'Savings goal', '72%', 'Vacation', 'warm']].map(([ic, k, v, d, tone]) =>
          <div key={k} className="mg-raised" style={{ borderRadius: 20, padding: 14, display: 'flex', gap: 10, alignItems: 'center' }}><Icon3D name={ic} size={52} /><div className={s.stat}><small>{k}</small><strong style={{ fontSize: 19 }}>{v}</strong></div><span style={{ marginLeft: 'auto', alignSelf: 'start' }}><Badge tone={tone as any}>{d}</Badge></span></div>)}
      </div>
      <div className="mg-raised" style={{ borderRadius: 22, padding: 16, display: 'grid', gap: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}><strong style={{ fontSize: 13.5 }}>Performance</strong><SegmentedControl options={['1W', '1M', '1Y', 'All']} value={range} onChange={setRange} /></div>
        <LineChart labels={['1', '5', '9', '13', '17', '21', '25', '30']} series={[{ name: 'Portfolio', data: [21.2, 21.9, 21.4, 22.8, 23.1, 22.6, 24.0, 24.8] }]} format={v => `$${v.toFixed(1)}k`} height={170} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14 }}>
        <div className="mg-raised" style={{ borderRadius: 22, padding: 16 }}><strong style={{ fontSize: 13.5 }}>Spending this week</strong><BarChart labels={['M', 'T', 'W', 'T', 'F', 'S', 'S']} data={[42, 68, 51, 88, 64, 30, 46]} highlight={3} height={130} format={v => `$${v}`} /></div>
        <List><ListItem icon3d="finance_wallet" title="Coffee · Blue Bottle" subtitle="Today, 8:12 AM" trailing="−$6.50" /><ListItem icon3d="finance_growth" title="Dividend" subtitle="Yesterday" trailing={<span style={{ color: 'var(--mg-status-success)' }}>+$42.10</span>} /><ListItem icon3d="finance_calculator" title="Tax reserve" subtitle="Auto-save" trailing="−$120.00" /></List>
      </div>
    </div>
  </Panel>
}

export function ShopExample() {
  const [c, setC] = useState(0); const [size, setSize] = useState('M'); const [q, setQ] = useState(1); const toast = useToast()
  const colors = [['#f4f1ea', 'Bone'], ['#b9c9b4', 'Sage'], ['#c9c2ef', 'Lilac']]
  return <Panel className={s.product} padding="sm" style={{ maxWidth: 380, margin: '0 auto', width: '100%' }}>
    <div className={`${s.productStage} mg-recessed`}><Icon3D name="fashion_sneaker" size={250} res={1024} alt="Court sneaker" />
      <div style={{ position: 'absolute', top: 12, left: 12 }}><Badge tone="warm">New drop</Badge></div><div style={{ position: 'absolute', top: 8, right: 8 }}><IconButton icon="heart" label="Save" size="sm" /></div></div>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', padding: '0 4px' }}><div><div style={{ fontSize: 16, fontWeight: 620, letterSpacing: '-0.01em' }}>Court Low · {colors[c][1]}</div><div style={{ fontSize: 12, color: 'var(--mg-text-secondary)' }}>Full-grain leather · gum sole</div></div><div className={s.price}>$148</div></div>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 4px' }}><div className={s.swatches}>{colors.map(([hex, n], i) => <button key={n} aria-label={n} aria-pressed={c === i} className={s.swatch} style={{ background: hex }} onClick={() => setC(i)} />)}</div><Stepper value={q} onChange={setQ} min={1} max={5} /></div>
    <ChipGroup>{['S', 'M', 'L', 'XL'].map(z => <Chip key={z} selected={size === z} onClick={() => setSize(z)}>US {z === 'S' ? 8 : z === 'M' ? 9 : z === 'L' ? 10 : 11}</Chip>)}</ChipGroup>
    <div style={{ display: 'flex', gap: 8 }}><Button variant="secondary" leading="bag" style={{ flex: 1 }}>Add to bag</Button><Button style={{ flex: 1.2 }} onClick={() => toast({ title: 'Added to bag', body: `Court Low · ${colors[c][1]} × ${q}`, icon: 'bag' })}>Buy now</Button></div>
  </Panel>
}

export function JournalExample() {
  return <div style={{ display: 'grid', gap: 14 }}>
    <TextCard title="Day well spent" body="I had an incredible time at Yosemite. The waterfalls were absolutely breathtaking, and the meadow at sunset felt unreal. Can't wait to go back and hike Half Dome." meta="2h ago · Yosemite Valley" />
    <ChipGroup><Chip>Hiking</Chip><Chip>Nature</Chip><Chip selected>Adventure</Chip></ChipGroup>
  </div>
}
