// usage: node landing.mjs url outPrefix w h scale theme
import { chromium } from 'playwright-core'
const [,, url, out, w, h, scale, theme] = process.argv
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] })
const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: +scale })
p.on('pageerror', e => console.log('pageerror:', e.message))
p.on('console', m => m.type() === 'error' && console.log('console:', m.text()))
await p.addInitScript(t => localStorage.setItem('ps-theme', t), theme)
await p.goto(url, { waitUntil: 'networkidle' })
await p.addStyleTag({ content: 'html{scroll-behavior:auto !important}' })
await p.waitForTimeout(600)
await p.screenshot({ path: `${out}_hero.png` })
const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (ov > 0) console.log('H-OVERFLOW', ov)
// walk the page so reveals + showcase fire, then grab sections as viewport shots
const H = await p.evaluate(() => document.body.scrollHeight)
for (let y = 0; y < H; y += 300) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(60) }
for (const id of ['features', 'how', 'showcase', 'faq', 'waitlist']) {
  await p.evaluate(id => { const el = document.getElementById(id); scrollTo(0, el.getBoundingClientRect().top + scrollY - 80) }, id)
  await p.waitForTimeout(id === 'showcase' ? 2200 : 500)
  await p.screenshot({ path: `${out}_${id}.png` })
}
// full page: grow the viewport to the document so the fixed backdrop spans it
await p.evaluate(() => scrollTo(0, 0))
const full = await p.evaluate(() => document.documentElement.scrollHeight)
await p.setViewportSize({ width: +w, height: full }); await p.waitForTimeout(1500)
await p.screenshot({ path: `${out}_full.png` })
console.log(out, 'full height', full)
await b.close()
