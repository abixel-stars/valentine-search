// Kerangka struktural (bukan spinner di tengah layar): dua halaman kosong dengan
// bayangan tepi, muncul hanya bila memuat melewati 100ms (debounce di App).
export default function Loader({ progress }) {
  return (
    <div className="loader" role="status" aria-live="polite" aria-label="Membuka buku">
      <div className="loader-book" aria-hidden="true">
        <span className="loader-page" />
        <span className="loader-page" />
      </div>
      <div className="loader-bar glass glass--dark" aria-hidden="true">
        <span className="loader-bar-fill" style={{ '--prog': progress }} />
      </div>
      <p className="loader-text">Membuka buku…</p>
    </div>
  )
}
