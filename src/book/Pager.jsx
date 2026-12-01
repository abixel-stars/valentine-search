import { IconNext, IconPrev } from '../ui/Icons'

// Navigasi bawah: sebelumnya / indikator / berikutnya. Indikator mengumumkan
// halaman saat berubah (aria-live ada di Book).
export default function Pager({ label, progress, canPrev, canNext, onPrev, onNext }) {
  return (
    <nav className="pager glass glass--dark glass--lens" aria-label="Navigasi halaman">
      <button type="button" className="pager-btn" onClick={onPrev} disabled={!canPrev} aria-label="Halaman sebelumnya">
        <IconPrev />
      </button>
      <span className="pager-label figures">{label}</span>
      <button type="button" className="pager-btn" onClick={onNext} disabled={!canNext} aria-label="Halaman berikutnya">
        <IconNext />
      </button>
      <span className="pager-progress" aria-hidden="true">
        <span className="pager-progress-fill" style={{ '--prog': progress }} />
      </span>
    </nav>
  )
}
