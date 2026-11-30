import { useState } from 'react'
import {
  AudioRecordButton, Avatar, AvatarGroup, Badge, BarChart, Button, Checkbox, Chip, ChipAdd, ChipGroup, CompactPlayer, Divider, EmptyCard, EmptyState,
  IconButton, LineChart, List, ListItem, ListRowCard, Menu, Modal, NavBar, Panel, PhotoCard, PlayerCard, Popover, ProgressBar, ProgressRing, RadioGroup,
  SearchField, SegmentedControl, Sheet, Sidebar, Skeleton, Slider, Stepper, Switch, SwitchRow, TabBar, Tabs, TextCard, TextField, Toast, Tooltip, useToast, Waveform,
} from '../lib'
import { Code } from './Code'
import { photo } from './data'
import s from './site.module.css'

export function InputsDocs() {
  const [tab, setTab] = useState('Explore'); const [seg, setSeg] = useState('All'); const [sw1, setSw1] = useState(true); const [sw2, setSw2] = useState(false)
  const [vol, setVol] = useState(64); const [chips, setChips] = useState(['Hiking', 'Nature', 'Adventure']); const [sel, setSel] = useState('Lakes')
  const [qty, setQty] = useState(2); const [plan, setPlan] = useState('monthly'); const [agree, setAgree] = useState(true)
  return <div className={s.grid}>
    <Panel label="Buttons" className={s.c6}><div className={s.demo}>
      <div className={s.row}><Button>Primary</Button><Button variant="secondary">Secondary</Button><Button variant="tertiary">Tertiary</Button><IconButton icon="plus" label="Add" /></div>
      <div className={s.row}><Button variant="accent2" leading="mic">Record</Button><Button variant="ghost" trailing="arrowUpRight">Ghost</Button><Button loading>Saving</Button><Button disabled>Disabled</Button></div>
      <div className={s.row}><Button size="sm">Small</Button><Button size="lg" leading="send">Large</Button><IconButton icon="heart" label="Like" size="sm" /><IconButton icon="share" label="Share" size="lg" /></div>
      <p className={s.sub}>States: hover lifts 1px · press = scale .97 + inset · Tab for focus ring</p>
      <Code>{`<Button>Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="tertiary">Tertiary</Button>
<Button variant="accent2" leading="mic">Record</Button>
<IconButton icon="plus" label="Add" />`}</Code>
    </div></Panel>

    <Panel label="Text Fields" className={s.c6}><div className={s.demo}>
      <TextField label="Default" placeholder="Enter text" />
      <TextField label="Focused" placeholder="Enter text" defaultValue="Yosemite Valley" forceFocus />
      <div className={s.grid} style={{ gap: 10 }}><TextField className={s.c6} label="Disabled" placeholder="Not editable" disabled /><TextField className={s.c6} label="Error" defaultValue="hello@" error="Enter a full email address" leading="mail" /></div>
      <Code>{`<TextField label="Default" placeholder="Enter text" />
<TextField label="Email" leading="mail" error="Enter a full email address" />
<TextField label="Disabled" disabled />`}</Code>
    </div></Panel>

    <Panel label="Search" className={s.c4}><div className={s.demo}>
      <SearchField placeholder="Search destinations" />
      <p className={s.sub}>Recent searches</p>
      <ChipGroup>{['Yosemite', 'Mountains', 'Lakes'].map(c => <Chip key={c} selected={sel === c} onClick={() => setSel(c)}>{c}</Chip>)}</ChipGroup>
      <Code>{`<SearchField placeholder="Search destinations" onFilter={open} />`}</Code>
    </div></Panel>

    <Panel label="Tabs" className={s.c4}><div className={s.demo}>
      <Tabs items={['Explore', 'Saved', 'Trips', 'Profile']} value={tab} onChange={setTab} />
      <ListRowCard thumb={photo('yosemite', '_thumb')} title="Beautiful places" subtitle="24 locations" />
      <Code>{`<Tabs items={['Explore','Saved','Trips','Profile']} value={tab} onChange={setTab} />
<ListRowCard thumb={src} title="Beautiful places" subtitle="24 locations" />`}</Code>
    </div></Panel>

    <Panel label="Segmented Control" className={s.c4}><div className={s.demo}>
      <SegmentedControl options={['All', 'Photos', 'Videos', 'Places']} value={seg} onChange={setSeg} />
      <SegmentedControl options={['Day', 'Week', 'Month']} value="Week" onChange={() => {}} />
      <Code>{`<SegmentedControl options={['All','Photos','Videos','Places']} value={v} onChange={setV} />`}</Code>
    </div></Panel>

    <Panel label="Switches & Sliders" className={s.c4}><div className={s.demo}>
      <SwitchRow label="Notifications" hint="Daily digest at 9:00" checked={sw1} onChange={setSw1} />
      <SwitchRow label="Offline mode" checked={sw2} onChange={setSw2} />
      <div className={s.row}><Switch checked label="On" onChange={() => {}} /><Switch checked={false} label="Off" onChange={() => {}} /><Switch checked disabled label="Disabled" onChange={() => {}} /></div>
      <Slider value={vol} onChange={setVol} showScale label="Volume" />
      <Code>{`<Switch checked={on} onChange={setOn} />
<Slider value={v} onChange={setV} showScale />`}</Code>
    </div></Panel>

    <Panel label="Chips" className={s.c4}><div className={s.demo}>
      <ChipGroup>{chips.map(c => <Chip key={c} onRemove={() => setChips(chips.filter(x => x !== c))}>{c}</Chip>)}<ChipAdd onClick={() => setChips([...chips, ['Camping', 'Lakes', 'Sunset', 'Trail'][chips.length % 4]])} /></ChipGroup>
      <ChipGroup><Chip leading="music" selected>Music</Chip><Chip leading="camera">Creator</Chip><Chip leading="wallet">Finance</Chip></ChipGroup>
      <Code>{`<Chip onRemove={remove}>Hiking</Chip>
<Chip leading="music" selected>Music</Chip>
<ChipAdd onClick={add} />`}</Code>
    </div></Panel>

    <Panel label="Checkbox · Radio · Stepper" className={s.c4}><div className={s.demo}>
      <Checkbox label="Save to Trips" checked={agree} onChange={e => setAgree(e.target.checked)} />
      <Checkbox label="Share with friends" />
      <Checkbox label="Disabled" disabled />
      <Divider />
      <RadioGroup name="plan" value={plan} onChange={setPlan} options={[{ value: 'monthly', label: 'Monthly · $8' }, { value: 'yearly', label: 'Yearly · $80' }, { value: 'team', label: 'Team (soon)', disabled: true }]} />
      <div className={s.row} style={{ justifyContent: 'space-between' }}><span style={{ fontSize: 13 }}>Guests</span><Stepper value={qty} onChange={setQty} min={1} max={8} /></div>
      <Code>{`<Checkbox label="Save to Trips" />
<RadioGroup name="plan" value={plan} onChange={setPlan} options={[…]} />
<Stepper value={n} onChange={setN} min={1} max={8} />`}</Code>
    </div></Panel>
  </div>
}

export function SurfacesDocs() {
  return <div className={s.grid}>
    <Panel label="Cards" className={s.c8}>
      <div className={s.grid} style={{ gap: 14 }}>
        <PhotoCard className={s.c4} src={photo('yosemite')} title="Yosemite Valley" subtitle="California, USA" />
        <TextCard className={s.c4} title="Day well spent" body="Hiked to the top of Sentinel Dome this morning. The views were absolutely breathtaking, and the light on Half Dome was unreal." meta="2h ago" interactive />
        <EmptyCard className={s.c4} label="Add a photo" />
      </div>
      <Code>{`<PhotoCard src={img} title="Yosemite Valley" subtitle="California, USA" />
<TextCard title="Day well spent" body="…" meta="2h ago" />
<EmptyCard label="Add a photo" />`}</Code>
    </Panel>
    <Panel label="List rows" className={s.c4}><div className={s.demo}>
      <List>
        <ListItem icon3d="ui_pin" title="Beautiful places" subtitle="24 locations" chevron onClick={() => {}} />
        <ListItem icon3d="creator_camera" title="Photo walks" subtitle="8 routes" trailing={<Badge tone="warm">New</Badge>} onClick={() => {}} />
        <ListItem icon="bookmark" title="Saved" subtitle="112 items" chevron onClick={() => {}} />
      </List>
      <Code>{`<List>
  <ListItem icon3d="ui_pin" title="Beautiful places" subtitle="24 locations" chevron />
</List>`}</Code>
    </div></Panel>
  </div>
}

export function NavDocs() {
  const [t, setT] = useState('home'); const [side, setSide] = useState('overview'); const [modal, setModal] = useState(false); const [sheet, setSheet] = useState(false); const toast = useToast()
  return <div className={s.grid}>
    <Panel label="Navigation bar" className={s.c6}><div className={s.demo}>
      <NavBar leading={<IconButton icon="chevronLeft" label="Back" size="sm" />} title="Yosemite trip" subtitle="Jun 12 – 18 · 4 friends" actions={<><IconButton icon="share" label="Share" size="sm" /><IconButton icon="more" label="More" size="sm" /></>} />
      <NavBar title="Library" actions={<><IconButton icon="search" label="Search" size="sm" /><Button size="sm" leading="plus">New</Button></>} />
      <Code>{`<NavBar title="Yosemite trip" subtitle="Jun 12 – 18"
  leading={<IconButton icon="chevronLeft" label="Back" size="sm" />}
  actions={<IconButton icon="more" label="More" size="sm" />} />`}</Code>
    </div></Panel>
    <Panel label="Bottom tab bar · mobile" className={s.c6}><div className={s.demo}>
      <TabBar value={t} onChange={setT} items={[{ value: 'home', label: 'Home', icon: 'home' }, { value: 'search', label: 'Explore', icon: 'compass' }, { value: 'saved', label: 'Saved', icon: 'heart', badge: true }, { value: 'inbox', label: 'Inbox', icon: 'chat' }, { value: 'me', label: 'Profile', icon: 'user' }]} />
      <Code>{`<TabBar value={tab} onChange={setTab} items={[{ value: 'home', label: 'Home', icon: 'home' }, …]} />`}</Code>
    </div></Panel>
    <Panel label="Sidebar · web" className={s.c4}>
      <Sidebar value={side} onChange={setSide} brand={<><Avatar name="Freddy Helps" size={28} />Studio</>} sections={[{ items: [{ value: 'overview', label: 'Overview', icon: 'grid' }, { value: 'projects', label: 'Projects', icon: 'music', count: 12 }, { value: 'inbox', label: 'Inbox', icon: 'mail', count: 3 }] }, { title: 'Library', items: [{ value: 'saved', label: 'Saved', icon: 'bookmark' }, { value: 'settings', label: 'Settings', icon: 'settings' }] }]} />
    </Panel>
    <Panel label="Modal · Sheet · Toast" className={s.c4}><div className={s.demo}>
      <div className={s.row}><Button variant="secondary" onClick={() => setModal(true)}>Open modal</Button><Button variant="secondary" onClick={() => setSheet(true)}>Open sheet</Button></div>
      <Button variant="tertiary" leading="bell" onClick={() => toast({ title: 'Saved to Trips', body: 'Yosemite Valley · 24 places' })}>Show toast</Button>
      <Toast title="Recording saved" body="Morning hum · 0:42" icon="mic" tone="warm" />
      <Modal open={modal} onClose={() => setModal(false)} title="Delete this trip?" actions={<><Button variant="tertiary" onClick={() => setModal(false)}>Cancel</Button><Button onClick={() => setModal(false)}>Delete</Button></>}>Photos stay in your library. Shared links stop working right away.</Modal>
      <Sheet open={sheet} onClose={() => setSheet(false)}><div className={s.demo}><strong style={{ fontSize: 17 }}>Add to collection</strong><SearchField placeholder="Find a collection" filter={false} /><List><ListItem icon3d="ui_home" title="Weekend at home" subtitle="12 items" chevron onClick={() => setSheet(false)} /><ListItem icon3d="creator_instant" title="Film photos" subtitle="38 items" chevron onClick={() => setSheet(false)} /></List><Button block onClick={() => setSheet(false)}>Done</Button></div></Sheet>
      <Code>{`const toast = useToast()
toast({ title: 'Saved to Trips', body: 'Yosemite Valley' })
<Modal open title="Delete this trip?" actions={…} />
<Sheet open onClose={close}>…</Sheet>`}</Code>
    </div></Panel>
    <Panel label="Tooltip · Menu · Popover" className={s.c4}><div className={s.demo} style={{ minHeight: 260 }}>
      <div className={s.row} style={{ gap: 14, paddingTop: 30 }}>
        <Tooltip content="Add to favourites" open><IconButton icon="heart" label="Favourite" /></Tooltip>
        <Menu defaultOpen align="left" trigger={p => <Button variant="secondary" trailing="chevronDown" {...p}>Options</Button>} items={[{ label: 'Edit', icon: 'edit', shortcut: '⌘E' }, { label: 'Share', icon: 'share' }, { label: 'Download', icon: 'download' }, { label: '', separator: true }, { label: 'Delete', icon: 'trash', danger: true }]} />
      </div>
      <div style={{ height: 150 }} />
      <Popover><div className={s.row} style={{ gap: 10 }}><Avatar name="Maya Lin" size={34} status /><div style={{ display: 'grid' }}><strong style={{ fontSize: 13 }}>Maya Lin</strong><span className={s.note}>Editing “Morning Light”</span></div></div></Popover>
    </div></Panel>
  </div>
}

export function DisplayDocs() {
  const [p, setP] = useState(62)
  return <div className={s.grid}>
    <Panel label="Avatar · Badge" className={s.c4}><div className={s.demo}>
      <div className={s.row}><Avatar name="Freddy Helps" size={44} status /><Avatar name="Maya Lin" size={36} /><Avatar name="Jo Park" size={28} /><AvatarGroup><Avatar name="A B" size={30} /><Avatar name="C D" size={30} /><Avatar name="E F" size={30} /><Avatar name="+ 4" size={30} /></AvatarGroup></div>
      <div className={s.row}><Badge>Draft</Badge><Badge tone="accent" dot>Live</Badge><Badge tone="warm">New</Badge><Badge tone="success">+4.2%</Badge><Badge tone="danger">−1.1%</Badge><Badge tone="solid" count>3</Badge></div>
      <Code>{`<Avatar name="Freddy Helps" status />
<Badge tone="warm">New</Badge>  <Badge tone="success">+4.2%</Badge>`}</Code>
    </div></Panel>
    <Panel label="Progress" className={s.c4}><div className={s.demo}>
      <ProgressBar value={p} /><ProgressBar value={34} tone="warm" thick /><ProgressBar indeterminate />
      <div className={s.row} style={{ gap: 18 }}><ProgressRing value={p} /><ProgressRing value={82} tone="warm" size={52} stroke={6} /><Button size="sm" variant="secondary" onClick={() => setP(x => (x + 17) % 101)}>Step</Button></div>
      <Code>{`<ProgressBar value={62} />
<ProgressRing value={82} tone="warm" />`}</Code>
    </div></Panel>
    <Panel label="Skeleton · Divider" className={s.c4}><div className={s.demo}>
      <div className={s.row} style={{ flexWrap: 'nowrap' }}><Skeleton width={46} height={46} radius={12} /><div className={s.stack} style={{ flex: 1, gap: 8 }}><Skeleton width="70%" /><Skeleton width="40%" height={10} /></div></div>
      <Skeleton height={90} radius={18} />
      <Divider /><Divider label="or continue with" />
    </div></Panel>
    <Panel label="Empty state" className={s.c12}>
      <EmptyState icon3d="ui_mail" title="No messages yet" body="When someone shares a trip or a track with you, it shows up here." action={<Button size="sm" leading="send">Invite a friend</Button>} />
    </Panel>
  </div>
}

export function MediaDocs() {
  return <div className={s.grid}>
    <Panel label="Compact Player" className={s.c7}><div className={s.demo}>
      <CompactPlayer thumb={photo('lake', '_thumb')} title="Morning Light" artist="John Denver" />
      <CompactPlayer thumb={photo('forest', '_thumb')} title="Redwood Highway" artist="Field Recordings" playing={false} />
      <Code>{`<CompactPlayer thumb={img} title="Morning Light" artist="John Denver" />`}</Code>
    </div></Panel>
    <Panel label="Waveform · Record" className={s.c5}><div className={s.demo}>
      <Waveform bars={40} height={36} progress={0.4} />
      <AudioRecordButton />
      <Code>{`<Waveform bars={40} progress={0.4} />
<AudioRecordButton onChange={rec => …} />`}</Code>
    </div></Panel>
    <Panel label="Player card" className={s.c5}><PlayerCard art={photo('lake', '_sq')} title="Morning Light" artist="John Denver · Rocky Mountain High" /></Panel>
    <Panel label="Charts · finance" className={s.c7}><div className={s.demo}>
      <div className={s.row} style={{ justifyContent: 'space-between' }}><div className={s.stat}><small>Portfolio</small><strong className="mg-num">$24,816.40</strong></div><Badge tone="success">+6.8% this month</Badge></div>
      <LineChart labels={['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr']} series={[{ name: 'Portfolio', data: [18.2, 18.9, 18.4, 19.8, 20.6, 20.1, 21.7, 22.4, 21.9, 23.2, 24.1, 24.8] }, { name: 'Benchmark', tone: 'warm', data: [18.2, 18.5, 18.6, 19.1, 19.4, 19.6, 20.1, 20.3, 20.6, 21, 21.3, 21.6] }]} format={v => `$${v.toFixed(1)}k`} />
      <BarChart labels={['M', 'T', 'W', 'T', 'F', 'S', 'S']} data={[42, 68, 51, 88, 64, 30, 46]} highlight={3} format={v => `$${v}`} height={120} />
      <Code>{`<LineChart labels={months} series={[{ name: 'Portfolio', data }, { name: 'Benchmark', tone: 'warm', data: bench }]} />
<BarChart labels={days} data={spend} highlight={3} />`}</Code>
    </div></Panel>
  </div>
}
