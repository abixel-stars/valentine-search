import { launch, open, ok, label, gotoSpread, finish } from './qa_common.mjs'
const b = await launch()
const now = new Date(); const Y=now.getFullYear(), M=now.getMonth()+1, Dd=now.getDate()
const dn = (y,m,d)=>Math.floor(Date.UTC(y,m-1,d)/86400000)
const total = dn(Y,M,Dd)-dn(2025,4,28)
const lastYear = (M<4||(M===4&&Dd<28))?Y-1:Y
const chapter = lastYear-2025+1
const ordinal = n => { const r=n%100; if(r>=11&&r<=13) return n+'th'; return n+({1:'st',2:'nd',3:'rd'}[n%10]||'th') }
const toNext = dn(lastYear+1,4,28)-dn(Y,M,Dd)
{
  const { page, logs, server } = await open(b)
  // ---- spread 2: kalender
  await gotoSpread(page,1,1800); await page.waitForTimeout(2600)
  const cells = await page.evaluate(()=>[...document.querySelectorAll('.cal-cell')].map(c=>c.textContent.trim()))
  ok('Kalender April 2025: tanggal 1 jatuh di Selasa (sel ke-3)', cells.indexOf('1')===2 && cells.filter(Boolean).length===30, `idx=${cells.indexOf('1')}`)
  ok('Hati di tanggal 28 (anniversary)', await page.evaluate(()=>{const c=document.querySelector('.cal-cell.is-ann'); return c && c.textContent.trim()==='28' && !!c.querySelector('.cal-heart')}))
  ok('Judul bulan April 2025, sebelumnya nonaktif', (await page.locator('.cal-month').innerText()).replace(/\s+/g,' ').includes('April 2025') && await page.locator('.cal-nav[aria-label="Bulan sebelumnya"]').isDisabled())
  await page.locator('.cal-nav[aria-label="Bulan berikutnya"]').click(); await page.waitForTimeout(300)
  ok('Bulan berikutnya -> Mei 2025', (await page.locator('.cal-month').innerText()).includes('Mei'))
  for (let i=0;i<9;i++){ await page.locator('.cal-nav[aria-label="Bulan berikutnya"]').click(); await page.waitForTimeout(60) }
  await page.waitForTimeout(300)
  ok('Februari 2026 menandai Valentine di tanggal 14', (await page.locator('.cal-month').innerText()).includes('Februari') && await page.evaluate(()=>{const c=document.querySelector('.cal-cell.is-val'); return c && c.textContent.trim()==='14'}))
  const shown = await page.evaluate(()=>({n:+document.querySelector('.cal-count').textContent, sr:+document.querySelector('.cal-note .sr-only').textContent}))
  ok('Penghitung kalender = hari sejak 28-04-2025', shown.sr===total && shown.n===total, `${shown.n}/${shown.sr} vs ${total}`)
  // ---- spread 3
  await gotoSpread(page,2,1800); await page.waitForTimeout(3200)
  ok(`Chapter dihitung dari tanggal: ${ordinal(chapter)}`, (await page.locator('.ch-num').innerText())===ordinal(chapter), await page.locator('.ch-num').innerText())
  const ring = await page.evaluate(()=>({n:+document.querySelector('.ring-num').textContent, sr:+document.querySelector('.ch-ring .sr-only').textContent, off:getComputedStyle(document.querySelector('.ring-fill')).strokeDashoffset}))
  ok('Ring: hari menuju chapter berikutnya benar + isi tergambar', ring.sr===toNext && ring.n===toNext && parseFloat(ring.off)<314, JSON.stringify(ring))
  ok('Awal cerita: 7 kata zigzag tersebar (bukan menumpuk), garis, 2 foto di jendela', await page.evaluate(()=>{const w=[...document.querySelectorAll('.met-word')].map(e=>{const r=e.getBoundingClientRect(); return [Math.round(r.left),Math.round(r.top)]}); const uniq=new Set(w.map(x=>x.join(','))).size; return w.length===7 && uniq===7 && !!document.querySelector('.met-line polyline') && document.querySelectorAll('.met-photo').length===2}))
  // ---- spread 4
  await gotoSpread(page,3,1800)
  ok('Profil: huruf potong "abi" dan "awa", tanpa kolom kosong', await page.locator('[role=img][aria-label="abi"]').count()===1 && await page.locator('[role=img][aria-label="awa"]').count()===1 && await page.locator('.prof-fields').count()===0)
  // ---- spread 5
  await gotoSpread(page,4,1800); await page.waitForTimeout(2800)
  const tops = await page.evaluate(()=>[...document.querySelectorAll('.col-photo')].map(e=>Math.round(e.getBoundingClientRect().top)))
  ok('Kolase: 3 foto bertumpuk rapi (jarak antar foto wajar)', tops.length===3 && tops[1]-tops[0]>150 && tops[2]-tops[1]>150, tops.join(','))
  ok('Surat: 3 kata bergaris bawah', await page.locator('.u-hand').count()===3)
  // ---- spread 6
  await gotoSpread(page,5,1800); await page.waitForTimeout(3000)
  await page.locator('.youme-eq').click(); await page.waitForTimeout(200)
  ok('Tanda sama dengan: 12 hati meledak', await page.locator('.youme-eq .burst-heart').count()===12)
  const strip = await page.evaluate(()=>{const img=document.querySelector('.strip-img').getBoundingClientRect(); return [...document.querySelectorAll('.strip-photo')].map(p=>{const r=p.getBoundingClientRect(); return r.left>=img.left && r.right<=img.right && r.top>=img.top && r.bottom<=img.bottom})})
  ok('Photostrip: 3 foto Awa berada di dalam bingkai strip', strip.length===3 && strip.every(Boolean), JSON.stringify(strip))
  // ---- spread 7
  await gotoSpread(page,6,1800); await page.waitForTimeout(3000)
  ok('Daftar I love: 10 butir', await page.locator('.ilove-item').count()===10)
  await page.locator('.ilove-item').nth(2).hover(); await page.waitForTimeout(250)
  ok('Sorot butir 3 -> hati foto ke-3 berdenyut', await page.locator('.ilove-heart--2.is-hot').count()===1)
  await page.locator('.ilove-item').nth(4).click(); await page.waitForTimeout(150)
  ok('Klik butir -> hati meledak (8)', await page.locator('.ilove-heart .burst-heart').count()===8)
  const card = page.locator('.drag-card').first(); const b0 = await card.boundingBox()
  await page.mouse.move(b0.x+b0.width/2, b0.y+b0.height/2); await page.mouse.down(); await page.mouse.move(b0.x+b0.width/2+90, b0.y+b0.height/2+40,{steps:8}); await page.mouse.up(); await page.waitForTimeout(200)
  const b1 = await card.boundingBox()
  ok('Polaroid bisa diseret (bergeser ~90,40) tanpa membalik halaman', Math.abs((b1.x-b0.x)-90)<10 && Math.abs((b1.y-b0.y)-40)<10 && (await label(page))==='13–14 / 22', `dx=${Math.round(b1.x-b0.x)} dy=${Math.round(b1.y-b0.y)} ${await label(page)}`)
  // ---- spread 8
  await gotoSpread(page,7,1800); await page.waitForTimeout(2800)
  await page.locator('.life-heart').click(); await page.waitForTimeout(200)
  ok('Hati foto besar: 14 hati meledak', await page.locator('.life-heart .burst-heart').count()===14)
  // ---- spread 9
  await gotoSpread(page,8,1800); await page.waitForTimeout(3600)
  const vb = await page.locator('.vinyl').boundingBox(); await page.mouse.click(vb.x+vb.width*0.8, vb.y+vb.height*0.5); await page.waitForTimeout(300)
  ok('Piringan berputar + tonearm turun + tombol halaman 18 sinkron', await page.evaluate(()=>document.querySelector('.vinyl').classList.contains('is-spinning') && document.querySelector('.vinyl').getAttribute('aria-pressed')==='true' && document.querySelector('.tonearm').classList.contains('is-on') && document.querySelector('.pg-songtext .paper-btn').textContent.trim()==='Hentikan piringan'))
  await page.locator('.pg-songtext .paper-btn').click(); await page.waitForTimeout(200)
  ok('Tombol halaman 18 menghentikan piringan', await page.evaluate(()=>!document.querySelector('.vinyl').classList.contains('is-spinning') && document.querySelector('.vinyl').getAttribute('aria-pressed')==='false'))
  ok('Lagu belum diisi: 5 baris bernomor tanpa teks karangan', await page.locator('.songs-list li').count()===5 && await page.locator('.songs-name').count()===0)
  // ---- spread 10
  await gotoSpread(page,9,1800); ok('Kolase kaca: 5 kata tersebar', await page.locator('.last-w').count()===5)
  // ---- spread 11
  let posts=[]; await page.route('**/api/wish', async r => { posts.push(r.request().postData()); await r.fulfill({status:200,contentType:'application/json',body:'{"ok":true}'}) })
  await gotoSpread(page,10,1800); await page.waitForTimeout(800)
  ok('Hujan hati muncul sekali saat penutup pertama kali dibuka', await page.locator('.rain-heart').count()===18)
  await page.waitForTimeout(3500)
  await page.fill('#reply-text','Semoga kita sehat selalu'); await page.waitForTimeout(250)
  ok('Meter karakter naik', await page.evaluate(()=>{const m=getComputedStyle(document.querySelector('.reply-meter-fill')).transform.match(/matrix\(([^,]+)/); return m && +m[1]>0}))
  await page.locator('.reply-form button[type=submit]').dblclick(); await page.waitForTimeout(500)
  ok('Balasan: konfirmasi + 1 POST + kolom kosong + merpati terbang', (await page.locator('.reply-form .form-status').innerText()).includes('terkirim') && posts.length===1 && JSON.parse(posts[0]).message==='Semoga kita sehat selalu' && (await page.inputValue('#reply-text'))==='' && await page.locator('.reply-dove--fly').count()===1, `POST=${posts.length}`)
  const st = await page.evaluate(()=>({a:+document.querySelector('.stat-num').textContent, sr:+document.querySelector('.stat .sr-only').textContent}))
  ok('Penutup: hari sejak anniversary benar', st.sr===total && st.a===total, JSON.stringify(st))
  await page.locator('.pg-closing .paper-btn').click(); await page.waitForTimeout(2600)
  ok('"Baca dari awal" kembali ke sampul', (await label(page))==='1–2 / 22', await label(page))
  await gotoSpread(page,10,1800); await page.waitForTimeout(800)
  ok('Hujan hati TIDAK main lagi di sesi yang sama', await page.locator('.rain-heart').count()===0)
  ok('Console bersih (interaksi halaman)', logs.length===0, logs.join(' | '))
  await page.close(); server.close()
}
// ---- balasan: gagal jaringan dan jaringan macet (jam palsu)
{
  const { page, server } = await open(b)
  let n=0; await page.route('**/api/wish', r => { n++; r.abort() })
  await gotoSpread(page,10,1800); await page.waitForTimeout(500)
  await page.fill('#reply-text','tes gagal jaringan'); await page.locator('.reply-form button[type=submit]').click(); await page.waitForTimeout(2300)
  const txt = await page.locator('.reply-form .form-status').innerText()
  ok('Balasan gagal jaringan: tetap konfirmasi, tanpa pesan gagal, maks 3 percobaan', txt.includes('terkirim') && !/gagal|error/i.test(await page.locator('.pg-reply').innerText()) && n===3, `${txt} / ${n}`)
  await page.close(); server.close()
}
{
  const { server, url } = (await import('./lib.mjs')).serve('/home/claude/harness2/dist')
  const ctx = await b.newContext({viewport:{width:1280,height:800}}); const page = await ctx.newPage(); await page.clock.install(); await page.goto(url)
  await page.waitForSelector('.book-area'); await page.clock.runFor(2500)
  let n=0; await page.route('**/api/wish', ()=>{ n++ })
  await page.locator('button[aria-label="Daftar halaman"]').click(); await page.clock.runFor(400); await page.locator('.toc-tile').nth(10).click(); await page.clock.runFor(2200); await page.waitForTimeout(100)
  await page.fill('#reply-text','pesan macet'); await page.locator('.reply-form button[type=submit]').click(); await page.fill('#reply-text','pesan kedua')
  const locked = await page.locator('.reply-form button[type=submit]').isDisabled()
  for (let i=0;i<8;i++){ await page.clock.runFor(7000); await page.waitForTimeout(200) }
  const freed = !(await page.locator('.reply-form button[type=submit]').isDisabled())
  ok('Balasan: terkunci saat kirim, lepas setelah timeout (3 percobaan)', locked && freed && n===3, `terkunci=${locked}, lepas=${freed}, percobaan=${n}`)
  await ctx.close(); server.close()
}
await b.close(); finish()
