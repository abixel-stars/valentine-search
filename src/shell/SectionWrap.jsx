import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion, useInView } from '../lib/motion'

// Pembungkus tiap momen (1..22) dalam alur web responsif native.
// Koreografi diputar halus saat elemen masuk viewport, lalu menetap (has-played)
// agar tidak berkedip saat digulir ulang.
export default function SectionWrap({ page, className = '', children }) {
  const ref = useRef(null)
  const active = useInView(ref, 0.1)
  const [played, setPlayed] = useState(() => prefersReducedMotion())

  useEffect(() => {
    if (!active || played) return undefined
    const t = setTimeout(() => setPlayed(true), 2600)
    return () => clearTimeout(t)
  }, [active, played])

  const { n, tone, label } = page
  return (
    <article
      ref={ref}
      id={`moment-${n}`}
      data-page={n}
      aria-label={`Bagian ${n}: ${label}`}
      className={`moment tone-${tone}${active ? ' is-active' : ''}${played ? ' has-played' : ''} ${className}`.trim()}
    >
      {children(active)}
    </article>
  )
}
