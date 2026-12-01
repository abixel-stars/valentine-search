// Definisi SVG global: clip-path berbentuk hati dan lengkung (objectBoundingBox,
// jadi mengikuti ukuran elemen apa pun) serta filter bias untuk kaca cair UI.
export default function Defs() {
  return (
    <svg className="svg-defs" width="0" height="0" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="clip-heart" clipPathUnits="objectBoundingBox">
          <path d="M0.5 0.95 C0.5 0.95 0.02 0.62 0.02 0.3 C0.02 0.13 0.15 0.02 0.29 0.02 C0.39 0.02 0.47 0.07 0.5 0.15 C0.53 0.07 0.61 0.02 0.71 0.02 C0.85 0.02 0.98 0.13 0.98 0.3 C0.98 0.62 0.5 0.95 0.5 0.95 Z" />
        </clipPath>
        <clipPath id="clip-arch" clipPathUnits="objectBoundingBox">
          <path d="M0 1 V0.42 C0 0.18 0.22 0 0.5 0 C0.78 0 1 0.18 1 0.42 V1 Z" />
        </clipPath>
        <filter id="lg-refract" x="-4%" y="-4%" width="108%" height="108%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.011 0.016" numOctaves="2" seed="11" result="noise" />
          <feGaussianBlur in="noise" stdDeviation="3" result="soft" />
          <feDisplacementMap in="SourceGraphic" in2="soft" scale="22" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  )
}
