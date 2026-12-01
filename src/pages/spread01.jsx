import { useState } from 'react'
import Cut from '../ui/Cut'
import Photo from '../ui/Photo'
import Burst from '../ui/Burst'
import { COPY } from '../content'

const D = (ms) => ({ '--d': `${ms}ms` })

// ---- Halaman 1: sampul. Locket dua hati berayun mengikuti pointer. ----
export function P01() {
  return (
    <div className="pg pg-cover">
      <div className="hearts-bg" aria-hidden="true" />
      <p className="script cover-kicker a-write" style={D(150)}>
        {COPY.cover.kicker}
      </p>
      <div className="locket a-drop" style={D(350)}>
        <svg className="locket-chain" viewBox="0 0 40 150" aria-hidden="true" focusable="false">
          <path d="M20 0 C 20 40 20 90 20 150" />
        </svg>
        <span className="locket-bail" aria-hidden="true" />
        <span className="locket-half locket-half--l">
          <Photo id="awa-01" shape="locket" />
        </span>
        <span className="locket-half locket-half--r" aria-hidden="true">
          <span className="photo photo--locket">
            <span className="photo-inner locket-fill">
              <Cut name="heart" />
            </span>
          </span>
        </span>
      </div>
      <h1 className="script cover-title a-write" style={D(1100)}>
        {COPY.cover.title}
      </h1>
      <p className="cover-date a-rise" style={D(1800)}>
        <span className="u-line">28 · 04 · 2025</span>
      </p>
    </div>
  )
}

// ---- Halaman 2: "I love you." Ketuk di mana saja: hati-hati kecil melayang. ----
export function P02() {
  const [hearts, setHearts] = useState([])
  function spawn(e) {
    if (e.target.closest('button')) return
    // klik yang menutup seretan membalik halaman tidak boleh memunculkan hati
    if (e.target.closest('.stage')?.classList.contains('just-dragged')) return
    const r = e.currentTarget.getBoundingClientRect()
    const k = r.width / 560
    const id = `${Date.now()}-${Math.random()}`
    const h = { id, x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k, s: 0.7 + Math.random() * 0.8, dx: Math.round((Math.random() - 0.5) * 80) }
    setHearts((prev) => [...prev.slice(-14), h])
    setTimeout(() => setHearts((prev) => prev.filter((x) => x.id !== id)), 1800)
  }
  return (
    <div className="pg pg-loveyou" onClick={spawn}>
      <div className="hearts-bg" aria-hidden="true" />
      <p className="script loveyou-text a-write" style={D(250)}>
        {COPY.loveYou.script}
      </p>
      <p className="loveyou-sign a-rise" style={D(1300)}>
        {COPY.loveYou.signature}
      </p>
      <Cut name="love" className="loveyou-sticker a-pop" style={D(1700)} />
      <p className="loveyou-hint a-rise" style={D(2300)} aria-hidden="true">
        ketuk halaman ini
      </p>
      {hearts.map((h) => (
        <span key={h.id} className="float-heart" style={{ left: h.x, top: h.y, '--s': h.s, '--dx': `${h.dx}px` }} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </span>
      ))}
    </div>
  )
}
