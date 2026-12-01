import { COPY } from '../content'
import { IconCollapse, IconExpand, IconGrid, IconZoomIn, IconZoomOut } from '../ui/Icons'

export default function Toolbar({ onToc, zoom, onZoom, fullscreen, onFullscreen, canFullscreen }) {
  return (
    <header className="top-ui">
      <p className="brand">
        <span className="brand-script">{COPY.title}</span>
        <span className="brand-sub">Abi &amp; Awa</span>
      </p>
      <div className="toolbar glass glass--dark glass--lens" role="toolbar" aria-label="Alat buku">
        <button type="button" className="tool" onClick={onToc} aria-label="Daftar halaman" aria-haspopup="dialog">
          <IconGrid />
        </button>
        <button type="button" className="tool" onClick={onZoom} aria-pressed={zoom} aria-label={zoom ? 'Perkecil' : 'Perbesar'}>
          {zoom ? <IconZoomOut /> : <IconZoomIn />}
        </button>
        {canFullscreen ? (
          <button type="button" className="tool" onClick={onFullscreen} aria-pressed={fullscreen} aria-label={fullscreen ? 'Keluar layar penuh' : 'Layar penuh'}>
            {fullscreen ? <IconCollapse /> : <IconExpand />}
          </button>
        ) : null}
      </div>
    </header>
  )
}
