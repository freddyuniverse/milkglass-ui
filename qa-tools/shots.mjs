// viewport screenshots per section (fixed backdrop renders as in a real browser)
import { chromium } from 'playwright-core'
const [,, base, prefix, w, h, scale, theme, extra = '0'] = process.argv
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] })
const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: +scale })
p.on('pageerror', e => console.log('pageerror:', e.message))
await p.addInitScript(t => { localStorage.setItem('mg-theme', t) }, theme)
await p.goto(base, { waitUntil: 'networkidle' })
await p.addStyleTag({ content: 'html{scroll-behavior:auto !important}' })
const H = await p.evaluate(() => document.body.scrollHeight)
for (let y = 0; y < H; y += 600) { await p.evaluate(y => window.scrollTo(0, y), y); await p.waitForTimeout(40) }
const ids = ['top', 'foundations', 'inputs', 'surfaces', 'navigation', 'display', 'media', 'icons', 'line-icons', 'examples']
const ov = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
if (ov > 0) console.log('HORIZONTAL OVERFLOW', ov)
for (const id of ids) {
  const y0 = await p.evaluate(id => id === 'top' ? 0 : document.getElementById(id).getBoundingClientRect().top + scrollY - 70, id)
  const steps = +extra
  for (let k = 0; k <= steps; k++) {
    await p.evaluate(y => window.scrollTo(0, y), y0 + k * (+h - 120)); await p.waitForTimeout(350)
    await p.screenshot({ path: `${prefix}_${id}${k ? '_' + k : ''}.png` })
  }
}
await b.close()
