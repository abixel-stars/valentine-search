import Cut from '../ui/Cut'
import Photo from '../ui/Photo'
import { COPY } from '../content'

const D = (ms) => ({ '--d': `${ms}ms` })

// Kolase foto di-blur di belakang lembar kaca palsu (blur dari salinan foto, bukan
// backdrop-filter, karena backdrop-filter tidak andal di dalam lembar 3D yang berputar).
function Glassy({ ids, children, side }) {
  return (
    <div className={`pg pg-last pg-last--${side}`}>
      <div className="last-bg" aria-hidden="true">
        {ids.map((id, i) => (
          <Photo key={id} id={id} alt={null} className={`last-tile last-tile--${i}`} />
        ))}
      </div>
      <div className="last-glass" aria-hidden="true">
        <span className="last-streak last-streak--1" />
        <span className="last-streak last-streak--2" />
      </div>
      {children}
    </div>
  )
}

// ---- Halaman 19 dan 20: spread kolase kaca dengan kalimat tersebar ----
export function P19() {
  const W = COPY.last.left
  return (
    <Glassy side="a" ids={['awa-03', 'awa-05', 'awa-09', 'awa-13']}>
      <span className="script last-w last-w--kamu a-write" style={D(300)}>
        {W[0]}
      </span>
      <span className="script last-w last-w--akan a-write" style={D(900)}>
        {W[1]}
      </span>
      <Photo id="awa-10" shape="polaroid" className="last-polaroid last-polaroid--1 a-rise tilt-hover" style={D(1200)} />
      <Photo id="awa-12" shape="polaroid" className="last-polaroid last-polaroid--2 a-rise tilt-hover" style={D(1500)} />
      <Cut name="clip" className="last-clip last-clip--1 a-pop" style={D(1700)} />
    </Glassy>
  )
}

export function P20() {
  const W = COPY.last.right
  return (
    <Glassy side="b" ids={['awa-01', 'awa-06', 'awa-08', 'awa-11']}>
      <span className="script last-w last-w--jadi a-write" style={D(1200)}>
        {W[0]}
      </span>
      <span className="script last-w last-w--yang a-write" style={D(1700)}>
        {W[1]}
      </span>
      <span className="script last-w last-w--terakhir a-write" style={D(2300)}>
        {W[2]}
      </span>
      <Photo id="awa-02" shape="polaroid" className="last-polaroid last-polaroid--3 a-rise tilt-hover" style={D(1500)} />
      <Photo id="awa-04" shape="polaroid" className="last-polaroid last-polaroid--4 a-rise tilt-hover" style={D(1800)} />
    </Glassy>
  )
}
