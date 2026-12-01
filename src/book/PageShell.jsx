import { useEffect, useState } from 'react'

// Pembungkus satu halaman (560x790 satuan desain).
// - active: halaman sedang terlihat; memutar koreografi animasi (kelas is-active).
// - Koreografi penuh diputar pada kunjungan PERTAMA. Setelah selesai (has-played) halaman
//   langsung tampil final, jadi membalik kembali tidak berkedip atau mengulang.
// - current: menentukan apakah isinya boleh difokus. Halaman yang tidak sedang terlihat
//   dibuat inert supaya Tab tidak masuk ke halaman yang tak terlihat.
export default function PageShell({ page, active, current, ctx }) {
  const { n, tone, side, label, Comp } = page
  const [played, setPlayed] = useState(false)
  useEffect(() => {
    if (!active || played) return undefined
    const t = setTimeout(() => setPlayed(true), 4200)
    return () => clearTimeout(t)
  }, [active, played])
  return (
    <section
      className={`page page--${tone} page--${side}${active ? ' is-active' : ''}${played ? ' has-played' : ''}`}
      role="group"
      aria-roledescription="halaman"
      aria-label={`Halaman ${n}: ${label}`}
      inert={!current}
      data-page={n}
    >
      <div className="page-paper" aria-hidden="true" />
      <Comp active={active} {...ctx} />
      <div className="page-gutter" aria-hidden="true" />
    </section>
  )
}
