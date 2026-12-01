import { launch, open, ok, label, gotoSpread, finish, ratio } from './qa_common.mjs'
const b = await launch()

async function avgBg(page, sel) {
  const info = await page.evaluate(q=>{const e=document.querySelector(q); if(!e) return null; const r=e.getBoundingClientRect(); return {x:r.left,y:r.top,w:r.width,h:r.height,color:getComputedStyle(e).color}}, sel)
  if (!info) return null
  const x0=Math.max(0,info.x), y0=Math.max(0,info.y), x1=Math.min(1280,info.x+info.w), y1=Math.min(800,info.y+info.h)
  if (!(x1>x0+1 && y1>y0+1)) return {err:'offscreen', info}
  await page.evaluate(q=>{const e=document.querySelector(q); e.__c=e.style.color; e.style.color='transparent'; e.querySelectorAll('*').forEach(c=>{c.__c=c.style.color; c.style.color='transparent'})}, sel)
  const buf = await page.screenshot({clip:{x:x0,y:y0,width:x1-x0,height:y1-y0}})
  await page.evaluate(q=>{const e=document.querySelector(q); e.style.color=e.__c||''; e.querySelectorAll('*').forEach(c=>{c.style.color=c.__c||''})}, sel)
  const avg = await page.evaluate(async b64=>{const img=new Image(); img.src='data:image/png;base64,'+b64; await img.decode(); const c=document.createElement('canvas'); c.width=img.width; c.height=img.height; const x=c.getContext('2d'); x.drawImage(img,0,0); const d=x.getImageData(0,0,c.width,c.height).data; let r=0,g=0,bl=0,n=0; for(let i=0;i<d.length;i+=4){r+=d[i];g+=d[i+1];bl+=d[i+2];n++} return [r/n,g/n,bl/n]}, buf.toString('base64'))
  let m = info.color.match(/[\d.]+/g).map(Number)
  if (info.color.startsWith('color(')) m = m.map((v,i)=> i<3 ? v*255 : v)
  let col=m.slice(0,3)
  if (m.length>3 && m[3]<1) col = col.map((v,i)=>v*m[3]+avg[i]*(1-m[3]))
  return { col, avg }
}

// ---------- 1. Hit-test: tiap kontrol benar-benar bisa diklik (tidak tertutup zona tepi/elemen lain)
async function hitTest(page, tag) {
  const bad = await page.evaluate(()=>{
    const out=[]
    for (const sec of document.querySelectorAll('section.page:not([inert])')) {
      const pr = sec.getBoundingClientRect()
      for (const el of sec.querySelectorAll('button, textarea, input')) {
        if (el.disabled) continue
        const r = el.getBoundingClientRect()
        const x0=Math.max(r.left,pr.left), x1=Math.min(r.right,pr.right), y0=Math.max(r.top,pr.top), y1=Math.min(r.bottom,pr.bottom)
        if (x1<=x0+2 || y1<=y0+2) continue
        const hit = document.elementFromPoint((x0+x1)/2,(y0+y1)/2)
        if (!(hit===el || el.contains(hit))) out.push(sec.dataset.page+':'+(el.className||el.tagName)+' tertutup oleh '+(hit&&hit.className))
      }
    }
    return out
  })
  ok(`Hit-test ${tag}: semua kontrol bisa diklik`, bad.length===0, bad.join(' | '))
}

{
  const { page, logs, server } = await open(b)
  for (let s=0;s<11;s++) { if (s>0) await gotoSpread(page,s,1700); await page.waitForTimeout(1200); await hitTest(page,`desktop spread ${s+1}`) }
  // gambar
  const imgs = await page.evaluate(()=>{ const all=[...document.querySelectorAll('img')]; return {n:all.length, bad:all.filter(i=>!(i.complete&&i.naturalWidth>0)).map(i=>i.src.split('/').pop())} })
  ok('Semua gambar termuat', imgs.bad.length===0 && imgs.n>60, `${imgs.n} gambar, gagal: ${imgs.bad.join(',')}`)
  const dom = await page.evaluate(()=>document.querySelectorAll('*').length)
  ok('Ukuran DOM wajar (< 4000 elemen)', dom<4000, String(dom))
  ok('Tidak memakai localStorage', await page.evaluate(()=>window.localStorage.length===0))
  ok('Console bersih (hit-test desktop)', logs.length===0, logs.join(' | '))
  await page.close(); server.close()
}
{
  const { page, logs, server } = await open(b, {viewport:{width:390,height:844}, touch:true, mobile:true})
  for (let n=0;n<22;n++) { if (n>0) { await page.locator('.pager-btn[aria-label="Halaman berikutnya"]').click(); await page.waitForTimeout(1100) } await page.waitForTimeout(n===21?3800:900); await hitTest(page,`ponsel halaman ${n+1}`)
    const ow = await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth); if(!ow) ok(`Overflow horizontal di ponsel halaman ${n+1}`, false) }
  const small = await page.evaluate(()=>{ const out=[]; for (const sec of document.querySelectorAll('section.page:not([inert])')) for (const el of sec.querySelectorAll('button, textarea')) { const r=el.getBoundingClientRect(); if (r.width<2) continue; if (el.classList.contains('vinyl')||el.classList.contains('life-heart')||el.classList.contains('reply-text')) continue; if (r.height<39.5||r.width<39.5) out.push(sec.dataset.page+':'+el.className+' '+Math.round(r.width)+'x'+Math.round(r.height)) } return out })
  ok('Ponsel: kontrol dalam halaman >= 40px di layar', small.length===0, small.join(' | '))
  ok('Console bersih (ponsel)', logs.length===0, logs.join(' | '))
  await page.close(); server.close()
}

// ---------- 2. Reduced motion
{
  const { page, logs, server } = await open(b, {reduced:true})
  const dur = await page.evaluate(()=>getComputedStyle(document.querySelector('.leaf')).transitionDuration)
  ok('Reduced motion: transisi flip ~0', parseFloat(dur)<0.05, dur)
  await page.locator('.pager-btn[aria-label="Halaman berikutnya"]').click(); await page.waitForTimeout(200)
  ok('Reduced motion: halaman berpindah segera', await page.evaluate(()=>+getComputedStyle(document.querySelector('.leaf')).getPropertyValue('--p')===1))
  const anim = await page.evaluate(()=>{const e=document.querySelector('.cal-note'); return getComputedStyle(e).animationDuration})
  ok('Reduced motion: animasi halaman ~0', parseFloat(anim)<0.05, anim)
  await page.waitForTimeout(600)
  const stats = await page.evaluate(()=>+document.querySelector('.cal-count').textContent)
  ok('Reduced motion: angka langsung final', stats>500, String(stats))
  ok('Console bersih (reduced motion)', logs.length===0, logs.join(' | '))
  await page.close(); server.close()
}

// ---------- 3. Kontras berbasis piksel (halaman -> daftar [nama, selektor, minimum])
const AUDIT = [
  [0, [['Judul sampul (besar)','.cover-title',3],['Tanggal sampul','.cover-date',4.5]]],
  [1, [['Garis "Untuk Awa"','.pou-line',4.5],['Catatan kalender','.cal-note',4.5],['Legenda kalender','.cal-legend',4.5],['Nama hari','.cal-wd',4.5]]],
  [2, [['Angka chapter (besar)','.ch-num',3],['Keterangan ring','.ring-cap',4.5],['Keterangan polaroid','.met-caption',4.5]]],
  [4, [['Surat: lead','.letter-lead',4.5],['Surat: isi (Poppins 300)','.letter-body',4.5],['Surat: tanda tangan','.letter-sign',3]]],
  [5, [['Kamu dan aku: cerita','.youme-story',4.5],['Kamu dan aku: sekarang','.youme-now',4.5],['Catatan strip','.strip-note',4.5]]],
  [6, [['Butir I love','.ilove-item',4.5],['Petunjuk seret','.best-hint',4.5]]],
  [7, [['Kata hati: my life (besar)','.life-w--3',3],['Kata hati: You\'re','.life-w--0',3]]],
  [8, [['Judul lagu (script)','.songs-title',3],['Paragraf lagu','.songtext-p',4.5]]],
  [9, [['Kata kolase: Kamu (besar)','.last-w--kamu',3],['Kata kolase: terakhir (besar)','.last-w--terakhir',3],['Kata kolase: yang (besar)','.last-w--yang',3]]],
  [10, [['Ajakan balasan','.reply-lead',4.5],['Penghitung karakter','.reply-count',4.5],['Teks penutup','.closing-text',4.5],['Keterangan statistik','.stat-cap',4.5],['Angka statistik','.stat-num',3]]],
]
{
  const { page, server } = await open(b)
  await page.route('**/api/wish', r=>r.fulfill({status:200,body:'{}'}))
  for (const [s, items] of AUDIT) {
    await gotoSpread(page,s,1800); await page.waitForTimeout(s===10?7200:4800)
    for (const [name, sel, min] of items) {
      const r = await avgBg(page, sel)
      if (!r || r.err) { ok(`Kontras ${name}: elemen tidak tersampel`, false, JSON.stringify(r)); continue }
      const cr = ratio(r.col, r.avg); ok(`Kontras ${name} >= ${min}:1`, cr>=min, cr.toFixed(2)+':1')
    }
  }
  // chrome kaca
  await gotoSpread(page,0,2300)
  for (const [name, sel, min] of [['Label pager','.pager-label',4.5],['Nama merek kecil','.brand-sub',4.5],['Ikon toolbar','.tool',3]]) {
    const r = await avgBg(page, sel); if(!r||r.err){ ok(`Kontras ${name}: tak tersampel`, false, JSON.stringify(r)); continue }
    const cr=ratio(r.col,r.avg); ok(`Kontras ${name} >= ${min}:1`, cr>=min, cr.toFixed(2)+':1')
  }
  await page.close(); server.close()
}
await b.close(); finish()
