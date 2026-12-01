import { useMemo } from 'react'
import Cut from '../ui/Cut'
import Photo from '../ui/Photo'
import { CUT_META } from '../assets'
import { COPY } from '../content'
import { ordinal, relationStats } from '../lib/dates'
import { useCountUp } from '../lib/motion'

const D = (ms) => ({ '--d': `${ms}ms` })

// ---- Halaman 5: chapter. Chapter ke-N dihitung dari tanggal anniversary. ----
export function P05({ active }) {
  const s = useMemo(() => relationStats(), [])
  const left = useCountUp(s.toNext, active, 1700)
  const C = 2 * Math.PI * 50
  return (
    <div className="pg pg-chapter">
      <p className="script ch-kicker a-write" style={D(150)}>
        {COPY.chapter.kicker}
      </p>
      <p className="script ch-num a-write" style={D(500)} aria-label={`bab ke-${s.chapter}`}>
        {ordinal(s.chapter)}
      </p>
      <p className="script ch-word a-write" style={D(1000)}>
        {COPY.chapter.word}
      </p>
      <Cut name="tulips-cut" className="ch-flower a-rise" style={D(300)} />
      <div className="ch-ring a-pop" style={D(1500)}>
        <svg viewBox="0 0 120 120" className="ring" aria-hidden="true">
          <circle className="ring-track" cx="60" cy="60" r="50" />
          <circle className="ring-fill" cx="60" cy="60" r="50" style={{ '--c': C, '--off': C * (1 - s.progress) }} />
        </svg>
        <p className="ring-text">
          <span className="ring-num figures" aria-hidden="true">{left}</span>
          <span className="sr-only">{s.toNext}</span>
          <span className="ring-cap">hari menuju<br />chapter ke-{s.chapter + 1}</span>
        </p>
      </div>
    </div>
  )
}

// ---- Halaman 6: awal cerita. Kata zigzag tersambung garis yang tergambar. ----
const POS = [
  [44, 215], [128, 135], [206, 225], [292, 140], [356, 230], [416, 146], [446, 238],
]

export function P06() {
  const clip = CUT_META['polaroid-clips']
  const win = clip.windows
  const pts = POS.map(([x, y]) => `${x + 24},${y + 14}`).join(' ')
  return (
    <div className="pg pg-met">
      <svg className="met-line" viewBox="0 0 560 330" aria-hidden="true" focusable="false">
        <polyline points={pts} pathLength="1" />
        {POS.map(([x, y], i) => (
          <circle key={i} cx={x + 24} cy={y + 14} r="3.2" style={{ '--i': i }} />
        ))}
      </svg>
      <h2 className="met-title" aria-label={COPY.met.words.join(' ')}>
        {COPY.met.words.map((w, i) => (
          <span key={w + i} className="script met-word a-pop" style={{ left: POS[i][0], top: POS[i][1], '--d': `${200 + i * 160}ms` }} aria-hidden="true">
            {w}
          </span>
        ))}
      </h2>
      <div className="met-frames a-rise" style={D(900)}>
        {win.map((w, i) => (
          <Photo
            key={i}
            id={i === 0 ? 'awa-02' : 'awa-04'}
            className="met-photo"
            alt={null}
            style={{ left: `${w[0]}%`, top: `${w[1]}%`, width: `${w[2]}%`, height: `${w[3]}%` }}
          />
        ))}
        <Cut name="polaroid-clips" className="met-clips" />
      </div>
      <p className="met-caption a-rise" style={D(1500)}>
        {COPY.met.caption}
      </p>
    </div>
  )
}
