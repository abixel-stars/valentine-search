import { useEffect, useState } from 'react'
import Cut from '../ui/Cut'
import SectionWrap from '../shell/SectionWrap'
import { COPY } from '../content'

const D = (ms) => ({ '--d': `${ms}ms` })
const EVT = 'valentine:vinyl'
const SONGS_META = { n: 17, tone: 'cream', label: 'Lagu-lagu kita' }
const TEXT_META = { n: 18, tone: 'cream', label: 'Tentang lagu' }

function useVinyl() {
  const [on, setOn] = useState(false)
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
  return { on, toggle }
}

// ---- Bagian 9a: piringan hitam + daftar lagu bergaris jurnal ----
export function P17() {
  const { on, toggle } = useVinyl()
  const slots = Math.max(COPY.songs.slots, COPY.songs.list.length)

  return (
    <SectionWrap page={SONGS_META} className="surface-paper sheet sheet--songs">
      {() => (
        <div className="songs-inner">
          <h2 className="script songs-title a-write" style={D(120)}>
            {COPY.songs.title}
          </h2>
          <div className="songs-stage">
            <div className="turntable">
              <button
                type="button"
                className={`vinyl a-spin${on ? ' is-spinning' : ''}`}
                onClick={toggle}
                aria-pressed={on}
                aria-label={on ? 'Hentikan piringan' : 'Putar piringan'}
                style={D(240)}
              >
                <span className="vinyl-disc" aria-hidden="true">
                  <span className="vinyl-label">
                    <span className="vinyl-label-text">Abi &amp; Awa</span>
                    <span className="vinyl-hole" />
                  </span>
                </span>
              </button>
              <span className={`tonearm${on ? ' is-on' : ''}`} aria-hidden="true" />
            </div>

            <ol className="songs-list">
              {Array.from({ length: slots }, (_, i) => {
                const s = COPY.songs.list[i]
                return (
                  <li key={i} className="a-rise" style={{ '--d': `${320 + i * 90}ms` }}>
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
          </div>
          {COPY.songs.list[0] && COPY.songs.list[0].src ? (
            <audio id="vinyl-audio" src={COPY.songs.list[0].src} preload="none" loop />
          ) : null}
        </div>
      )}
    </SectionWrap>
  )
}

// ---- Bagian 9b: paragraf tentang lagu; tombol putar yang sama dengan piringan ----
export function P18() {
  const { on, toggle } = useVinyl()
  return (
    <SectionWrap page={TEXT_META} className="surface-paper sheet sheet--songtext">
      {() => (
        <div className="songtext-inner">
          <Cut name="birds-a" className="songtext-birds a-rise" style={D(180)} />
          <p className="songtext-p a-rise" style={D(320)}>
            {COPY.songs.paragraph}
          </p>
          <div className="songtext-actions">
            <button type="button" className="paper-btn a-pop" style={D(520)} onClick={toggle} aria-pressed={on}>
              {on ? 'Hentikan piringan' : 'Putar piringan'}
            </button>
          </div>
          <Cut name="leica" className="songtext-cam a-rise" style={D(480)} />
        </div>
      )}
    </SectionWrap>
  )
}

export function Ch09() {
  return (
    <div className="duo-grid duo-grid--songs">
      <P17 />
      <P18 />
    </div>
  )
}
