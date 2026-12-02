import { useEffect, useState } from 'react'

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// Hitung naik untuk angka grafik.
export function useCountUp(target, active, duration = 1400) {
  const [value, setValue] = useState(() => (prefersReducedMotion() ? target : 0))
  useEffect(() => {
    if (!active) {
      if (!prefersReducedMotion()) setValue(0)
      return undefined
    }
    if (prefersReducedMotion()) {
      setValue(target)
      return undefined
    }
    let frame = 0
    const t0 = performance.now()
    function tick(now) {
      const t = Math.min(1, (now - t0) / duration)
      setValue(Math.round(target * (1 - (1 - t) ** 3)))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, target, duration])
  return value
}

// Deteksi kemunculan elemen di viewport untuk animasi scroll yang halus dan satu kali tampil.
export function useInView(ref, threshold = 0.12) {
  const [visible, setVisible] = useState(() => prefersReducedMotion())
  useEffect(() => {
    if (visible) return undefined
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return undefined
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold, rootMargin: '0px 0px -6% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [ref, threshold, visible])
  return visible
}

// Posisi pointer relatif (-1..1) ke variabel CSS --px/--py pada elemen target.
export function usePointerVars(ref) {
  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined
    let frame = 0
    let last = null
    function apply() {
      frame = 0
      if (!last) return
      const r = el.getBoundingClientRect()
      if (!r.width || !r.height) return
      const x = ((last.clientX - r.left) / r.width) * 2 - 1
      const y = ((last.clientY - r.top) / r.height) * 2 - 1
      el.style.setProperty('--px', Math.max(-1, Math.min(1, x)).toFixed(3))
      el.style.setProperty('--py', Math.max(-1, Math.min(1, y)).toFixed(3))
    }
    function onMove(e) {
      last = e
      if (!frame) frame = requestAnimationFrame(apply)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [ref])
}

// Kilau kaca mengikuti pointer: set --mx/--my pada .glass terdekat (delegasi).
export function useGlassPointer() {
  useEffect(() => {
    if (prefersReducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined
    let frame = 0
    let last = null
    function apply() {
      frame = 0
      const t = last && last.target instanceof Element ? last.target.closest('.glass') : null
      if (!t) return
      const r = t.getBoundingClientRect()
      t.style.setProperty('--mx', `${Math.round(last.clientX - r.left)}px`)
      t.style.setProperty('--my', `${Math.round(last.clientY - r.top)}px`)
    }
    function onMove(e) {
      last = e
      if (!frame) frame = requestAnimationFrame(apply)
    }
    document.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      document.removeEventListener('pointermove', onMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])
}
