import { useEffect, useState } from 'react'
import { Backdrop, Button, HeroTray, Icon3D, IconButton, Panel, ToastProvider, Tooltip, iconNames } from './lib'
import { Foundations } from './site/Foundations'
import { DisplayDocs, InputsDocs, MediaDocs, NavDocs, SurfacesDocs } from './site/ComponentsDocs'
import { Icons3DGallery, LineIconsGrid } from './site/IconsSection'
import { DashboardExample, JournalExample, MobileExample, MusicExample, ShopExample } from './site/Examples'
import { icons3D, photo } from './site/data'
import s from './site/site.module.css'

const sections = [
  { id: 'foundations', label: 'Foundations', icon: 'ui_settings', title: 'Foundations', body: 'Colour, the backdrop recipe, surface tiers, shadows, type, radius, spacing and motion. Everything comes from one tokens.json, which generates CSS variables now and React Native tokens later.' },
  { id: 'inputs', label: 'Inputs', icon: 'music_drumpad', title: 'Inputs', body: 'Raised pills you press into, recessed tracks you slide along. Every control has hover, pressed, focus and disabled states. Use Tab to see the focus rings.' },
  { id: 'surfaces', label: 'Cards', icon: 'creator_instant', title: 'Surfaces & cards', body: 'Photo, journal, empty and list-row cards sit on milky frosted panels, which sit on the dusk gradient.' },
  { id: 'navigation', label: 'Navigation', icon: 'ui_pin', title: 'Navigation & overlays', body: 'Nav bar, mobile tab bar, web sidebar, modal, sheet, toast, tooltip and menu.' },
  { id: 'display', label: 'Display', icon: 'ui_bell', title: 'Display', body: 'Avatars, badges, progress, skeletons, dividers and empty states.' },
  { id: 'media', label: 'Media', icon: 'music_headphones', title: 'Media & charts', body: 'Compact and full players, waveform, a record button, and soft line and bar charts for finance views.' },
  { id: 'icons', label: '3D Icons', icon: 'creator_camera', title: '3D icons', body: `${icons3D.length} miniature scenes across five themes. Every one uses the same camera, upper-left studio light, real materials and muted colour.` },
  { id: 'line-icons', label: 'Line icons', icon: 'ui_search', title: 'Line icons', body: `${iconNames.length} outline glyphs on a 24px grid with a 1.5px stroke, round caps, and currentColor.` },
  { id: 'examples', label: 'Examples', icon: 'fashion_sneaker', title: 'Composed screens', body: 'A mobile travel app, a music player, a finance dashboard and a shop product card, all built only from library parts.' },
] as const

function SectionHead({ icon, title, body }: { icon: string; title: string; body: string }) {
  return <Panel className={s.secHead}><Icon3D name={icon} size={76} className={s.secIcon} /><div><h2>{title}</h2><p>{body}</p></div></Panel>
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => (localStorage.getItem('mg-theme') as any) || (new URLSearchParams(location.search).get('theme') as any) || 'light')
  const [active, setActive] = useState('')
  useEffect(() => { const q = new URLSearchParams(location.search).get('theme'); if (q === 'light' || q === 'dark') setTheme(q) }, [])
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('mg-theme', theme); document.querySelector('meta[name=theme-color]')?.setAttribute('content', theme === 'dark' ? '#07051a' : '#1c0f3a') }, [theme])
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-40% 0px -55% 0px' })
    const onTop = () => { if (window.scrollY < 300) setActive('') }
    window.addEventListener('scroll', onTop, { passive: true })
    sections.forEach(x => { const el = document.getElementById(x.id); if (el) io.observe(el) }); return () => { io.disconnect(); window.removeEventListener("scroll", onTop) }
  }, [])
  return <div className="mg-root" data-theme={theme}>
    <ToastProvider>
      <Backdrop fixed />
      <div className={s.page}>
        <header className={s.top}>
          <a className={s.logo} href="#top"><span className={s.logoMark} />Milkglass UI</a>
          <nav className={s.nav}>{sections.map(x => <a key={x.id} href={`#${x.id}`} className={active === x.id ? s.active : undefined}>{x.label}</a>)}</nav>
          <Tooltip content={theme === 'light' ? 'Night mode' : 'Day mode'}><IconButton icon={theme === 'light' ? 'moon' : 'sun'} label="Toggle theme" size="sm" onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')} /></Tooltip>
        </header>

        <main className={s.wrap} id="top">
          <section className={s.hero}>
            <span className={s.eyebrow}><b>v0.1</b>A soft, tactile design system for apps and sites</span>
            <h1 className={s.h1}>Milky glass, <em>soft light.</em></h1>
            <p className={s.lead}>Frosted acrylic panels, pillowy raised controls and miniature 3D icons, all resting on a grainy dusk gradient. Built in React with platform-neutral tokens, in light and dark.</p>
            <div className={s.heroCtas}><Button size="lg" trailing="arrowUpRight" onClick={() => document.getElementById('inputs')?.scrollIntoView({ behavior: 'smooth' })}>Explore components</Button><Button size="lg" variant="secondary" leading="grid" onClick={() => document.getElementById('icons')?.scrollIntoView({ behavior: 'smooth' })}>3D icons</Button></div>
            <div className={s.heroStage}>
              <HeroTray size="clamp(7.4px, 2.1vw, 17px)" items={[{ kind: 'photo', src: photo('yosemite', '_sq'), alt: 'Yosemite Valley' }, { kind: 'note', text: "I had an incredible time at Yosemite. The waterfalls were absolutely breathtaking, and I can't wait to go back and hike Half Dome with everyone." }, { kind: 'photo', src: photo('forest', '_sq'), alt: 'Forest road' }]} />
            </div>
            <div className={s.heroMeta}><span><strong>46</strong>components</span><span><strong>{icons3D.length}</strong>3D icons</span><span><strong>{iconNames.length}</strong>line icons</span><span><strong>2</strong>themes</span></div>
          </section>

          {sections.map(x => <section key={x.id} id={x.id} className={s.section}>
            <SectionHead icon={x.icon} title={x.title} body={x.body} />
            {x.id === 'foundations' && <Foundations />}
            {x.id === 'inputs' && <InputsDocs />}
            {x.id === 'surfaces' && <SurfacesDocs />}
            {x.id === 'navigation' && <NavDocs />}
            {x.id === 'display' && <DisplayDocs />}
            {x.id === 'media' && <MediaDocs />}
            {x.id === 'icons' && <Icons3DGallery />}
            {x.id === 'line-icons' && <LineIconsGrid />}
            {x.id === 'examples' && <div className={s.grid}>
              <div className={s.c4}><MobileExample /></div>
              <div className={s.c4}><MusicExample /></div>
              <div className={s.c4} style={{ display: 'grid', gap: 16, alignContent: 'start' }}><ShopExample /><Panel label="Journal"><JournalExample /></Panel></div>
              <div className={s.c12}><DashboardExample /></div>
            </div>}
          </section>)}

          <Panel className={s.footer}><span><b style={{ color: 'var(--mg-text-primary)' }}>Milkglass UI</b> · tokens → CSS variables · React + TypeScript</span><span>Built for Freddy · 2026</span></Panel>
        </main>
      </div>
    </ToastProvider>
  </div>
}
