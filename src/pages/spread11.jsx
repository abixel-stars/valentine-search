import { useEffect, useMemo, useRef, useState } from 'react'
import Cut from '../ui/Cut'
import SectionWrap from '../shell/SectionWrap'
import { COPY, COUPLE } from '../content'
import { formatDate, relationStats } from '../lib/dates'
import { useCountUp } from '../lib/motion'

const D = (ms) => ({ '--d': `${ms}ms` })
const MAX_CHARS = 1000
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const REPLY_META = { n: 21, tone: 'cream', label: 'Giliranmu' }
const CLOSING_META = { n: 22, tone: 'cherry', label: 'Happy Anniversary' }

// Pengiriman berjalan di latar; UI tidak menunggu hasilnya. Tiap percobaan dibatasi
// 12 detik agar jaringan macet tidak mengunci tombol kirim. Maks 3 percobaan, 422 dan
// 429 tidak diulang, kegagalan tidak pernah ditampilkan ke Awa.
async function postWish(message) {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 12000)
    try {
      const res = await fetch('/api/wish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
        signal: controller.signal,
      })
      if (res.ok || res.status === 422 || res.status === 429) return
    } catch {
      // gagal jaringan atau habis waktu: coba lagi diam-diam
    } finally {
      clearTimeout(timer)
    }
    if (attempt < 2) await wait(600)
  }
}

// ---- Bagian 11a: "Giliranmu" (balasan untuk Abi, terkirim lewat /api/wish) ----
export function P21() {
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const sendingRef = useRef(false)
  const trimmed = message.trim()
  const canSend = trimmed.length > 0 && trimmed.length <= MAX_CHARS && !sending
  const R = COPY.reply

  function onSubmit(e) {
    e.preventDefault()
    if (!canSend || sendingRef.current) return
    sendingRef.current = true
    setSending(true)
    postWish(trimmed)
      .catch(() => {})
      .finally(() => {
        sendingRef.current = false
        setSending(false)
      })
    setMessage('')
    setSent(true)
  }

  return (
    <SectionWrap page={REPLY_META} className="surface-paper sheet sheet--reply">
      {() => (
        <div className="reply-inner">
          <div className="reply-head">
            <h2 className="script reply-title a-write" style={D(120)}>
              {R.title}
            </h2>
            <Cut name="dove" className={sent ? 'reply-dove reply-dove--fly' : 'reply-dove'} />
          </div>
          <p className="reply-lead a-rise" style={D(260)}>
            {R.lead}
          </p>
          <form className="reply-form a-rise" style={D(420)} onSubmit={onSubmit}>
            <label className="sr-only" htmlFor="reply-text">
              Harapanmu
            </label>
            <textarea
              id="reply-text"
              className="reply-text"
              value={message}
              maxLength={MAX_CHARS}
              rows={8}
              placeholder={R.placeholder}
              onChange={(e) => {
                setMessage(e.target.value)
                setSent(false)
              }}
            />
            <div className="reply-meter" aria-hidden="true">
              <span className="reply-meter-fill" style={{ '--fill': Math.min(1, message.length / MAX_CHARS) }} />
            </div>
            <div className="reply-row">
              <button type="submit" className="paper-btn paper-btn--solid" disabled={!canSend}>
                {R.send}
              </button>
              <span className="reply-count figures" aria-hidden="true">
                {message.length}/{MAX_CHARS}
              </span>
            </div>
            <p className="form-status" aria-live="polite">
              {sent ? R.sent : ''}
            </p>
          </form>
        </div>
      )}
    </SectionWrap>
  )
}

// ---- Bagian 11b: penutup. Hujan hati sekali per sesi di dalam bagian. ----
const RAIN_KEY = 'closing-rain'
const rainSeen = () => {
  try {
    return window.sessionStorage.getItem(RAIN_KEY) === '1'
  } catch {
    return false
  }
}

function ClosingBody({ active, goTo }) {
  const s = useMemo(() => relationStats(), [])
  const together = useCountUp(s.total, active, 1600)
  const val = useCountUp(s.toValentine, active, 1600)
  const [rain, setRain] = useState(false)

  useEffect(() => {
    if (active && !rainSeen()) {
      try {
        window.sessionStorage.setItem(RAIN_KEY, '1')
      } catch {
        // tidak tersedia: hujan tetap sekali per muat
      }
      setRain(true)
      const t = setTimeout(() => setRain(false), 6500)
      return () => clearTimeout(t)
    }
    return undefined
  }, [active])

  const C = COPY.closing
  return (
    <div className="closing-inner">
      <div className="closing-head">
        <p className="script closing-script a-write" style={D(140)}>
          {C.script}
        </p>
        <div className="closing-to-row">
          <p className="script closing-to a-write" style={D(360)}>
            {C.to}
          </p>
          <Cut name="dove" className="closing-dove a-pop" style={D(480)} />
        </div>
      </div>

      <p className="closing-text a-rise" style={D(580)}>
        {C.text}
      </p>

      <ul className="closing-stats">
        <li className="stat a-pop" style={D(680)}>
          <span className="stat-num figures" aria-hidden="true">{together}</span>
          <span className="sr-only">{s.total}</span>
          <span className="stat-cap">hari sejak {formatDate(COUPLE.anniversary)}</span>
        </li>
        <li className="stat a-pop" style={D(780)}>
          <span className="stat-num figures" aria-hidden="true">{val}</span>
          <span className="sr-only">{s.toValentine}</span>
          <span className="stat-cap">{s.toValentine === 0 ? 'hari ini Valentine' : 'hari lagi ke 14 Februari'}</span>
        </li>
      </ul>

      <div className="closing-actions">
        <button type="button" className="paper-btn paper-btn--light a-pop" style={D(880)} onClick={() => goTo(0)}>
          {C.again}
        </button>
      </div>

      {rain ? (
        <span className="rain" aria-hidden="true">
          {Array.from({ length: 18 }, (_, i) => (
            <span key={i} className="rain-heart" style={{ '--i': i }} />
          ))}
        </span>
      ) : null}
    </div>
  )
}

export function P22({ goTo }) {
  return (
    <SectionWrap page={CLOSING_META} className="surface-cherry sheet sheet--closing">
      {(active) => <ClosingBody active={active} goTo={goTo} />}
    </SectionWrap>
  )
}

export function Ch11({ ctx }) {
  return (
    <div className="duo-grid">
      <P21 />
      <P22 goTo={ctx.goTo} />
    </div>
  )
}
