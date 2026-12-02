import { useCallback, useEffect, useRef, useState } from 'react'
import { CHAPTERS, PAGES } from '../pages'
import { SPREAD_TITLES } from '../content'
import { prefersReducedMotion, usePointerVars } from '../lib/motion'
import TopNav from './TopNav'
import ChapterMenu from './ChapterMenu'

const TONES = PAGES.map((p) => p.tone)

export default function SiteShell() {
  const stageRef = useRef(null)
  const chapterRefs = useRef([])
  const [chapterIdx, setChapterIdx] = useState(0)
  const [scrollProg, setScrollProg] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [fullscreen, setFullscreen] = useState(false)
  const canFullscreen = typeof document !== 'undefined' && !!document.documentElement.requestFullscreen

  usePointerVars(stageRef)

  // Scroll-spy + progres baca alami di seluruh halaman web
  useEffect(() => {
    let raf = 0
    function update() {
      raf = 0
      const y = window.scrollY
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      setScrollProg(Math.max(0, Math.min(1, y / maxScroll)))

      const probe = y + window.innerHeight * 0.34
      let best = 0
      for (let i = 0; i < chapterRefs.current.length; i += 1) {
        const el = chapterRefs.current[i]
        if (!el) continue
        if (el.offsetTop <= probe) best = i
      }
      setChapterIdx(best)
    }
    function onScroll() {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    const onFs = () => setFullscreen(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', onFs)
    return () => document.removeEventListener('fullscreenchange', onFs)
  }, [])

  const scrollToChapter = useCallback((idx) => {
    const clamped = Math.max(0, Math.min(CHAPTERS.length - 1, idx))
    const behavior = prefersReducedMotion() ? 'auto' : 'smooth'
    if (clamped === 0) {
      window.scrollTo({ top: 0, behavior })
      return
    }
    const target = chapterRefs.current[clamped]
    if (target) {
      const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 76)
      window.scrollTo({ top, behavior })
    }
  }, [])

  const goToPage = useCallback(
    (pageIndex) => {
      const chap = Math.floor(Math.max(0, Math.min(PAGES.length - 1, pageIndex)) / 2)
      scrollToChapter(chap)
    },
    [scrollToChapter],
  )

  function toggleFullscreen() {
    if (document.fullscreenElement) document.exitFullscreen()
    else document.documentElement.requestFullscreen().catch(() => {})
  }

  const ctx = { goTo: goToPage }

  return (
    <div ref={stageRef} className="app-stage">
      <div className="stage-bg" aria-hidden="true">
        <span className="blob blob--a" />
        <span className="blob blob--b" />
        <span className="blob blob--c" />
      </div>

      <TopNav
        chapterIdx={chapterIdx}
        progress={scrollProg}
        onOpenMenu={() => setMenuOpen(true)}
        onPrevChapter={() => scrollToChapter(chapterIdx - 1)}
        onNextChapter={() => scrollToChapter(chapterIdx + 1)}
        onTop={() => scrollToChapter(0)}
        fullscreen={fullscreen}
        onFullscreen={toggleFullscreen}
        canFullscreen={canFullscreen}
      />

      <nav className="rail" aria-label="Navigasi cepat bagian">
        {SPREAD_TITLES.map((title, i) => (
          <button
            key={title}
            type="button"
            className="rail-dot"
            aria-current={chapterIdx === i ? 'true' : undefined}
            aria-label={`Lompat ke bagian ${i + 1}: ${title}`}
            onClick={() => scrollToChapter(i)}
          >
            <span className="rail-tip">{title}</span>
          </button>
        ))}
      </nav>

      <main className="story-main" aria-label="Pages of us">
        {CHAPTERS.map((ChapterComp, idx) => (
          <section
            key={SPREAD_TITLES[idx]}
            id={`chapter-${idx + 1}`}
            ref={(el) => {
              chapterRefs.current[idx] = el
            }}
            className={`chapter-band chapter-band--${idx + 1}`}
            aria-label={SPREAD_TITLES[idx]}
          >
            <ChapterComp ctx={ctx} onNext={() => scrollToChapter(idx + 1)} />
          </section>
        ))}
      </main>

      <ChapterMenu
        open={menuOpen}
        current={chapterIdx}
        tones={TONES}
        onClose={() => setMenuOpen(false)}
        onPick={(s) => {
          setMenuOpen(false)
          scrollToChapter(s)
        }}
      />

      <p className="sr-only" role="status" aria-live="polite">
        {`Bagian ${chapterIdx + 1} dari ${SPREAD_TITLES.length}: ${SPREAD_TITLES[chapterIdx]}`}
      </p>
    </div>
  )
}
