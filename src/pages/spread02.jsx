import { useMemo, useState } from 'react'
import Cut from '../ui/Cut'
import { IconNext, IconPrev } from '../ui/Icons'
import SectionWrap from '../shell/SectionWrap'
import { COPY, COUPLE } from '../content'
import { MONTHS_ID, WEEKDAYS_ID, formatDate, monthMatrix, relationStats } from '../lib/dates'
import { useCountUp } from '../lib/motion'

const D = (ms) => ({ '--d': `${ms}ms` })
const POU_META = { n: 3, tone: 'cream', label: 'Pages of us' }
const CAL_META = { n: 4, tone: 'cream', label: 'Kalender' }

// ---- Bagian 2a: "Pages of us" ----
export function P03() {
  return (
    <SectionWrap page={POU_META} className="surface-paper sheet sheet--pou">
      {() => (
        <div className="pou-inner">
          <div className="stitch-frame" aria-hidden="true" />
          <Cut name="bow" className="pou-bow a-pop" style={D(300)} />
          <div className="pou-body">
            <h2 className="script pou-title">
              <span className="pou-word a-write" style={D(120)}>
                {COPY.pagesOfUs.title[0]}
              </span>
              <span className="pou-word a-write" style={D(360)}>
                {COPY.pagesOfUs.title[1]}
              </span>
            </h2>
            <p className="pou-line a-rise" style={D(560)}>
              <span className="u-line">{COPY.pagesOfUs.line}</span>
            </p>
          </div>
          <Cut name="tulips-cut" className="pou-flower a-rise" style={D(420)} />
        </div>
      )}
    </SectionWrap>
  )
}

// ---- Bagian 2b: kalender interaktif. Hati di 28 April, tanda kecil di 14 Februari. ----
const MIN = { y: 2025, m: 4 }
const MAX = { y: 2027, m: 12 }

function CalendarBody({ active }) {
  const stats = useMemo(() => relationStats(), [])
  const [ym, setYm] = useState({ y: COUPLE.anniversary.y, m: COUPLE.anniversary.m })
  const [swapped, setSwapped] = useState(false)
  const days = useCountUp(stats.total, active, 1500)
  const cells = monthMatrix(ym.y, ym.m)
  const idx = ym.y * 12 + ym.m
  const canPrev = idx > MIN.y * 12 + MIN.m
  const canNext = idx < MAX.y * 12 + MAX.m
  function move(delta) {
    const t = idx + delta - 1
    setYm({ y: Math.floor(t / 12), m: (t % 12) + 1 })
    setSwapped(true)
  }
  const isToday = (d) => d && ym.y === stats.today.y && ym.m === stats.today.m && d === stats.today.d
  const isAnn = (d) => d && ym.m === COUPLE.anniversary.m && d === COUPLE.anniversary.d && ym.y >= COUPLE.anniversary.y
  const isVal = (d) => d && ym.m === COUPLE.valentine.m && d === COUPLE.valentine.d

  return (
    <div className="cal-inner">
      <div className="stitch-band" aria-hidden="true" />
      <div className="cal-head a-rise" style={D(120)}>
        <button type="button" className="cal-nav" onClick={() => move(-1)} disabled={!canPrev} aria-label="Bulan sebelumnya">
          <IconPrev />
        </button>
        <h2 className="script cal-month" aria-live="polite">
          {MONTHS_ID[ym.m - 1]} <span className="cal-year figures">{ym.y}</span>
        </h2>
        <button type="button" className="cal-nav" onClick={() => move(1)} disabled={!canNext} aria-label="Bulan berikutnya">
          <IconNext />
        </button>
      </div>
      <div className={swapped ? 'cal-grid is-swap' : 'cal-grid'} role="grid" aria-label={`Kalender ${MONTHS_ID[ym.m - 1]} ${ym.y}`} key={`${ym.y}-${ym.m}`}>
        {WEEKDAYS_ID.map((w) => (
          <span key={w} className="cal-wd" role="columnheader">
            {w}
          </span>
        ))}
        {cells.map((d, i) => (
          <span
            key={i}
            role="gridcell"
            className={`cal-cell${d ? '' : ' is-empty'}${isToday(d) ? ' is-today' : ''}${isAnn(d) ? ' is-ann' : ''}${isVal(d) ? ' is-val' : ''}`}
            style={{ '--i': i }}
            aria-label={d ? `${d} ${MONTHS_ID[ym.m - 1]}${isAnn(d) ? ', anniversary' : ''}${isVal(d) ? ', Valentine' : ''}${isToday(d) ? ', hari ini' : ''}` : undefined}
          >
            {d ? <span className="cal-num figures">{d}</span> : null}
            {isAnn(d) ? (
              <svg className="cal-heart" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            ) : null}
            {isVal(d) ? <span className="cal-val" aria-hidden="true" /> : null}
          </span>
        ))}
      </div>
      <p className="cal-note a-rise" style={D(520)}>
        <span className="figures cal-count" aria-hidden="true">{days}</span>
        <span className="sr-only">{stats.total}</span> hari sejak {formatDate(COUPLE.anniversary)}
      </p>
      <p className="cal-legend a-rise" style={D(620)} aria-hidden="true">
        <span className="legend-dot legend-dot--ann" /> anniversary <span className="legend-dot legend-dot--val" /> Valentine
      </p>
      <div className="stitch-band" aria-hidden="true" />
    </div>
  )
}

export function P04() {
  return (
    <SectionWrap page={CAL_META} className="surface-paper sheet sheet--cal">
      {(active) => <CalendarBody active={active} />}
    </SectionWrap>
  )
}

export function Ch02() {
  return (
    <div className="duo-grid duo-grid--pou">
      <P03 />
      <P04 />
    </div>
  )
}
