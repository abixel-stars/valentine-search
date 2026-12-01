import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { PAGES } from '../pages'
import PageShell from './PageShell'
import Toolbar from './Toolbar'
import Pager from './Pager'
import Toc from './Toc'
import { IconNext, IconPrev } from '../ui/Icons'
import { prefersReducedMotion, usePointerVars } from '../lib/motion'

// Satuan desain halaman: 560 x 790 (rasio ~5:7 seperti referensi). Seluruh isi halaman
// ditulis dalam satuan ini lalu diskalakan dengan transform, sehingga tata letak tetap
// sama persis di layar apa pun.
export const PW = 560
export const PH = 790
const N = PAGES.length
const LAST_LEAF = N / 2 // spread: daun 0..10 (11 daun, daun 10 tidak pernah dibalik)
const FLIP_MS = 900
const ZOOM = 1.75
const TONES = PAGES.map((p) => p.tone)

const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

function pickMode(w, h) {
  const spread = Math.min((w - 24) / (2 * PW), (h - 150) / PH)
  return spread >= 0.58 ? 'spread' : 'single'
}

function scaleFor(mode, w, h) {
  const bw = mode === 'spread' ? 2 * PW : PW
  return Math.max(0.2, Math.min((w - (mode === 'spread' ? 48 : 16)) / bw, (h - 150) / PH))
}

// z-index daun yang sudah menetap: yang belum dibalik bertumpuk dari indeks kecil
// (paling atas) ke besar; yang sudah dibalik bertumpuk dari kecil (bawah) ke besar (atas).
const settledZ = (i, flipped) => (flipped ? i + 1 : N + 10 - i)

export default function Book() {
  const stageRef = useRef(null)
  const leafEls = useRef([])
  const timers = useRef({})
  const prevFlipped = useRef(null)
  const dragRef = useRef(null)
  const justDragged = useRef(false)

  const [size, setSize] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }))
  const mode = pickMode(size.w, size.h)
  const scale = scaleFor(mode, size.w, size.h)
  const [cur, setCur] = useState(0)
  const pos = mode === 'spread' ? cur - (cur % 2) : cur
  const [visible, setVisible] = useState(0)
  const vis = mode === 'spread' ? visible - (visible % 2) : visible
  const [tocOpen, setTocOpen] = useState(false)
  const [zoom, setZoom] = useState(false)
  const [fullscreen, setFullscreen] = useState(false)
  const [hint, setHint] = useState(true)
  const canFullscreen = typeof document !== 'undefined' && !!document.documentElement.requestFullscreen

  const step = mode === 'spread' ? 2 : 1
  const canPrev = pos > 0
  const canNext = pos + step <= N - 1
  const spreadIdx = Math.floor(pos / 2)

  // refs ke nilai terbaru untuk handler window
  const live = useRef({})
  live.current = { mode, pos, canPrev, canNext, scale, spreadIdx, zoom, tocOpen }

  usePointerVars(stageRef)

  useEffect(() => {
    function onResize() {
      setSize({ w: window.innerWidth, h: window.innerHeight })
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const goTo = useCallback(
    (page) => {
      const t = clamp(page, 0, N - 1)
      setCur(live.current.mode === 'spread' ? t - (t % 2) : t)
      setHint(false)
    },
    [],
  )
  const next = useCallback(() => {
    const l = live.current
    if (l.canNext) goTo(l.pos + (l.mode === 'spread' ? 2 : 1))
  }, [goTo])
  const prev = useCallback(() => {
    const l = live.current
    if (l.canPrev) goTo(l.pos - (l.mode === 'spread' ? 2 : 1))
  }, [goTo])

  // Halaman "aktif" (koreografi animasi) mengikuti halaman terlihat dengan jeda,
  // supaya animasi halaman baru mulai ketika lembar sudah setengah terbalik.
  useEffect(() => {
    if (visible === pos) return undefined
    const t = setTimeout(() => setVisible(pos), prefersReducedMotion() ? 0 : 420)
    return () => clearTimeout(t)
  }, [pos, visible])

  const isCurrent = (n) => (mode === 'spread' ? n === pos || n === pos + 1 : n === pos)
  const isActive = (n) => (mode === 'spread' ? n === vis || n === vis + 1 : n === vis)

  // ---- Daun: status terbalik, penundaan berurutan, urutan tumpukan ----
  const leafCount = mode === 'spread' ? LAST_LEAF : N
  const flippedArr = Array.from({ length: leafCount }, (_, i) => (mode === 'spread' ? i < spreadIdx : i < pos))

  useLayoutEffect(() => {
    const reduced = prefersReducedMotion()
    const prev0 = prevFlipped.current
    const changed = []
    if (prev0 && prev0.mode === mode) {
      flippedArr.forEach((f, i) => {
        if (prev0.arr[i] !== f) changed.push(i)
      })
    }
    prevFlipped.current = { mode, arr: flippedArr }
    leafEls.current.forEach((el, i) => {
      if (!el) return
      el.style.zIndex = String(settledZ(i, flippedArr[i]))
      if (mode === 'single') el.classList.toggle('is-gone', flippedArr[i] && !changed.includes(i))
    })
    if (!changed.length) return
    const dir = flippedArr[changed[0]] ? 'next' : 'prev'
    const ordered = [...changed].sort((a, b) => (dir === 'next' ? a - b : b - a))
    ordered.forEach((i, rank) => {
      const el = leafEls.current[i]
      if (!el) return
      const delay = reduced ? 0 : Math.min(rank, 5) * 70
      el.style.setProperty('--delay', `${delay}ms`)
      el.classList.add('is-turning')
      el.classList.remove('is-gone')
      el.style.zIndex = String(dir === 'next' ? 200 + i : 300 - i)
      clearTimeout(timers.current[i])
      timers.current[i] = setTimeout(() => {
        el.classList.remove('is-turning')
        el.style.setProperty('--delay', '0ms')
        el.style.zIndex = String(settledZ(i, flippedArr[i]))
        if (mode === 'single' && flippedArr[i]) el.classList.add('is-gone')
      }, (reduced ? 30 : FLIP_MS) + delay + 80)
    })
  })

  // ---- Seret untuk membalik (mouse dan sentuh), pan saat zoom ----
  useEffect(() => {
    const stage = stageRef.current
    const BLOCK = '[data-no-flip], a, input, textarea, select, label, summary, button:not(.edge-zone)'

    function onDown(e) {
      const l = live.current
      if (l.tocOpen || (e.pointerType === 'mouse' && e.button !== 0)) return
      const t = e.target
      if (!(t instanceof Element) || !t.closest('.frame') || t.closest(BLOCK)) return
      dragRef.current = { id: e.pointerId, x0: e.clientX, y0: e.clientY, state: 'wait', dir: null, p: 0 }
    }

    function onMove(e) {
      const l = live.current
      if (l.zoom) {
        const r = stage.getBoundingClientRect()
        const nx = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1)
        const ny = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1)
        const bw = (l.mode === 'spread' ? 2 * PW : PW) * l.scale
        stage.style.setProperty('--panx', `${(-nx * bw * (ZOOM - 1)) / 2}px`)
        stage.style.setProperty('--pany', `${(-ny * PH * l.scale * (ZOOM - 1)) / 2}px`)
        return
      }
      const d = dragRef.current
      if (!d || e.pointerId !== d.id) return
      const dx = e.clientX - d.x0
      const dy = e.clientY - d.y0
      if (d.state === 'wait') {
        if (Math.hypot(dx, dy) < 10) return
        if (Math.abs(dy) > Math.abs(dx) * 1.2) {
          dragRef.current = null
          return
        }
        d.dir = dx < 0 ? 'next' : 'prev'
        if ((d.dir === 'next' && !l.canNext) || (d.dir === 'prev' && !l.canPrev)) {
          dragRef.current = null
          return
        }
        const idx = d.dir === 'next' ? (l.mode === 'spread' ? l.spreadIdx : l.pos) : l.mode === 'spread' ? l.spreadIdx - 1 : l.pos - 1
        d.leaf = leafEls.current[idx]
        d.idx = idx
        if (!d.leaf) {
          dragRef.current = null
          return
        }
        d.state = 'drag'
        d.leaf.classList.add('is-dragging', 'is-turning')
        d.leaf.classList.remove('is-gone')
        d.leaf.style.zIndex = '400'
        stage.classList.add('is-dragging')
      }
      const pageW = PW * l.scale
      const prog = clamp(Math.abs(dx) / (pageW * 0.9), 0, 1)
      d.p = d.dir === 'next' ? prog : 1 - prog
      d.leaf.style.setProperty('--p', d.p.toFixed(4))
    }

    function onUp(e) {
      const d = dragRef.current
      if (!d || e.pointerId !== d.id) return
      dragRef.current = null
      if (d.state !== 'drag') return
      stage.classList.remove('is-dragging')
      d.leaf.classList.remove('is-dragging')
      justDragged.current = true
      stage.classList.add('just-dragged')
      setTimeout(() => {
        justDragged.current = false
        stage.classList.remove('just-dragged')
      }, 120)
      const commit = d.dir === 'next' ? d.p > 0.3 : d.p < 0.7
      if (commit) {
        if (d.dir === 'next') next()
        else prev()
      } else {
        // kembali ke keadaan semula
        d.leaf.style.setProperty('--p', d.dir === 'next' ? '0' : '1')
        const el = d.leaf
        const wasFlipped = d.dir === 'prev'
        setTimeout(() => {
          el.classList.remove('is-turning')
          el.style.zIndex = String(settledZ(d.idx, wasFlipped))
          if (live.current.mode === 'single' && wasFlipped) el.classList.add('is-gone')
        }, FLIP_MS + 80)
      }
    }

    stage.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    return () => {
      stage.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
    }
  }, [next, prev])

  // ---- Keyboard ----
  useEffect(() => {
    function onKey(e) {
      const t = e.target
      if (t instanceof Element && t.closest('input, textarea, select')) return
      if (live.current.tocOpen) return
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault()
        next()
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault()
        prev()
      } else if (e.key === 'Home') {
        e.preventDefault()
        goTo(0)
      } else if (e.key === 'End') {
        e.preventDefault()
        goTo(N - 1)
      } else if (e.key === 'Escape' && live.current.zoom) {
        setZoom(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev, goTo])

  useEffect(() => {
    const onFs = () => setFullscreen(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', onFs)
    return () => document.removeEventListener('fullscreenchange', onFs)
  }, [])

  useEffect(() => {
    if (!hint) return undefined
    const t = setTimeout(() => setHint(false), 9000)
    return () => clearTimeout(t)
  }, [hint])

  useEffect(() => {
    const stage = stageRef.current
    if (!zoom) {
      stage.style.removeProperty('--panx')
      stage.style.removeProperty('--pany')
    }
  }, [zoom])

  function toggleFullscreen() {
    if (document.fullscreenElement) document.exitFullscreen()
    else stageRef.current.requestFullscreen().catch(() => {})
  }

  function onEdge(dir) {
    if (justDragged.current) return
    if (dir === 'next') next()
    else prev()
  }

  const ctx = { goTo, mode }
  const frontOf = (i) => (mode === 'spread' ? 2 * i + 1 : i)
  const label =
    mode === 'spread' ? `${pos + 1}–${pos + 2} / ${N}` : `${pos + 1} / ${N}`
  const announce =
    (mode === 'spread' ? `Halaman ${pos + 1} dan ${pos + 2} dari ${N}` : `Halaman ${pos + 1} dari ${N}`) +
    `: ${PAGES[pos].label}`

  const page = (n) => (
    <PageShell page={PAGES[n]} active={isActive(n)} current={isCurrent(n)} ctx={ctx} />
  )

  return (
    <div
      ref={stageRef}
      className={`stage${zoom ? ' is-zoomed' : ''}${hint && !zoom ? ' show-hint' : ''}`}
      data-mode={mode}
      style={{ '--s': scale, '--z': zoom ? ZOOM : 1 }}
    >
      <div className="stage-bg" aria-hidden="true">
        <span className="blob blob--a" />
        <span className="blob blob--b" />
        <span className="blob blob--c" />
      </div>

      <Toolbar
        onToc={() => setTocOpen(true)}
        zoom={zoom}
        onZoom={() => setZoom((z) => !z)}
        fullscreen={fullscreen}
        onFullscreen={toggleFullscreen}
        canFullscreen={canFullscreen}
      />

      <main className="book-area" aria-label="Buku Pages of us">
        <div className="scaler" style={{ width: (mode === 'spread' ? 2 : 1) * PW, height: PH }}>
          <div className="frame" data-mode={mode}>
            {mode === 'spread' ? (
              <div className="leaves leaves--spread">
                <div className="base-left">{page(0)}</div>
                {Array.from({ length: LAST_LEAF }, (_, i) => (
                  <div
                    key={i}
                    className="leaf"
                    ref={(el) => {
                      leafEls.current[i] = el
                    }}
                    style={{ '--p': flippedArr[i] ? 1 : 0 }}
                  >
                    <div className="face face--front">
                      {page(frontOf(i))}
                      <i className="shade shade--front" />
                    </div>
                    <div className="face face--back">
                      {i < LAST_LEAF - 1 ? page(2 * i + 2) : null}
                      <i className="shade shade--back" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="leaves leaves--single">
                {PAGES.map((_, j) => (
                  <div
                    key={j}
                    className="leaf leaf--single"
                    ref={(el) => {
                      leafEls.current[j] = el
                    }}
                    style={{ '--p': flippedArr[j] ? 1 : 0 }}
                  >
                    <div className="face face--front">
                      {page(j)}
                      <i className="shade shade--front" />
                    </div>
                  </div>
                ))}
              </div>
            )}
            <button type="button" className="edge-zone edge-zone--prev" tabIndex={-1} aria-hidden="true" disabled={!canPrev} onClick={() => onEdge('prev')}>
              <span className="edge-chevron"><IconPrev /></span>
            </button>
            <button type="button" className="edge-zone edge-zone--next" tabIndex={-1} aria-hidden="true" disabled={!canNext} onClick={() => onEdge('next')}>
              <span className="edge-chevron"><IconNext /></span>
            </button>
          </div>
        </div>
      </main>

      <Pager
        label={hint && !zoom ? 'Ketuk atau seret tepi halaman' : label}
        progress={(pos + step) / N}
        canPrev={canPrev}
        canNext={canNext}
        onPrev={prev}
        onNext={next}
      />
      <Toc
        open={tocOpen}
        current={spreadIdx}
        tones={TONES}
        onClose={() => setTocOpen(false)}
        onPick={(s) => {
          setTocOpen(false)
          goTo(s * 2)
        }}
      />
      <p className="sr-only" role="status" aria-live="polite">
        {announce}
      </p>
    </div>
  )
}
