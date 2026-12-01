import Cut from '../ui/Cut'
import Photo from '../ui/Photo'
import { COPY } from '../content'

const D = (ms) => ({ '--d': `${ms}ms` })

// ---- Halaman 9: kolase foto dengan lajur renda dan kotak-kotak gingham ----
export function P09() {
  return (
    <div className="pg pg-collage">
      <Photo id="awa-03" className="col-photo col-photo--1 a-rise" style={D(150)} />
      <Photo id="awa-07" className="col-photo col-photo--2 a-rise" style={D(450)} />
      <Photo id="awa-11" className="col-photo col-photo--3 a-rise" style={D(750)} />
      <div className="lace-col" aria-hidden="true" />
      <div className="plaid-col" aria-hidden="true" />
      <Cut name="bow" className="col-bow a-pop" style={D(1300)} />
    </div>
  )
}

// ---- Halaman 10: surat. Garis bawah tergambar di kata kunci; tepi kertas sobek. ----
function Underlined({ text, words }) {
  const parts = text.split(/(\s+)/)
  return parts.map((p, i) => {
    const hit = words.find((w) => p.toLowerCase().startsWith(w))
    return hit ? (
      <span key={i} className="u-hand">
        {p}
      </span>
    ) : (
      p
    )
  })
}

export function P10() {
  const L = COPY.letter
  return (
    <div className="pg pg-letter">
      <h2 className="script letter-head a-write" style={D(150)}>
        {L.heading}
      </h2>
      <p className="letter-lead">
        {L.lead.map((line, i) => (
          <span key={line} className="letter-line a-rise" style={D(500 + i * 260)}>
            <Underlined text={line} words={L.underline} />
          </span>
        ))}
      </p>
      <p className="letter-body a-rise" style={D(1500)}>
        {L.body}
      </p>
      <p className="script letter-sign a-write" style={D(2000)}>
        — {L.signoff}
      </p>
      <svg className="torn" viewBox="0 0 560 120" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0 120 V58 L14 52 L30 60 L48 46 L66 58 L84 50 L102 62 L124 48 L146 60 L168 44 L190 56 L212 48 L236 62 L258 50 L282 58 L306 44 L330 60 L352 50 L376 62 L398 46 L420 58 L444 50 L466 62 L490 48 L514 58 L538 46 L560 54 V120 Z" />
      </svg>
      <Cut name="love" className="letter-love a-pop" style={D(2300)} />
    </div>
  )
}
