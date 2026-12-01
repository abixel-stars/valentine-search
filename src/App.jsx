import { useEffect, useState } from 'react'
import Book from './book/Book'
import Loader from './book/Loader'
import Defs from './ui/Defs'
import { AWA, CUT, ALL_IMAGE_URLS } from './assets'
import { useGlassPointer } from './lib/motion'

// Gambar yang harus siap sebelum buku dibuka (sampul + halaman 2). Sisanya dimuat di latar.
const CRITICAL = [AWA['awa-01'], CUT.heart, CUT.love, CUT['tulips-cut'], CUT.bow]

function loadImage(url, onDone) {
  return new Promise((resolve) => {
    const im = new Image()
    const finish = () => {
      onDone()
      resolve()
    }
    im.onload = finish
    im.onerror = finish
    im.src = url
  })
}

export default function App() {
  const [ready, setReady] = useState(false)
  const [progress, setProgress] = useState(0)
  const [showLoader, setShowLoader] = useState(false)
  useGlassPointer()

  useEffect(() => {
    // Efek bias cairan hanya di Chromium (filter SVG pada backdrop-filter).
    const chromium = typeof window.chrome === 'object' || /Chrome\//.test(navigator.userAgent)
    if (chromium) document.documentElement.setAttribute('data-refract', '')
    // Pemuat hanya tampil bila memuat melewati 100ms.
    const t = setTimeout(() => setShowLoader(true), 100)
    let done = 0
    const total = CRITICAL.length
    const tick = () => {
      done += 1
      setProgress(Math.min(1, done / total))
    }
    const critical = Promise.all([...CRITICAL.map((u) => loadImage(u, tick)), document.fonts ? document.fonts.ready : null])
    const timeout = new Promise((r) => setTimeout(r, 3500))
    Promise.race([critical, timeout]).then(() => {
      setReady(true)
      // sisa gambar dimuat di latar tanpa menahan buku
      ALL_IMAGE_URLS.forEach((u) => {
        const im = new Image()
        im.src = u
      })
    })
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <Defs />
      {ready ? <Book /> : showLoader ? <Loader progress={progress} /> : null}
    </>
  )
}
