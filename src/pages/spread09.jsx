import { useEffect, useRef, useState } from 'react'
import Cut from '../ui/Cut'
import { COPY } from '../content'

const D = (ms) => ({ '--d': `${ms}ms` })

// Status putar dibagi dua halaman lewat event sederhana (keduanya ada di spread yang sama).
const EVT = 'valentine:vinyl'

function useVinyl() {
  const [on, setOn] = useState(false)
  const audioRef = useRef(null)
  useEffect(() => {
    const h = (e) => setOn(!!e.detail)
    window.addEventListener(EVT, h)
    return () => window.removeEventListener(EVT, h)
  }, [])
  function toggle() {
    const next = !on
    window.dispatchEvent(new CustomEvent(EVT, { detail: next }))
    const a = document.getElementById('vinyl-audio')
    if (a) {
      if (next) a.play().catch(() => {})
      else a.pause()
    }
  }
  return { on, toggle, audioRef }
}

// ---- Halaman 17: piringan hitam besar terpotong di tepi, daftar lagu bergaris jurnal ----
export function P17({ active }) {
  const { on, toggle } = useVinyl()
  const slots = Math.max(COPY.songs.slots, COPY.songs.list.length)
  return (
    <div className="pg pg-songs">
      <h2 className="script songs-title a-write" style={D(150)}>
        {COPY.songs.title}
      </h2>
      <button type="button" className={`vinyl a-spin${on ? ' is-spinning' : ''}`} data-no-flip onClick={toggle} aria-pressed={on} aria-label={on ? 'Hentikan piringan' : 'Putar piringan'} style={D(300)}>
        <span className="vinyl-disc" aria-hidden="true">
          <span className="vinyl-label">
            <span className="vinyl-label-text">Abi &amp; Awa</span>
            <span className="vinyl-hole" />
          </span>
        </span>
      </button>
      <span className={`tonearm${on ? ' is-on' : ''}`} aria-hidden="true" />
      <ol className="songs-list">
        {Array.from({ length: slots }, (_, i) => {
          const s = COPY.songs.list[i]
          return (
            <li key={i} className="a-rise" style={{ '--d': `${900 + i * 160}ms` }}>
              <span className="script songs-no">{i + 1}.</span>
              {s ? (
                <span className="songs-name">
                  {s.title}
                  {s.artist ? <small> · {s.artist}</small> : null}
                </span>
              ) : (
                <span className="songs-blank" aria-hidden="true" />
              )}
            </li>
          )
        })}
      </ol>
      {COPY.songs.list[0] && COPY.songs.list[0].src ? <audio id="vinyl-audio" src={COPY.songs.list[0].src} preload="none" loop /> : null}
    </div>
  )
}

// ---- Halaman 18: paragraf tentang lagu; tombol putar yang sama dengan piringan ----
export function P18() {
  const { on, toggle } = useVinyl()
  return (
    <div className="pg pg-songtext">
      <Cut name="birds-a" className="songtext-birds a-rise" style={D(300)} />
      <p className="songtext-p a-rise" style={D(500)}>
        {COPY.songs.paragraph}
      </p>
      <button type="button" className="paper-btn a-pop" style={D(1100)} data-no-flip onClick={toggle} aria-pressed={on}>
        {on ? 'Hentikan piringan' : 'Putar piringan'}
      </button>
      <Cut name="leica" className="songtext-cam a-rise" style={D(800)} />
    </div>
  )
}
