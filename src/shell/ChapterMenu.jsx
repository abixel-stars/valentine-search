import { useEffect, useRef } from 'react'
import { SPREAD_TITLES } from '../content'
import { IconClose } from '../ui/Icons'

// Dialog kaca daftar bagian (11 bagian = 22 momen).
// Jebakan Tab, Escape menutup, fokus kembali ke pemicu.
export default function ChapterMenu({ open, current, tones, onPick, onClose }) {
  const ref = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const opener = document.activeElement
    closeRef.current?.focus()
    function onKey(e) {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onClose()
        return
      }
      if (e.key !== 'Tab' || !ref.current) return
      const f = ref.current.querySelectorAll('button:not([disabled])')
      if (!f.length) return
      const first = f[0]
      const last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey, true)
    return () => {
      document.removeEventListener('keydown', onKey, true)
      if (opener && document.contains(opener)) opener.focus()
    }
  }, [open, onClose])

  return (
    <div className={open ? 'toc is-open' : 'toc'} aria-hidden={!open} inert={!open}>
      <button type="button" className="toc-scrim" tabIndex={-1} aria-label="Tutup daftar bagian" onClick={onClose} />
      <div className="toc-panel glass" role="dialog" aria-modal="true" aria-label="Daftar bagian" ref={ref}>
        <div className="toc-head">
          <h2 className="toc-title">Daftar bagian</h2>
          <button type="button" className="tool" ref={closeRef} onClick={onClose} aria-label="Tutup">
            <IconClose />
          </button>
        </div>
        <ol className="toc-grid">
          {SPREAD_TITLES.map((title, s) => (
            <li key={title}>
              <button
                type="button"
                className="toc-tile"
                aria-current={current === s ? 'true' : undefined}
                onClick={() => onPick(s)}
              >
                <span className="toc-swatch" aria-hidden="true">
                  <span className={`toc-dot toc-dot--${tones[s * 2]}`} />
                  <span className={`toc-dot toc-dot--${tones[s * 2 + 1]}`} />
                </span>
                <span className="toc-name">{title}</span>
                <span className="toc-pages figures">
                  Bagian {String(s + 1).padStart(2, '0')}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
