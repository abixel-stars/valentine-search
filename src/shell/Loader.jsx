import { IconHeart } from '../ui/Icons'

// Pemuat struktural non-buku, muncul hanya bila aset awal melewati 100ms.
export default function Loader({ progress }) {
  return (
    <div className="loader" role="status" aria-live="polite" aria-label="Membuka lembaran">
      <div className="loader-emblem glass" aria-hidden="true">
        <IconHeart size={28} />
      </div>
      <div className="loader-bar glass" aria-hidden="true">
        <span className="loader-bar-fill" style={{ '--prog': progress }} />
      </div>
      <p className="loader-text">Menyiapkan kenangan…</p>
    </div>
  )
}
