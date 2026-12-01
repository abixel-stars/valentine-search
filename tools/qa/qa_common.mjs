import { launch, newPage, serve } from './lib.mjs'
export { launch, newPage, serve }
export const results = []
export const ok = (name, cond, extra='') => { results.push({name, pass: !!cond, extra}); console.log((cond?'PASS ':'FAIL ')+name+(extra?'  -> '+extra:'')) }
export const label = (page) => page.locator('.pager-label').innerText()
export async function open(b, opts={}, dist='/home/claude/harness2/dist') {
  const { server, url } = serve(dist)
  const ctx = await newPage(b, opts)
  await ctx.page.goto(url); await ctx.page.waitForSelector('.book-area'); await ctx.page.waitForTimeout(1800)
  return { ...ctx, server, url }
}
export async function gotoSpread(page, s, wait=1500) {
  await page.locator('button[aria-label="Daftar halaman"]').click(); await page.waitForTimeout(350)
  await page.locator('.toc-tile').nth(s).click(); await page.waitForTimeout(wait)
}
export function finish() {
  const failed = results.filter(r=>!r.pass)
  console.log(`\nRINGKAS: ${results.length-failed.length}/${results.length} lolos`)
  if (failed.length) { console.log('GAGAL:'); failed.forEach(f=>console.log(' -',f.name,'|',f.extra)) }
}
export const lum = ([r,g,b]) => { const f=v=>{v/=255; return v<=0.03928? v/12.92 : ((v+0.055)/1.055)**2.4}; return 0.2126*f(r)+0.7152*f(g)+0.0722*f(b) }
export const ratio = (a,b) => { const [x,y]=[lum(a),lum(b)].sort((p,q)=>q-p); return (x+0.05)/(y+0.05) }
