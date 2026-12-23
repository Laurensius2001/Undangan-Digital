import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ASSETS, WEDDING_DATA } from '../data/weddingData'

const PRELOAD_SOURCES = [
  ASSETS.velvetCoverBg,
  ASSETS.velvetTextureBg,
  ASSETS.envelopeClosedImg,
  ASSETS.envelopeOpenImg,
  ASSETS.waxSealImg,
  ASSETS.floralCascadeImg,
  ASSETS.laceDoilyImg,
  ASSETS.ovalGoldFrameImg,
]

export default function Preloader({ onReady }) {
  const [progress, setProgress] = useState(12)

  useEffect(() => {
    let cancelled = false
    let loadedCount = 0
    const totalTasks = PRELOAD_SOURCES.length + 1 // +1 for document.fonts.ready
    const startTime = Date.now()
    const minDisplayMs = 1150

    const finish = () => {
      if (cancelled) return
      setProgress(100)
      const elapsed = Date.now() - startTime
      const remaining = Math.max(0, minDisplayMs - elapsed)
      window.setTimeout(() => {
        if (!cancelled) onReady()
      }, remaining + 220)
    }

    const tick = () => {
      loadedCount += 1
      if (cancelled) return
      const pct = Math.min(96, Math.round((loadedCount / totalTasks) * 96))
      setProgress((prev) => Math.max(prev, pct))
      if (loadedCount >= totalTasks) {
        finish()
      }
    }

    // Wait for Google Fonts (Pinyon Script, EB Garamond, Fraunces)
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(tick).catch(tick)
    } else {
      tick()
    }

    // Preload all critical WebP images into browser cache
    PRELOAD_SOURCES.forEach((src) => {
      const img = new Image()
      img.onload = tick
      img.onerror = tick
      img.src = src
    })

    // Safety timeout so slow connections never hang
    const fallbackTimer = window.setTimeout(finish, 4500)

    return () => {
      cancelled = true
      window.clearTimeout(fallbackTimer)
    }
  }, [onReady])

  return (
    <motion.div
      key="wedding-preloader"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.03,
        transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
      }}
      className="fixed inset-0 z-[100] flex h-dvh w-full flex-col items-center justify-center overflow-hidden bg-[#2A0810] px-6 text-center select-none"
    >
      {/* Existing Crushed Burgundy Velvet Background */}
      <img
        src={ASSETS.velvetCoverBg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center scale-[1.03]"
      />

      {/* Soft Candlelight Glow & Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(122, 30, 44, 0.34), rgba(24, 4, 9, 0.72) 72%)',
        }}
      />

      {/* Centerpiece Stacked Loading Typography: Faizal / & / Salma */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center"
      >
        <p className="font-serif text-[10.5px] uppercase tracking-[0.36em] text-[#C2A88C]/85">
          The Wedding Of
        </p>

        <div className="mt-5 flex flex-col items-center leading-none">
          <span className="font-script text-[58px] sm:text-[66px] leading-[0.95] text-[#F7F3EC] drop-shadow-[0_4px_18px_rgba(0,0,0,0.65)]">
            {WEDDING_DATA.groom.nickName}
          </span>
          <span className="my-2 font-script text-[28px] leading-none text-[#C2A88C]">
            &amp;
          </span>
          <span className="font-script text-[58px] sm:text-[66px] leading-[0.95] text-[#F7F3EC] drop-shadow-[0_4px_18px_rgba(0,0,0,0.65)]">
            {WEDDING_DATA.bride.nickName}
          </span>
        </div>

        {/* Sleek Champagne Progress Hairline */}
        <div className="mt-8 h-[2px] w-36 overflow-hidden rounded-full bg-[#C2A88C]/25">
          <motion.div
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="h-full rounded-full bg-gradient-to-r from-[#C2A88C] via-[#F7F3EC] to-[#C2A88C]"
          />
        </div>

        <p className="mt-3 font-serif text-[11px] italic tracking-[0.2em] text-[#E7D5C0]/75">
          Memuat undangan...
        </p>
      </motion.div>
    </motion.div>
  )
}
