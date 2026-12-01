import { useState } from 'react'
import Photo from '../ui/Photo'
import Burst from '../ui/Burst'
import { COPY } from '../content'

const D = (ms) => ({ '--d': `${ms}ms` })

// ---- Halaman 15: halaman gelap dengan tiga foto berbingkai putih dan pita hati ----
export function P15() {
  return (
    <div className="pg pg-dark">
      <div className="hearts-bg hearts-bg--light" aria-hidden="true" />
      <div className="dark-strip">
        <Photo id="awa-13" className="dark-photo a-rise" style={D(200)} />
        <Photo id="awa-11" className="dark-photo a-rise" style={D(500)} />
        <Photo id="awa-10" className="dark-photo a-rise" style={D(800)} />
      </div>
      <div className="dark-hearts" aria-hidden="true">
        <span className="dh dh--1 a-pop" style={D(1100)} />
        <span className="dh dh--2 a-pop" style={D(1250)} />
        <span className="dh dh--3 a-pop" style={D(1400)} />
      </div>
    </div>
  )
}

// ---- Halaman 16: "You're the love of my life." Hati foto besar yang berdenyut. ----
export function P16() {
  const [n, setN] = useState(0)
  const W = COPY.loveOfLife.words
  return (
    <div className="pg pg-life">
      {W.map((w, i) => (
        <span key={w} className={`script life-w life-w--${i} a-write`} style={D(200 + i * 380)}>
          {w}
        </span>
      ))}
      <button type="button" className="life-heart a-pop" style={D(500)} data-no-flip onClick={() => setN((v) => v + 1)} aria-label="Foto Awa berbentuk hati. Ketuk untuk hati-hati kecil.">
        <Photo id="awa-07" shape="heart" alt={null} />
        {n > 0 ? <Burst key={n} n={14} radius={150} /> : null}
      </button>
    </div>
  )
}
