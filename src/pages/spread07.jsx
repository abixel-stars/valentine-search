import { useRef, useState } from 'react'
import Cut from '../ui/Cut'
import Photo from '../ui/Photo'
import Burst from '../ui/Burst'
import { COPY } from '../content'

const D = (ms) => ({ '--d': `${ms}ms` })

// ---- Halaman 13: "I love…" Sorot butir daftar: hati foto yang bersangkutan berdenyut. ----
export function P13() {
  const [hot, setHot] = useState(-1)
  const [burst, setBurst] = useState({ k: 0, i: 0 })
  const ids = ['awa-02', 'awa-04', 'awa-08']
  return (
    <div className="pg pg-ilove">
      <h2 className="script ilove-title a-write" style={D(150)}>
        {COPY.iLove.title}
      </h2>
      <div className="ilove-hearts">
        {ids.map((id, i) => (
          <span key={id} className={`ilove-heart ilove-heart--${i} a-pop${hot % 3 === i ? ' is-hot' : ''}`} style={D(400 + i * 220)}>
            <Photo id={id} shape="heart" />
            {burst.k > 0 && burst.i % 3 === i ? <Burst key={burst.k} n={8} radius={64} /> : null}
          </span>
        ))}
      </div>
      <ol className="ilove-list" data-no-flip>
        {COPY.iLove.items.map((t, i) => (
          <li key={t} className="a-rise" style={{ '--d': `${700 + i * 40}ms` }}>
            <button
              type="button"
              className={`ilove-item${hot === i ? ' is-on' : ''}`}
              onMouseEnter={() => setHot(i)}
              onFocus={() => setHot(i)}
              onClick={() => {
                setHot(i)
                setBurst((b) => ({ k: b.k + 1, i }))
              }}
            >
              <span className="ilove-no figures">{i + 1}.</span> {t}
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}

// ---- Halaman 14: polaroid yang bisa diseret dan ditumpuk sesuka hati. ----
const SCATTER = [
  { id: 'awa-03', x: 34, y: 360, r: -6, w: 196 },
  { id: 'awa-09', x: 336, y: 36, r: 5, w: 172 },
  { id: 'awa-10', x: 306, y: 330, r: -3, w: 206 },
  { id: 'awa-12', x: 40, y: 560, r: 4, w: 180 },
  { id: 'awa-13', x: 320, y: 570, r: -5, w: 180 },
]

function Draggable({ item, index }) {
  const ref = useRef(null)
  const st = useRef({ x: 0, y: 0, active: false, sx: 0, sy: 0, ox: 0, oy: 0 })
  const [z, setZ] = useState(0)
  function down(e) {
    const el = ref.current
    const r = el.parentElement.getBoundingClientRect()
    st.current = { ...st.current, active: true, sx: e.clientX, sy: e.clientY, ox: st.current.x, oy: st.current.y, k: r.width / 560 }
    el.setPointerCapture(e.pointerId)
    el.classList.add('is-held')
    setZ((v) => v + 1)
    document.querySelectorAll('.drag-card').forEach((c) => {
      c.style.zIndex = c === el ? '30' : '10'
    })
  }
  function move(e) {
    const s = st.current
    if (!s.active) return
    s.x = s.ox + (e.clientX - s.sx) / s.k
    s.y = s.oy + (e.clientY - s.sy) / s.k
    ref.current.style.setProperty('--tx', `${s.x}px`)
    ref.current.style.setProperty('--ty', `${s.y}px`)
  }
  function up() {
    st.current.active = false
    ref.current.classList.remove('is-held')
  }
  return (
    <div
      ref={ref}
      className="drag-card a-pop"
      data-no-flip
      style={{ left: item.x, top: item.y, width: item.w, '--r': `${item.r}deg`, '--d': `${600 + index * 180}ms`, zIndex: 10 + z }}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
    >
      <Photo id={item.id} shape="polaroid" />
    </div>
  )
}

export function P14() {
  return (
    <div className="pg pg-best">
      <p className="script best-words" aria-label={COPY.bestPart.words.join(' ')}>
        {COPY.bestPart.words.map((w, i) => (
          <span key={w} className={`best-w best-w--${i} a-write`} style={D(150 + i * 300)} aria-hidden="true">
            {w}
          </span>
        ))}
      </p>
      {SCATTER.map((it, i) => (
        <Draggable key={it.id} item={it} index={i} />
      ))}
      <Cut name="burst" className="best-burst a-pop" style={D(1200)} />
      <p className="best-hint a-rise" style={D(2200)} aria-hidden="true">
        seret foto-fotonya
      </p>
    </div>
  )
}
