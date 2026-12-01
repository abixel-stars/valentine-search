import { createRequire } from 'module'
const require = createRequire('/opt/npm-tools/node_modules/')
export const { chromium } = require('playwright')
import http from 'http'; import fs from 'fs'; import path from 'path'
const mime = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.png':'image/png', '.jpg':'image/jpeg', '.webp':'image/webp', '.woff':'font/woff' }
export function serve(dist) {
  const server = http.createServer((req,res)=>{
    let p = decodeURIComponent(req.url.split('?')[0]); if (p==='/') p='/index.html'
    if (p.startsWith('/api/')) { res.writeHead(404); return res.end('no') }
    const f = path.join(dist,p); if (!fs.existsSync(f)) { res.writeHead(404); return res.end('nf') }
    res.writeHead(200,{'content-type':mime[path.extname(f)]||'application/octet-stream'}); fs.createReadStream(f).pipe(res)
  }).listen(0)
  return { server, url: `http://127.0.0.1:${server.address().port}/` }
}
export async function launch() {
  return chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args:['--no-sandbox'] })
}
export async function newPage(browser, opts={}) {
  const ctx = await browser.newContext({ viewport: opts.viewport || {width:1280,height:800}, reducedMotion: opts.reduced?'reduce':'no-preference', hasTouch: !!opts.touch, isMobile: !!opts.mobile })
  const page = await ctx.newPage(); const logs=[]
  page.on('console', m => { if (['error','warning'].includes(m.type())) logs.push(m.type()+': '+m.text()) })
  page.on('pageerror', e => logs.push('pageerror: '+e.message))
  return { page, logs, ctx }
}
