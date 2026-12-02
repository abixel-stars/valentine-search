import Cut from '../ui/Cut'
import Photo from '../ui/Photo'
import SectionWrap from '../shell/SectionWrap'
import { COPY } from '../content'

const D = (ms) => ({ '--d': `${ms}ms` })
const COL_META = { n: 9, tone: 'cream', label: 'Kolase foto' }
const LET_META = { n: 10, tone: 'cherry', label: 'Surat anniversary' }

// ---- Bagian 5a: kolase foto dengan lajur renda dan kotak-kotak gingham ----
export function P09() {
  return (
    <SectionWrap page={COL_META} className="surface-paper sheet sheet--collage">
      {() => (
        <div className="col-inner">
          <div className="col-photos">
            <Photo id="awa-03" className="col-photo col-photo--1 a-rise" style={D(120)} />
            <Photo id="awa-07" className="col-photo col-photo--2 a-rise" style={D(280)} />
            <Photo id="awa-11" className="col-photo col-photo--3 a-rise" style={D(440)} />
          </div>
          <div className="col-ribbons" aria-hidden="true">
            <div className="lace-col" />
            <div className="plaid-col" />
          </div>
          <Cut name="bow" className="col-bow a-pop" style={D(540)} />
        </div>
      )}
    </SectionWrap>
  )
}

// ---- Bagian 5b: surat. Garis bawah tergambar di kata kunci; tepi kertas sobek. ----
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
    <SectionWrap page={LET_META} className="surface-cherry sheet sheet--letter">
      {() => (
        <div className="letter-inner">
          <div className="letter-content">
            <h2 className="script letter-head a-write" style={D(120)}>
              {L.heading}
            </h2>
            <p className="letter-lead">
              {L.lead.map((line, i) => (
                <span key={line} className="letter-line a-rise" style={D(280 + i * 160)}>
                  <Underlined text={line} words={L.underline} />
                </span>
              ))}
            </p>
            <p className="letter-body a-rise" style={D(680)}>
              {L.body}
            </p>
            <div className="letter-footer">
              <p className="script letter-sign a-write" style={D(840)}>
                — {L.signoff}
              </p>
              <Cut name="love" className="letter-love a-pop" style={D(920)} />
            </div>
          </div>
          <svg className="torn" viewBox="0 0 560 90" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path d="M0 90 V42 L14 36 L30 44 L48 30 L66 42 L84 34 L102 46 L124 32 L146 44 L168 28 L190 40 L212 32 L236 46 L258 34 L282 42 L306 28 L330 44 L352 34 L376 46 L398 30 L420 42 L444 34 L466 46 L490 32 L514 42 L538 30 L560 38 V90 Z" />
          </svg>
        </div>
      )}
    </SectionWrap>
  )
}

export function Ch05() {
  return (
    <div className="duo-grid">
      <P09 />
      <P10 />
    </div>
  )
}
