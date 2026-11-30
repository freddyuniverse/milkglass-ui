import { chromium } from 'playwright-core'
const [,, url, out, w = '1440', h = '900', scale = '1', full = '1', theme = 'light', sel = ''] = process.argv
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'] })
const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: +scale })
p.on('console', m => m.type() === 'error' && console.log('console:', m.text()))
p.on('pageerror', e => console.log('pageerror:', e.message))
await p.addInitScript(t => localStorage.setItem('mg-theme', t), theme)
await p.goto(url, { waitUntil: 'networkidle' })
await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)) } window.scrollTo(0, 0) })
await p.waitForTimeout(900)
if (sel) { const el = await p.$(sel); await el.scrollIntoViewIfNeeded(); await p.waitForTimeout(500); await el.screenshot({ path: out }) }
else await p.screenshot({ path: out, fullPage: full === '1' })
await b.close()
