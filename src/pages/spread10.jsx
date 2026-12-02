import Cut from '../ui/Cut'
import Photo from '../ui/Photo'
import SectionWrap from '../shell/SectionWrap'
import { COPY } from '../content'

const D = (ms) => ({ '--d': `${ms}ms` })
const LAST_META_A = { n: 19, tone: 'cherry', label: 'Kamu akan' }
const LAST_META_B = { n: 20, tone: 'cherry', label: 'Jadi yang terakhir' }
const BG_IDS = ['awa-03', 'awa-05', 'awa-09', 'awa-13', 'awa-01', 'awa-06', 'awa-08', 'awa-11']

export function P19() {
  const W = COPY.last.left
  return (
    <SectionWrap page={LAST_META_A} className="glass-part glass-part--a">
      {() => (
        <div className="glass-col">
          <div className="glass-words-a">
            <span className="script last-w last-w--kamu a-write" style={D(140)}>
              {W[0]}
            </span>
            <span className="script last-w last-w--akan a-write" style={D(340)}>
              {W[1]}
            </span>
          </div>
          <div className="glass-polaroids">
            <div className="glass-polaroid-slot glass-polaroid-slot--1">
              <Cut name="clip" className="last-clip a-pop" style={D(560)} />
              <Photo id="awa-10" shape="polaroid" className="last-polaroid last-polaroid--1 a-rise tilt-hover" style={D(420)} />
            </div>
            <Photo id="awa-12" shape="polaroid" className="last-polaroid last-polaroid--2 a-rise tilt-hover" style={D(520)} />
          </div>
        </div>
      )}
    </SectionWrap>
  )
}

export function P20() {
  const W = COPY.last.right
  return (
    <SectionWrap page={LAST_META_B} className="glass-part glass-part--b">
      {() => (
        <div className="glass-col">
          <div className="glass-words-b">
            <span className="script last-w last-w--jadi a-write" style={D(480)}>
              {W[0]}
            </span>
            <span className="script last-w last-w--yang a-write" style={D(640)}>
              {W[1]}
            </span>
            <span className="script last-w last-w--terakhir a-write" style={D(800)}>
              {W[2]}
            </span>
          </div>
          <div className="glass-polaroids glass-polaroids--b">
            <Photo id="awa-02" shape="polaroid" className="last-polaroid last-polaroid--3 a-rise tilt-hover" style={D(580)} />
            <Photo id="awa-04" shape="polaroid" className="last-polaroid last-polaroid--4 a-rise tilt-hover" style={D(680)} />
          </div>
        </div>
      )}
    </SectionWrap>
  )
}

// ---- Bagian 10: kolase kaca panoramik (P19 & P20 menyatu dalam satu kanvas web) ----
export function Ch10() {
  return (
    <div className="surface-cherry sheet sheet--glasscollage">
      <div className="last-bg" aria-hidden="true">
        {BG_IDS.map((id, i) => (
          <Photo key={id} id={id} alt={null} className={`last-tile last-tile--${i}`} />
        ))}
      </div>
      <div className="last-glass" aria-hidden="true">
        <span className="last-streak last-streak--1" />
        <span className="last-streak last-streak--2" />
      </div>
      <div className="glass-panoramic">
        <P19 />
        <P20 />
      </div>
    </div>
  )
}
