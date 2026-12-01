import { useState } from 'react'
import Cut from '../ui/Cut'
import Photo from '../ui/Photo'
import Burst from '../ui/Burst'
import { CUT_META } from '../assets'
import { COPY } from '../content'

const D = (ms) => ({ '--d': `${ms}ms` })

// ---- Halaman 11: "Kamu dan aku". Foto + hati = LOVE. Ketuk tanda sama dengan. ----
export function P11() {
  const [n, setN] = useState(0)
  const Y = COPY.youAndMe
  const cam = CUT_META.canon
  return (
    <div className="pg pg-youme">
      <p className="youme-top a-rise" style={D(150)}>
        {Y.top}
      </p>
      <Photo id="awa-05" shape="circle" className="youme-dot a-pop" style={D(400)} />
      <p className="youme-story a-rise" style={D(700)}>
        {Y.story}
      </p>
      <div className="youme-chain">
        <Photo id="awa-08" shape="circle" className="youme-c youme-c--a a-pop tilt-hover" style={D(1000)} />
        <span className="youme-op a-pop" style={D(1150)} aria-hidden="true">+</span>
        <span className="youme-c youme-c--b a-pop tilt-hover" style={D(1300)} aria-hidden="true">
          <Cut name="heart" />
        </span>
        <button type="button" className="youme-eq a-pop" style={D(1450)} data-no-flip onClick={() => setN((v) => v + 1)} aria-label="Hasilnya: kita">
          =
          {n > 0 ? <Burst key={n} n={12} radius={70} /> : null}
        </button>
        <span className="youme-c youme-c--c a-pop tilt-hover" style={D(1600)} aria-hidden="true">
          <Cut name="love" />
        </span>
      </div>
      <p className="youme-now a-rise" style={D(1900)}>
        {Y.now}
      </p>
      <p className="script youme-end a-write" style={D(2200)}>
        {Y.end}
      </p>
      <div className="youme-cam a-rise tilt-hover" style={{ ...D(2500), aspectRatio: `${cam.w} / ${cam.h}` }}>
        {cam.windows.slice(0, 1).map((w, i) => (
          <Photo key={i} id="awa-09" alt={null} className="youme-cam-photo" style={{ left: `${w[0]}%`, top: `${w[1]}%`, width: `${w[2]}%`, height: `${w[3]}%` }} />
        ))}
        <Cut name="canon" className="youme-cam-img" alt="Kamera digital compact dengan foto Awa di layarnya" />
      </div>
    </div>
  )
}

// ---- Halaman 12: photostrip merah di dalam sleeve plastik (kaca palsu). ----
export function P12() {
  const strip = CUT_META['strip-red']
  const ids = ['awa-04', 'awa-06', 'awa-01']
  return (
    <div className="pg pg-strip">
      <h2 className="script strip-title a-write" style={D(150)}>
        {COPY.frames.title}
      </h2>
      <div className="sleeve a-rise tilt-hover" style={D(400)}>
        <div className="sleeve-label" aria-hidden="true">
          <span className="barcode" />
          <span className="sleeve-label-text figures">ABI × AWA · 28.04.25</span>
        </div>
        <div className="strip-wrap" style={{ aspectRatio: `${strip.w} / ${strip.h}` }}>
          {strip.windows.map((w, i) => (
            <Photo
              key={i}
              id={ids[i]}
              alt={null}
              className="strip-photo a-pop"
              style={{ left: `${w[0]}%`, top: `${w[1]}%`, width: `${w[2]}%`, height: `${w[3]}%`, '--d': `${900 + i * 260}ms` }}
            />
          ))}
          <Cut name="strip-red" className="strip-img" alt="Photostrip merah dengan tiga foto Awa" />
          <span className="strip-date figures" aria-hidden="true">
            28 · 04 · 2025
          </span>
        </div>
        <span className="sleeve-glare" aria-hidden="true" />
      </div>
      <Cut name="clip" className="strip-clip a-pop" style={D(700)} />
      <p className="strip-note a-rise" style={D(1700)}>
        {COPY.frames.note}
      </p>
    </div>
  )
}
