import { useMemo } from 'react'
import Cut from '../ui/Cut'
import Photo from '../ui/Photo'
import SectionWrap from '../shell/SectionWrap'
import { CUT_META } from '../assets'
import { COPY } from '../content'
import { ordinal, relationStats } from '../lib/dates'
import { useCountUp } from '../lib/motion'

const D = (ms) => ({ '--d': `${ms}ms` })
const CH_META = { n: 5, tone: 'cherry', label: 'Chapter' }
const MET_META = { n: 6, tone: 'cream', label: 'Awal cerita' }

function ChapterBody({ active }) {
  const s = useMemo(() => relationStats(), [])
  const left = useCountUp(s.toNext, active, 1500)
  const C = 2 * Math.PI * 50

  return (
    <div className="ch-inner">
      <div className="ch-heading">
        <p className="script ch-kicker a-write" style={D(120)}>
          {COPY.chapter.kicker}
        </p>
        <p className="script ch-num a-write" style={D(280)} aria-label={`bab ke-${s.chapter}`}>
          {ordinal(s.chapter)}
        </p>
        <p className="script ch-word a-write" style={D(480)}>
          {COPY.chapter.word}
        </p>
      </div>
      <div className="ch-bottom">
        <Cut name="tulips-cut" className="ch-flower a-rise" style={D(320)} />
        <div className="ch-ring a-pop" style={D(620)}>
          <svg viewBox="0 0 120 120" className="ring" aria-hidden="true">
            <circle className="ring-track" cx="60" cy="60" r="50" />
            <circle className="ring-fill" cx="60" cy="60" r="50" style={{ '--c': C, '--off': C * (1 - s.progress) }} />
          </svg>
          <p className="ring-text">
            <span className="ring-num figures" aria-hidden="true">{left}</span>
            <span className="sr-only">{s.toNext}</span>
            <span className="ring-cap">
              hari menuju
              <br />
              chapter ke-{s.chapter + 1}
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}

// ---- Bagian 3a: chapter. ----
export function P05() {
  return (
    <SectionWrap page={CH_META} className="surface-cherry sheet sheet--chapter">
      {(active) => <ChapterBody active={active} />}
    </SectionWrap>
  )
}

// ---- Bagian 3b: awal cerita. Kata zigzag tersambung garis yang tergambar. ----
const POS = [
  [58, 178],
  [136, 78],
  [212, 182],
  [294, 82],
  [364, 186],
  [430, 88],
  [486, 192],
]

export function P06() {
  const clip = CUT_META['polaroid-clips']
  const win = clip.windows
  const pts = POS.map(([x, y]) => `${x},${y}`).join(' ')

  return (
    <SectionWrap page={MET_META} className="surface-paper sheet sheet--met">
      {() => (
        <div className="met-inner">
          <span className="washi-tape washi-tape--cream met-tape" aria-hidden="true" />
          <div className="met-constellation">
            <svg className="met-line" viewBox="0 0 560 250" aria-hidden="true" focusable="false">
              <polyline points={pts} pathLength="1" />
              {POS.map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="3.6" style={{ '--i': i }} />
              ))}
            </svg>
            <h2 className="met-title" aria-label={COPY.met.words.join(' ')}>
              {COPY.met.words.map((w, i) => (
                <span
                  key={w + i}
                  className="script met-word a-pop"
                  style={{
                    left: `${(POS[i][0] / 560) * 100}%`,
                    top: `${(POS[i][1] / 250) * 100}%`,
                    '--d': `${160 + i * 110}ms`,
                  }}
                  aria-hidden="true"
                >
                  {w}
                </span>
              ))}
            </h2>
          </div>
          <div className="met-frames a-rise" style={D(520)}>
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
          <p className="met-caption a-rise" style={D(720)}>
            {COPY.met.caption}
          </p>
        </div>
      )}
    </SectionWrap>
  )
}

export function Ch03() {
  return (
    <div className="duo-grid">
      <P05 />
      <P06 />
    </div>
  )
}
