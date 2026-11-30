import { useState } from 'react'
import { LineIcon } from '../lib'
import s from './site.module.css'

const hl = (src: string) => {
  const strs: string[] = []
  let h = src.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"[^"\n]*"|'[^'\n]*'/g, m => { strs.push(m); return `\u0000${strs.length - 1}\u0000` })
  h = h.replace(/(&lt;\/?)([A-Z][A-Za-z0-9.]*)/g, '$1<b class="t">$2</b>').replace(/ ([a-zA-Z]+)=/g, ' <b class="a">$1</b>=')
  return h.replace(/\u0000(\d+)\u0000/g, (_, i) => `<b class="s">${strs[+i]}</b>`)
}

export function Code({ children }: { children: string }) {
  const [open, setOpen] = useState(false); const [copied, setCopied] = useState(false)
  const code = children.trim()
  return <div className={s.code}>
    <div className={s.codeBar}>
      <button className={s.codeToggle} onClick={() => setOpen(!open)} aria-expanded={open}><LineIcon name="chevronDown" size={14} style={{ transform: open ? 'rotate(180deg)' : undefined, transition: 'transform 240ms' }} />{open ? 'Hide code' : 'Show code'}</button>
      {open && <button className={s.codeToggle} onClick={() => { navigator.clipboard?.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 1200) }}><LineIcon name={copied ? 'check' : 'bookmark'} size={14} />{copied ? 'Copied' : 'Copy'}</button>}
    </div>
    {open && <pre><code dangerouslySetInnerHTML={{ __html: hl(code) }} /></pre>}
  </div>
}
