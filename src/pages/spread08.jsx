import { useState } from 'react'
import Photo from '../ui/Photo'
import Burst from '../ui/Burst'
import SectionWrap from '../shell/SectionWrap'
import { COPY } from '../content'

const D = (ms) => ({ '--d': `${ms}ms` })
const DARK_META = { n: 15, tone: 'dark', label: 'Tiga foto' }
const LIFE_META = { n: 16, tone: 'cherry', label: 'Cinta dalam hidupku' }

// ---- Bagian 8a: galeri gelap dengan tiga foto berbingkai putih dan aksen hati ----
export function P15() {
  return (
    <SectionWrap page={DARK_META} className="surface-dark sheet sheet--dark">
      {() => (
        <div className="dark-inner">
          <div className="hearts-bg hearts-bg--light" aria-hidden="true" />
          <div className="dark-strip">
            <Photo id="awa-13" className="dark-photo dark-photo--1 a-rise" style={D(140)} />
            <Photo id="awa-11" className="dark-photo dark-photo--2 a-rise" style={D(280)} />
            <Photo id="awa-10" className="dark-photo dark-photo--3 a-rise" style={D(420)} />
          </div>
          <div className="dark-hearts" aria-hidden="true">
            <span className="dh dh--1 a-pop" style={D(520)} />
            <span className="dh dh--2 a-pop" style={D(620)} />
            <span className="dh dh--3 a-pop" style={D(720)} />
          </div>
        </div>
      )}
    </SectionWrap>
  )
}

// ---- Bagian 8b: "You're the love of my life." Hati foto besar yang berdenyut. ----
export function P16() {
  const [n, setN] = useState(0)
  const W = COPY.loveOfLife.words
  return (
    <SectionWrap page={LIFE_META} className="surface-cherry sheet sheet--life">
      {() => (
        <div className="life-inner">
          <div className="life-top" aria-hidden="true">
            <span className="script life-w life-w--0 a-write" style={D(120)}>
              {W[0]}
            </span>
            <span className="script life-w life-w--1 a-write" style={D(280)}>
              {W[1]}
            </span>
          </div>

          <button
            type="button"
            className="life-heart a-pop"
            style={D(320)}
            onClick={() => setN((v) => v + 1)}
            aria-label={`${W.join(' ')} Foto Awa berbentuk hati. Ketuk untuk hati-hati kecil.`}
          >
            <Photo id="awa-07" shape="heart" alt={null} />
            {n > 0 ? <Burst key={n} n={14} radius={140} /> : null}
          </button>

          <div className="life-bottom" aria-hidden="true">
            <span className="script life-w life-w--2 a-write" style={D(460)}>
              {W[2]}
            </span>
            <span className="script life-w life-w--3 a-write" style={D(620)}>
              {W[3]}
            </span>
          </div>
        </div>
      )}
    </SectionWrap>
  )
}

export function Ch08() {
  return (
    <div className="duo-grid">
      <P15 />
      <P16 />
    </div>
  )
}
