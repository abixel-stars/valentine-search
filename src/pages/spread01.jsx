import { useState } from 'react'
import Cut from '../ui/Cut'
import Photo from '../ui/Photo'
import SectionWrap from '../shell/SectionWrap'
import { COPY } from '../content'

const D = (ms) => ({ '--d': `${ms}ms` })
const HERO_META = { n: 1, tone: 'cream', label: 'Sampul' }
const LOVEYOU_META = { n: 2, tone: 'cream', label: 'I love you' }

// ---- Bagian 1a: Hero Sampul. Locket dua hati berayun mengikuti pointer. ----
export function P01() {
  return (
    <SectionWrap page={HERO_META} className="surface-paper sheet sheet--hero">
      {() => (
        <div className="hero-inner">
          <div className="hearts-bg" aria-hidden="true" />
          <div className="hero-copy">
            <p className="script cover-kicker a-write" style={D(100)}>
              {COPY.cover.kicker}
            </p>
            <h1 className="script cover-title a-write" style={D(320)}>
              {COPY.cover.title}
            </h1>
            <p className="cover-date a-rise" style={D(620)}>
              <span className="u-line">28 · 04 · 2025</span>
            </p>
          </div>

          <div className="hero-visual">
            <div className="locket a-drop" style={D(220)}>
              <svg className="locket-chain" viewBox="0 0 40 130" aria-hidden="true" focusable="false">
                <path d="M20 0 C 20 35 20 80 20 130" />
              </svg>
              <span className="locket-bail" aria-hidden="true" />
              <span className="locket-half locket-half--l">
                <Photo id="awa-01" shape="locket" eager />
              </span>
              <span className="locket-half locket-half--r" aria-hidden="true">
                <span className="photo photo--locket">
                  <span className="photo-inner locket-fill">
                    <Cut name="heart" />
                  </span>
                </span>
              </span>
            </div>
          </div>
        </div>
      )}
    </SectionWrap>
  )
}

// ---- Bagian 1b: "I love you." Ketuk di mana saja: hati-hati kecil melayang. ----
export function P02() {
  const [hearts, setHearts] = useState([])
  function spawn(e) {
    if (e.target.closest('button, a')) return
    const r = e.currentTarget.getBoundingClientRect()
    const id = `${Date.now()}-${Math.random()}`
    const h = {
      id,
      x: e.clientX - r.left,
      y: e.clientY - r.top,
      s: 0.75 + Math.random() * 0.75,
      dx: Math.round((Math.random() - 0.5) * 90),
    }
    setHearts((prev) => [...prev.slice(-16), h])
    setTimeout(() => setHearts((prev) => prev.filter((x) => x.id !== id)), 1800)
  }

  return (
    <SectionWrap page={LOVEYOU_META} className="surface-paper sheet sheet--loveyou">
      {() => (
        <div className="loveyou-stage" onClick={spawn}>
          <div className="hearts-bg" aria-hidden="true" />
          <div className="loveyou-center">
            <p className="script loveyou-text a-write" style={D(160)}>
              {COPY.loveYou.script}
            </p>
            <p className="loveyou-sign a-rise" style={D(420)}>
              {COPY.loveYou.signature}
            </p>
            <p className="loveyou-hint a-rise" style={D(640)} aria-hidden="true">
              ketuk area ini
            </p>
          </div>
          <Cut name="love" className="loveyou-sticker a-pop" style={D(520)} />
          {hearts.map((h) => (
            <span
              key={h.id}
              className="float-heart"
              style={{ left: h.x, top: h.y, '--s': h.s, '--dx': `${h.dx}px` }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </span>
          ))}
        </div>
      )}
    </SectionWrap>
  )
}

export function Ch01() {
  return (
    <div className="ch-stack">
      <P01 />
      <P02 />
    </div>
  )
}
