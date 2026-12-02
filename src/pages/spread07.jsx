import { useRef, useState } from 'react'
import Cut from '../ui/Cut'
import Photo from '../ui/Photo'
import Burst from '../ui/Burst'
import SectionWrap from '../shell/SectionWrap'
import { COPY } from '../content'

const D = (ms) => ({ '--d': `${ms}ms` })
const ILOVE_META = { n: 13, tone: 'cream', label: 'I love…' }
const BEST_META = { n: 14, tone: 'cream', label: 'Bagian terbaik' }

// ---- Bagian 7a: "I love…" Sorot/ketuk butir: hati foto berdenyut dan meletup. ----
export function P13() {
  const [hot, setHot] = useState(-1)
  const [burst, setBurst] = useState({ k: 0, i: 0 })
  const ids = ['awa-02', 'awa-04', 'awa-08']

  return (
    <SectionWrap page={ILOVE_META} className="surface-paper sheet sheet--ilove">
      {() => (
        <div className="ilove-inner">
          <div className="ilove-side">
            <h2 className="script ilove-title a-write" style={D(120)}>
              {COPY.iLove.title}
            </h2>
            <div className="ilove-hearts">
              {ids.map((id, i) => (
                <span
                  key={id}
                  className={`ilove-heart ilove-heart--${i} a-pop${hot >= 0 && hot % 3 === i ? ' is-hot' : ''}`}
                  style={D(220 + i * 140)}
                >
                  <Photo id={id} shape="heart" />
                  {burst.k > 0 && burst.i % 3 === i ? <Burst key={burst.k} n={8} radius={64} /> : null}
                </span>
              ))}
            </div>
          </div>

          <ol className="ilove-list">
            {COPY.iLove.items.map((t, i) => (
              <li key={t} className="a-rise" style={{ '--d': `${280 + i * 40}ms` }}>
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
      )}
    </SectionWrap>
  )
}

// ---- Bagian 7b: polaroid yang bisa diseret dan ditumpuk sesuka hati. ----
const SCATTER = [
  { id: 'awa-03', x: 4, y: 10, r: -6 },
  { id: 'awa-09', x: 34, y: 6, r: 5 },
  { id: 'awa-10', x: 60, y: 14, r: -3 },
  { id: 'awa-12', x: 16, y: 48, r: 4 },
  { id: 'awa-13', x: 50, y: 46, r: -5 },
]

function Draggable({ item, index, boardRef }) {
  const ref = useRef(null)
  const st = useRef({ x: 0, y: 0, active: false, sx: 0, sy: 0, ox: 0, oy: 0 })
  const [z, setZ] = useState(0)

  function down(e) {
    const el = ref.current
    if (!el) return
    st.current = {
      ...st.current,
      active: true,
      sx: e.clientX,
      sy: e.clientY,
      ox: st.current.x,
      oy: st.current.y,
    }
    el.setPointerCapture(e.pointerId)
    el.classList.add('is-held')
    setZ((v) => v + 1)
    boardRef.current?.querySelectorAll('.drag-card').forEach((c) => {
      c.style.zIndex = c === el ? '30' : '10'
    })
  }

  function move(e) {
    const s = st.current
    if (!s.active || !ref.current) return
    const board = boardRef.current
    let nx = s.ox + (e.clientX - s.sx)
    let ny = s.oy + (e.clientY - s.sy)
    if (board) {
      const maxX = Math.max(80, board.clientWidth * 0.45)
      const maxY = Math.max(80, board.clientHeight * 0.45)
      nx = Math.max(-maxX, Math.min(maxX, nx))
      ny = Math.max(-maxY, Math.min(maxY, ny))
    }
    s.x = nx
    s.y = ny
    ref.current.style.setProperty('--tx', `${s.x}px`)
    ref.current.style.setProperty('--ty', `${s.y}px`)
  }

  function up() {
    st.current.active = false
    ref.current?.classList.remove('is-held')
  }

  return (
    <div
      ref={ref}
      className="drag-card a-pop"
      style={{
        left: `${item.x}%`,
        top: `${item.y}%`,
        '--r': `${item.r}deg`,
        '--d': `${320 + index * 120}ms`,
        zIndex: 10 + z,
      }}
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
  const boardRef = useRef(null)
  return (
    <SectionWrap page={BEST_META} className="surface-paper sheet sheet--best">
      {() => (
        <div className="best-inner">
          <span className="washi-tape best-tape" aria-hidden="true" />
          <div className="best-head">
            <p className="script best-words" aria-label={COPY.bestPart.words.join(' ')}>
              {COPY.bestPart.words.map((w, i) => (
                <span key={w} className={`best-w best-w--${i} a-write`} style={D(120 + i * 160)} aria-hidden="true">
                  {w}
                </span>
              ))}
            </p>
            <div className="best-meta">
              <Cut name="burst" className="best-burst a-pop" style={D(520)} />
              <p className="best-hint a-rise" style={D(680)}>
                seret foto-fotonya
              </p>
            </div>
          </div>

          <div className="best-board" ref={boardRef}>
            {SCATTER.map((it, i) => (
              <Draggable key={it.id} item={it} index={i} boardRef={boardRef} />
            ))}
          </div>
        </div>
      )}
    </SectionWrap>
  )
}

export function Ch07() {
  return (
    <div className="ch-stack">
      <P13 />
      <P14 />
    </div>
  )
}
