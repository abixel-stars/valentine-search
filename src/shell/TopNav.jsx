import { COPY, SPREAD_TITLES } from '../content'
import { IconCollapse, IconExpand, IconGrid, IconHeart, IconNext, IconPrev } from '../ui/Icons'

export default function TopNav({
  chapterIdx,
  progress,
  onOpenMenu,
  onPrevChapter,
  onNextChapter,
  onTop,
  fullscreen,
  onFullscreen,
  canFullscreen,
}) {
  const total = SPREAD_TITLES.length
  const title = SPREAD_TITLES[chapterIdx] || COPY.title

  return (
    <header className="top-nav-wrap">
      <div className="top-nav glass glass--lens">
        <button type="button" className="brand-btn" onClick={onTop} aria-label="Kembali ke atas">
          <span className="brand-heart" aria-hidden="true">
            <IconHeart size={15} />
          </span>
          <span className="brand-script">{COPY.title}</span>
          <span className="brand-sub">Abi &amp; Awa</span>
        </button>

        <button
          type="button"
          className="chapter-pill"
          onClick={onOpenMenu}
          aria-label={`Bagian ${chapterIdx + 1} dari ${total}: ${title}. Buka daftar bagian`}
          aria-haspopup="dialog"
        >
          <span className="chapter-pill-num figures">
            {String(chapterIdx + 1).padStart(2, '0')}/{total}
          </span>
          <span className="chapter-pill-name">{title}</span>
        </button>

        <div className="nav-actions" role="toolbar" aria-label="Navigasi cerita">
          <button
            type="button"
            className="tool nav-step"
            onClick={onPrevChapter}
            disabled={chapterIdx <= 0}
            aria-label="Bagian sebelumnya"
          >
            <IconPrev />
          </button>
          <button
            type="button"
            className="tool nav-step"
            onClick={onNextChapter}
            disabled={chapterIdx >= total - 1}
            aria-label="Bagian berikutnya"
          >
            <IconNext />
          </button>
          <button type="button" className="tool" onClick={onOpenMenu} aria-label="Daftar bagian" aria-haspopup="dialog">
            <IconGrid />
          </button>
          {canFullscreen ? (
            <button
              type="button"
              className="tool nav-fs"
              onClick={onFullscreen}
              aria-pressed={fullscreen}
              aria-label={fullscreen ? 'Keluar layar penuh' : 'Layar penuh'}
            >
              {fullscreen ? <IconCollapse /> : <IconExpand />}
            </button>
          ) : null}
        </div>

        <span className="nav-progress" aria-hidden="true">
          <span className="nav-progress-fill" style={{ '--prog': progress }} />
        </span>
      </div>
    </header>
  )
}
