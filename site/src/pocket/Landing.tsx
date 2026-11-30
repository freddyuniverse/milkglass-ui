import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Backdrop, Badge, Button, FannedCardStack, AudioNoteCard, AddSlot, Icon3D, IconButton, LineIcon, Panel, Slider, ToastProvider, Tray, TextField, Tooltip, useToast, Waveform } from '../lib'
import { CaptureScreen, SentPill } from './Screens'
import s from './landing.module.css'

const features = [
  { icon: 'music_microphone', title: 'Capture', body: 'Hum it, tap it, mumble it. One tap and it lands in a fresh Freestyle project.' },
  { icon: 'music_drumpad', title: 'Mix', body: 'Faders, mute and solo on every lane, plus play and scrub. Tweak it on the bus.' },
  { icon: 'music_cassette', title: 'Share', body: 'Bounce a mix and send a link. Your laptop can stay closed.' },
]
const steps = [
  { icon: 'mic', title: 'Record the idea', body: 'Open the app, hit the big button. That’s the whole UI.' },
  { icon: 'send', title: 'Send it to Freestyle', body: 'It becomes a new project with your memo on its own lane.' },
  { icon: 'volume', title: 'Mix it and share it', body: 'Balance it from your phone, or pick it up at the desk.' },
] as const
const faqs = [
  { q: 'Does it work with Freestyle Pro?', a: 'Yes. Sign in with your Freestyle account and your Pro projects show up right away, ready to mix and export.' },
  { q: 'What happens to my hums?', a: 'Each memo becomes a new Freestyle project, or a new lane in one you pick. Nothing gets stuck on your phone.' },
  { q: 'Do I need my laptop nearby?', a: 'Nope. Capture, mixing and sharing all work from the phone. The desk is for when you want to go deep.' },
  { q: 'Is it out yet?', a: 'Not yet. Join the waitlist and you’ll be first in when the beta opens.' },
]

function useTheme() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const q = new URLSearchParams(location.search).get('theme'); if (q === 'light' || q === 'dark') return q
    return (localStorage.getItem('ps-theme') as 'light' | 'dark') || 'light'
  })
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('ps-theme', theme); document.querySelector('meta[name=theme-color]')?.setAttribute('content', theme === 'dark' ? '#07051a' : '#1c0f3a') }, [theme])
  return [theme, setTheme] as const
}

/** Reveal-on-scroll: adds data-in when the element enters the viewport. */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { (e.target as HTMLElement).dataset.in = ''; io.unobserve(e.target) } }), { rootMargin: '0px 0px -8% 0px' })
    els.forEach(el => io.observe(el)); return () => io.disconnect()
  }, [])
}

function AppStorePill() {
  return <a className={s.store} href="#waitlist" aria-label="Coming soon on the App Store. Join the waitlist">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="6.5" y="2.5" width="11" height="19" rx="3" /><path d="M10.5 5.5h3" /><path d="M10 18.5h4" /></svg>
    <span><small>Coming soon on the</small>App Store</span>
  </a>
}

/** Showcase: the tray hands a voice memo to a project. */
function Showcase({ run }: { run: number }) {
  const [phase, setPhase] = useState(0) // 0 idle in tray · 1 sending · 2 landed
  const [vol, setVol] = useState([78, 62, 54])
  const [mute, setMute] = useState([false, false, false]); const [solo, setSolo] = useState([false, false, false])
  const ref = useRef<HTMLDivElement>(null)
  const play = () => { setPhase(0); setTimeout(() => setPhase(1), 450); setTimeout(() => setPhase(2), 1500) }
  useEffect(() => { const el = ref.current; if (!el) return; const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { play(); io.disconnect() } }, { threshold: 0.45 }); io.observe(el); return () => io.disconnect() }, [])
  useEffect(() => { if (run) play() }, [run])
  const lanes = [{ name: 'Voice memo', sub: 'Hum · 0:24', tone: 'warm' as const, isNew: true }, { name: 'Drums', sub: 'Loop · 92 bpm' }, { name: 'Bass', sub: 'Synth · A minor' }]
  return <div ref={ref} className={s.show} data-phase={phase}>
    <div className={s.showTray}>
      <Tray wellClassName={s.showWell}>
        <FannedCardStack items={[{ kind: 'note', text: 'verse: city lights hum low, keep the tempo lazy, let the bass walk' }, { kind: 'custom', node: <div className={s.miniWave}><Waveform bars={12} height={34} barWidth={3} gap={3} seed={3} /><span>0:41</span></div> }]} top={<AudioNoteCard />} className={s.showStack} />
        <AddSlot label="Send memo to project" onAdd={play} />
      </Tray>
      <span className={s.flyer} aria-hidden><Waveform bars={7} height={18} barWidth={2.5} gap={2.5} seed={5} /></span>
    </div>
    <div className={s.arrow} aria-hidden><LineIcon name="chevronRight" size={20} /></div>
    <Panel padding="none" className={s.project}>
      <div className={s.projHead}><div><p className={s.appKicker}>Freestyle project</p><h3>Night Drive</h3></div><div className={s.transport}><IconButton icon="prev" label="Back" size="sm" variant="tertiary" /><IconButton icon={phase === 2 ? 'pause' : 'play'} label="Play" variant="primary" /></div></div>
      <div className={s.lanes}>
        {lanes.map((l, i) => <div key={l.name} className={`${s.lane} ${l.isNew ? s.laneNew : ''}`} style={{ ['--d' as string]: `${i * 90}ms` }}>
          <div className={s.laneName}><strong>{l.name}{l.isNew && <Badge tone="warm">New</Badge>}</strong><span>{l.sub}</span></div>
          <Slider value={vol[i]} onChange={v => setVol(x => x.map((y, k) => k === i ? v : y))} label={`${l.name} volume`} className={s.fader} />
          <div className={s.ms}>
            <button aria-pressed={mute[i]} className={mute[i] ? s.on : undefined} onClick={() => setMute(x => x.map((y, k) => k === i ? !y : y))}>M</button>
            <button aria-pressed={solo[i]} className={solo[i] ? `${s.on} ${s.solo}` : undefined} onClick={() => setSolo(x => x.map((y, k) => k === i ? !y : y))}>S</button>
          </div>
        </div>)}
      </div>
    </Panel>
  </div>
}

function Waitlist() {
  const toast = useToast(); const [email, setEmail] = useState(''); const [err, setErr] = useState(''); const [done, setDone] = useState(false)
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) { setErr('That email looks a little off'); return }
    setErr(''); setDone(true); toast({ title: 'You’re on the list', body: 'We’ll email you when the beta opens.', icon: 'check' })
  }
  return <Panel as="section" className={s.wait} id="waitlist" data-reveal>
    <Icon3D name="music_headphones" size={112} className={s.waitIcon} />
    <h2>Get it first.</h2>
    <p>One email when the beta opens. No newsletters, promise.</p>
    {done ? <div className={s.waitDone}><LineIcon name="check" size={18} strokeWidth={2} /> You’re in. See you soon.</div> :
      <form className={s.waitForm} onSubmit={submit} noValidate>
        <TextField type="email" placeholder="you@studio.com" leading="mail" aria-label="Email address" value={email} onChange={e => { setEmail(e.target.value); if (err) setErr('') }} error={err || undefined} className={s.waitField} autoComplete="email" />
        <Button type="submit" size="lg">Join the waitlist</Button>
      </form>}
  </Panel>
}

function Faq() {
  const [open, setOpen] = useState(0)
  return <div className={s.faq}>{faqs.map((f, i) => <div key={f.q} className={`${s.faqItem} ${open === i ? s.faqOpen : ''}`}>
    <button className={s.faqQ} aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>{f.q}<span className={s.faqChev}><LineIcon name="chevronDown" size={16} /></span></button>
    <div className={s.faqA}><div><p>{f.a}</p></div></div>
  </div>)}</div>
}

export default function Landing() {
  const [theme, setTheme] = useTheme(); const [run, setRun] = useState(0)
  useReveal()
  const watch = () => { document.getElementById('showcase')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(() => setRun(r => r + 1), 650) }
  return <div className="mg-root" data-theme={theme}>
    <ToastProvider>
      <Backdrop fixed />
      <div className={s.page}>
        <header className={s.nav}>
          <a href="#top" className={s.logo}><span className={s.logoMark} />Pocket Studio</a>
          <nav className={s.links}><a href="#features">Features</a><a href="#how">How it works</a><a href="#faq">FAQ</a></nav>
          <div className={s.navR}>
            <Tooltip content={theme === 'light' ? 'Night mode' : 'Day mode'}><IconButton icon={theme === 'light' ? 'moon' : 'sun'} label="Toggle theme" size="sm" onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')} /></Tooltip>
            <Button size="sm" onClick={() => document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}>Join waitlist</Button>
          </div>
        </header>

        <main id="top">
          <section className={s.hero}>
            <div className={s.heroCopy}>
              <span className={s.eyebrow}><i />For Freestyle</span>
              <h1>Catch the idea<br />before it’s gone.</h1>
              <p>Hum it, mix it, send it to your studio. Freestyle, now in your pocket.</p>
              <div className={s.ctas}><AppStorePill /><Button size="lg" variant="secondary" leading="play" onClick={watch}>Watch it work</Button></div>
            </div>
            <div className={s.heroPhone}>
              <div className={s.halo} aria-hidden />
              <CaptureScreen />
              <SentPill />
            </div>
          </section>

          <section id="features" className={s.section}>
            <div className={s.features}>{features.map((f, i) => <Panel key={f.title} className={s.feature} data-reveal style={{ ['--d' as string]: `${i * 80}ms` }}>
              <Icon3D name={f.icon} size={128} className={s.featIcon} />
              <h3>{f.title}</h3><p>{f.body}</p>
            </Panel>)}</div>
          </section>

          <section id="how" className={s.section}>
            <Panel className={s.how} data-reveal>
              <div className={s.head}><p className={s.kicker}>How it works</p><h2>Three taps, start to share.</h2></div>
              <ol className={s.steps}>{steps.map((st, i) => <li key={st.title} className={s.step}>
                <span className={s.stepNum}><LineIcon name={st.icon} size={20} /><b>{i + 1}</b></span>
                <div><h3>{st.title}</h3><p>{st.body}</p></div>
              </li>)}</ol>
            </Panel>
          </section>

          <section id="showcase" className={s.section}>
            <Panel className={s.showPanel} data-reveal>
              <div className={s.head}><p className={s.kicker}>The good bit</p><h2>Memo in, project out.</h2><p className={s.headSub}>Tap the plus. Your hum drops onto its own lane, ready to mix.</p></div>
              <Showcase run={run} />
            </Panel>
          </section>

          <section id="faq" className={s.section}>
            <Panel className={s.faqPanel} data-reveal>
              <div className={s.head}><p className={s.kicker}>FAQ</p><h2>Good questions.</h2></div>
              <Faq />
            </Panel>
          </section>

          <section className={s.section}><Waitlist /></section>
        </main>

        <footer className={s.foot}>
          <a href="#top" className={s.logo}><span className={s.logoMark} />Pocket Studio</a>
          <span>A pocket companion for Freestyle. Built with <a href="../">Milkglass UI</a>.</span>
          <span>© 2026</span>
        </footer>
      </div>
    </ToastProvider>
  </div>
}
