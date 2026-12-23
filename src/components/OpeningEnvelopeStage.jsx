import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Pause, Play, Repeat, SkipBack, SkipForward } from 'lucide-react'
import { ASSETS, WEDDING_DATA } from '../data/weddingData'

/**
 * Smooth bottom-up initial cover entrance + seamless frame-accurate envelope opening -> zero-jump Section 1 handoff:
 * - First load: cover starts hidden (opacity-0) so there is ZERO flash; header, florals, envelope, and footer glide smoothly upward from below.
 * - On click: header, footer, wax seal, and florals fade -> envelope lowers -> seamless V-flap fold -> single unbroken doily rise ->
 *   zoom into warm ivory paper -> ivory dissolves straight onto Section 1 sitting at its EXACT final coordinates (0px shift, zero blink!).
 */
export default function OpeningEnvelopeStage({
  guestName,
  phase, // 'closed' | 'opening' | 'opened'
  onStartOpen,
  onOpenComplete,
  isPlaying,
  onToggleMusic,
}) {
  const [progress, setProgress] = useState(7)
  const [loopEnabled, setLoopEnabled] = useState(true)

  const rootRef = useRef(null)

  // Cover & Opening Overlay refs
  const coverOverlayRef = useRef(null)
  const headerRef = useRef(null)
  const footerRef = useRef(null)
  const coverFloralLeftRef = useRef(null)
  const coverFloralRightRef = useRef(null)
  const cameraGroupRef = useRef(null)
  const closedPocketRef = useRef(null)
  const closedFlapRef = useRef(null)
  const waxSealRef = useRef(null)
  const openInteriorRef = useRef(null)
  const openFlapRef = useRef(null)
  const openPocketRef = useRef(null)
  const blankDoilyRef = useRef(null)
  const ivoryVeilRef = useRef(null)

  // Section 1 (Opened) refs
  const openedContainerRef = useRef(null)
  const showInGroupRef = useRef(null)
  const openedFloralLeftRef = useRef(null)
  const openedFloralRightRef = useRef(null)
  const verseTextRef = useRef(null)
  const verseSourceRef = useRef(null)
  const musicPlayerRef = useRef(null)

  const isClosed = phase === 'closed'
  const showCoverLayer = phase !== 'opened'

  useEffect(() => {
    if (!isPlaying) return
    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return loopEnabled ? 0 : 100
        return Number((prev + 0.4).toFixed(1))
      })
    }, 350)
    return () => window.clearInterval(interval)
  }, [isPlaying, loopEnabled])

  // Smooth staggered bottom-up entrance on initial page load (zero flash!)
  useLayoutEffect(() => {
    if (phase !== 'closed') return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { force3D: true } })

      tl.fromTo(
        headerRef.current,
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.95, ease: 'power3.out' },
        0.12
      )
        .fromTo(
          [coverFloralLeftRef.current, coverFloralRightRef.current],
          { opacity: 0, y: 34 },
          {
            opacity: 0.95,
            y: 0,
            duration: 1.0,
            stagger: 0.1,
            ease: 'power3.out',
          },
          0.24
        )
        .fromTo(
          cameraGroupRef.current,
          { opacity: 0, y: 40, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.05,
            ease: 'power3.out',
          },
          0.32
        )
        .fromTo(
          footerRef.current,
          { opacity: 0, y: 26 },
          { opacity: 1, y: 0, duration: 0.95, ease: 'power3.out' },
          0.48
        )
    }, rootRef)

    return () => ctx.revert()
  }, [phase])

  // Master Opening Choreography -> lands at EXACT natural CSS state of Section 1 (0px jump, zero blink!)
  useLayoutEffect(() => {
    if (phase !== 'opening') return

    const ctx = gsap.context(() => {
      // Ensure cover elements stay visible at the start of opening (since phase='closed' cleanup reverted them)
      gsap.set([headerRef.current, footerRef.current, cameraGroupRef.current], {
        opacity: 1,
        y: 0,
        scale: 1,
      })
      gsap.set([coverFloralLeftRef.current, coverFloralRightRef.current], {
        opacity: 0.95,
        y: 0,
      })

      // Pre-set starting transforms for open envelope layers (pixel-aligned)
      gsap.set([openInteriorRef.current, openPocketRef.current], { opacity: 0 })
      gsap.set(openFlapRef.current, {
        opacity: 0,
        scaleY: 0,
        transformOrigin: '50% 45.6%',
      })
      gsap.set(closedFlapRef.current, {
        scaleY: 1,
        transformOrigin: '50% 16.6%',
      })
      gsap.set(blankDoilyRef.current, {
        opacity: 0,
        y: 215,
        scale: 0.9,
      })
      gsap.set(ivoryVeilRef.current, { opacity: 0 })

      // Section 1 sits at its EXACT final layout coordinates underneath the cover/ivory veil
      gsap.set(openedContainerRef.current, { opacity: 0 })
      gsap.set(showInGroupRef.current, { scale: 0.84, y: 18 })
      gsap.set([openedFloralLeftRef.current, openedFloralRightRef.current], {
        opacity: 0,
        scale: 0.88,
      })
      gsap.set([verseTextRef.current, verseSourceRef.current], {
        opacity: 0,
        y: 8,
      })
      gsap.set(musicPlayerRef.current, { opacity: 0, y: 12 })

      const tl = gsap.timeline({
        defaults: { force3D: true },
        onComplete: () => {
          onOpenComplete()
        },
      })

      // STAGE 1 (0.00s – 0.55s): Header, Footer, Wax Seal & Florals fade cleanly; envelope lowers slightly
      tl.to(
        [
          headerRef.current,
          footerRef.current,
          coverFloralLeftRef.current,
          coverFloralRightRef.current,
        ],
        { opacity: 0, duration: 0.45, ease: 'power2.out' },
        0
      )
        .to(
          waxSealRef.current,
          { opacity: 0, scale: 0.88, duration: 0.36, ease: 'power2.out' },
          0
        )
        .to(
          cameraGroupRef.current,
          { y: 66, duration: 0.65, ease: 'power2.inOut' },
          0.06
        )

        // STAGE 2 (0.48s – 1.24s): Single unbroken smooth V-flap swing (sine.in -> sine.out)
        .to(
          openInteriorRef.current,
          { opacity: 1, duration: 0.16, ease: 'none' },
          0.46
        )
        .to(
          openPocketRef.current,
          { opacity: 1, duration: 0.34, ease: 'sine.inOut' },
          0.48
        )
        .to(
          closedPocketRef.current,
          { opacity: 0, duration: 0.34, ease: 'sine.inOut' },
          0.48
        )
        .to(
          closedFlapRef.current,
          { scaleY: 0, duration: 0.36, ease: 'sine.in' },
          0.48
        )
        .set(closedFlapRef.current, { opacity: 0 }, 0.84)
        .set(openFlapRef.current, { opacity: 1 }, 0.83)
        .to(
          openFlapRef.current,
          { scaleY: 1, duration: 0.44, ease: 'sine.out' },
          0.83
        )

        // STAGE 3 (0.94s – 2.28s): ONE single unbroken silky glide of Blank Lace Doily out of pocket
        .to(
          blankDoilyRef.current,
          { opacity: 1, duration: 0.22, ease: 'power1.out' },
          0.94
        )
        .to(
          blankDoilyRef.current,
          {
            y: -74,
            scale: 1,
            duration: 1.34,
            ease: 'power2.inOut',
          },
          0.94
        )

        // STAGE 4 (2.38s – 3.38s): Zoom deeply INTO the warm ivory center (#F7F3EC) of the lace doily
        .to(
          cameraGroupRef.current,
          {
            scale: 3.7,
            y: 355,
            duration: 1.0,
            ease: 'power2.inOut',
          },
          2.38
        )
        .to(
          ivoryVeilRef.current,
          {
            opacity: 1,
            duration: 0.36,
            ease: 'power1.inOut',
          },
          3.02
        )

        // STAGE 5 (3.42s): Swap cover out cleanly behind opaque ivory veil -> zero ghosting
        .set(coverOverlayRef.current, { opacity: 0, pointerEvents: 'none' }, 3.42)
        .set(openedContainerRef.current, { opacity: 1 }, 3.42)

        // STAGE 6 (3.58s – 4.55s): Pure ivory veil dissolves revealing Section 1 growing smoothly into its EXACT resting spot
        .to(
          ivoryVeilRef.current,
          {
            opacity: 0,
            duration: 0.72,
            ease: 'sine.inOut',
          },
          3.58
        )
        .to(
          showInGroupRef.current,
          {
            scale: 1,
            y: 0,
            duration: 0.95,
            ease: 'power3.out',
          },
          3.58
        )
        .to(
          [openedFloralLeftRef.current, openedFloralRightRef.current],
          {
            opacity: 0.95,
            scale: 1,
            duration: 0.85,
            stagger: 0.08,
            ease: 'power2.out',
          },
          3.68
        )
        .to(
          musicPlayerRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            ease: 'power2.out',
          },
          3.85
        )

        // STAGE 7 (4.15s – 5.05s): Verse text & QS. AR-RUM: 21 reveal softly on the doily
        .to(
          verseTextRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power2.out',
          },
          4.15
        )
        .to(
          verseSourceRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power2.out',
          },
          4.45
        )
    }, rootRef)

    return () => ctx.revert()
  }, [phase, onOpenComplete])

  return (
    <section
      ref={rootRef}
      id="hero"
      className={`relative flex w-full flex-col items-center justify-center overflow-hidden px-4 text-center select-none ${
        isClosed
          ? 'h-dvh max-h-dvh lg:h-[100cqh] lg:max-h-[100cqh]'
          : 'min-h-dvh lg:min-h-[100cqh] py-6 sm:py-8'
      }`}
    >
      {/* ==================== UNDERNEATH: SECTION 1 (EXACT IDENTICAL GEOMETRY in 'opening' & 'opened' -> 0px JUMP!) ==================== */}
      <div
        ref={openedContainerRef}
        className={`relative w-full flex-col items-center justify-center ${
          isClosed ? 'hidden' : 'flex'
        }`}
      >
        {/* Top-Left Burgundy Floral Spray */}
        <img
          ref={openedFloralLeftRef}
          src={ASSETS.floralCascadeImg}
          alt=""
          aria-hidden="true"
          className="animate-sway pointer-events-none absolute -top-10 -left-10 z-30 w-36 rotate-[-6deg] opacity-95 drop-shadow-[0_12px_20px_rgba(0,0,0,0.58)] will-change-transform"
        />

        {/* Bottom-Right Burgundy Floral Spray overlapping right corner of envelope */}
        <img
          ref={openedFloralRightRef}
          src={ASSETS.floralCascadeImg}
          alt=""
          aria-hidden="true"
          className="animate-sway-reverse pointer-events-none absolute bottom-[118px] sm:bottom-[125px] -right-10 z-30 w-38 -scale-x-100 rotate-[4deg] opacity-95 drop-shadow-[0_12px_20px_rgba(0,0,0,0.58)] will-change-transform"
        />

        {/* Section 1 Show-In Assembly (compact-friendly so even iPhone Safari fits 1 screen cleanly) */}
        <div
          ref={showInGroupRef}
          className="relative z-10 mx-auto flex h-[485px] sm:h-[545px] w-full max-w-[340px] flex-col items-center justify-end will-change-transform"
        >
          {/* Open Envelope Back */}
          <div className="pointer-events-none absolute bottom-0 left-1/2 z-10 w-[520px] sm:w-[560px] max-w-[162%] sm:max-w-[165%] -translate-x-1/2">
            <img
              src={ASSETS.envelopeOpenImg}
              alt="Amplop Terbuka"
              className="w-full drop-shadow-[0_18px_28px_rgba(0,0,0,0.6)]"
            />
          </div>

          {/* Lace Doily Oval resting cleanly above the burgundy V-cavity */}
          <div className="relative z-20 mb-[148px] sm:mb-[165px] w-[252px] sm:w-[285px]">
            <img
              src={ASSETS.laceDoilyImg}
              alt="Kartu Doily Ayat"
              className="w-full drop-shadow-[0_12px_22px_rgba(0,0,0,0.48)]"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-[54px] sm:px-[60px] py-12 sm:py-14 text-center text-[#2B0B12]">
              <p
                ref={verseTextRef}
                className="max-w-[144px] sm:max-w-[158px] font-serif text-[10.8px] sm:text-[11.5px] leading-[1.58] italic text-[#2B0B12]/90"
              >
                &ldquo;{WEDDING_DATA.verse.text}&rdquo;
              </p>
              <p
                ref={verseSourceRef}
                className="mt-2.5 sm:mt-3 font-serif text-[9px] sm:text-[9.5px] font-semibold uppercase tracking-[0.22em] text-[#2B0B12]"
              >
                {WEDDING_DATA.verse.source}
              </p>
            </div>
          </div>

          {/* Front Pocket Mask */}
          <div
            style={{
              clipPath:
                'polygon(21% 46%, 41.5% 61.8%, 58.5% 61.8%, 79% 46%, 79% 92%, 21% 92%)',
            }}
            className="pointer-events-none absolute bottom-0 left-1/2 z-[25] w-[520px] sm:w-[560px] max-w-[162%] sm:max-w-[165%] -translate-x-1/2"
          >
            <img
              src={ASSETS.envelopeOpenImg}
              alt=""
              aria-hidden="true"
              className="w-full"
            />
          </div>
        </div>

        {/* Inline Music Player */}
        <div
          ref={musicPlayerRef}
          className="relative z-10 mt-4 sm:mt-5 flex w-full max-w-[290px] flex-col items-center px-4"
        >
          <input
            type="range"
            min="0"
            max="100"
            step="0.5"
            value={progress}
            onChange={(e) => setProgress(Number(e.target.value))}
            aria-label="Posisi lagu"
            className="h-1 w-full cursor-pointer appearance-none rounded-full bg-[#C2A88C]/30 accent-[#E7D5C0]"
          />

          <div className="mt-4 grid w-full grid-cols-[1fr_auto_1fr] items-center text-[#E7D5C0]">
            <div className="flex items-center justify-end pr-4">
              <button
                type="button"
                onClick={() => setProgress(0)}
                aria-label="Ulang dari awal"
                className="cursor-pointer p-1.5 opacity-80 transition hover:opacity-100"
              >
                <SkipBack className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleMusic}
              aria-label={isPlaying ? 'Jeda lagu' : 'Putar lagu'}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#C2A88C]/50 bg-[#7A1E2C]/80 text-[#F7F3EC] shadow-[0_6px_16px_rgba(0,0,0,0.45)] transition hover:bg-[#932536]"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4 fill-current" />
              ) : (
                <Play className="h-4 w-4 translate-x-0.5 fill-current" />
              )}
            </button>

            <div className="flex items-center justify-start gap-3 pl-4">
              <button
                type="button"
                onClick={() => setProgress((p) => (p >= 90 ? 0 : p + 15))}
                aria-label="Putar lagi"
                className="cursor-pointer p-1.5 opacity-80 transition hover:opacity-100"
              >
                <SkipForward className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setLoopEnabled((v) => !v)}
                aria-label={
                  loopEnabled ? 'Matikan ulang otomatis' : 'Aktifkan ulang otomatis'
                }
                aria-pressed={loopEnabled}
                className={`cursor-pointer rounded-full p-1.5 transition ${
                  loopEnabled
                    ? 'text-[#E7D5C0] opacity-100'
                    : 'text-[#C2A88C]/45 hover:opacity-80'
                }`}
              >
                <Repeat className="h-4 w-4" />
              </button>
            </div>
          </div>

          <p className="mt-3 font-serif text-[12px] italic tracking-wide text-[#C2A88C]/85">
            Ketuk pemutar untuk mendengarkan lagu kami
          </p>
        </div>
      </div>

      {/* ==================== TOP OVERLAY: COVER & ENVELOPE OPENING STAGE ==================== */}
      {showCoverLayer && (
        <div
          ref={coverOverlayRef}
          className="absolute inset-x-0 top-0 z-40 h-dvh lg:h-[100cqh] overflow-hidden will-change-[opacity]"
        >
          {/* Crushed Burgundy Velvet Background */}
          <img
            src={ASSETS.velvetCoverBg}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center scale-[1.02]"
          />

          {/* Candlelight Glow & Vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 14% 4%, rgba(235, 168, 92, 0.34), transparent 32%), linear-gradient(180deg, rgba(18,3,7,0.42) 0%, rgba(24,4,9,0.14) 46%, rgba(16,2,6,0.68) 100%)',
            }}
          />

          {/* Left Cascading Floral (starts opacity-0 -> glides up smoothly on first load) */}
          <img
            ref={coverFloralLeftRef}
            src={ASSETS.floralCascadeImg}
            alt=""
            aria-hidden="true"
            className="animate-sway pointer-events-none absolute top-[26%] -left-7 z-[12] w-36 opacity-0 drop-shadow-[0_12px_20px_rgba(0,0,0,0.6)] will-change-transform"
          />

          {/* Right Cascading Floral (starts opacity-0 -> glides up smoothly on first load) */}
          <img
            ref={coverFloralRightRef}
            src={ASSETS.floralCascadeImg}
            alt=""
            aria-hidden="true"
            className="animate-sway-reverse pointer-events-none absolute -bottom-4 -right-6 z-[12] w-40 -scale-x-100 rotate-[4deg] opacity-0 drop-shadow-[0_12px_20px_rgba(0,0,0,0.6)] will-change-transform"
          />

          {/* Header (starts opacity-0 -> glides up smoothly on first load) */}
          <header
            ref={headerRef}
            className="pointer-events-none absolute inset-x-0 top-[6.5%] sm:top-[8.5%] z-30 flex flex-col items-center px-5 opacity-0 will-change-transform"
          >
            <p className="font-script text-[32px] sm:text-[35px] leading-none text-[#F7F3EC] drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]">
              We&apos;re
            </p>
            <p className="mt-1 font-serif text-[12px] sm:text-[13px] font-medium uppercase tracking-[0.34em] text-[#F7F3EC]/92 drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]">
              Getting Married
            </p>
            <h1 className="mt-1.5 font-script text-[40px] sm:text-[44px] leading-tight text-[#F7F3EC] drop-shadow-[0_3px_14px_rgba(0,0,0,0.7)]">
              {WEDDING_DATA.groom.nickName}{' '}
              <span className="text-[#C2A88C]">&amp;</span>{' '}
              {WEDDING_DATA.bride.nickName}
            </h1>
          </header>

          {/* CAMERA GROUP (starts opacity-0 -> rises smoothly from below on first load) */}
          <div className="absolute top-[50%] left-1/2 z-20 w-[88%] max-w-[335px] -translate-x-1/2 -translate-y-1/2">
            <div
              ref={cameraGroupRef}
              onClick={isClosed ? onStartOpen : undefined}
              role={isClosed ? 'button' : undefined}
              tabIndex={isClosed ? 0 : undefined}
              aria-label={isClosed ? 'Buka undangan' : undefined}
              onKeyDown={(e) => {
                if (isClosed && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault()
                  onStartOpen()
                }
              }}
              className={`group relative flex w-full items-center justify-center opacity-0 will-change-transform focus:outline-none ${
                isClosed ? 'cursor-pointer' : 'pointer-events-none'
              }`}
            >
              {/* Layer A: Open Envelope Velvet Cavity Back (pixel-aligned: bottom 1.9%, width 144.8%) */}
              <img
                ref={openInteriorRef}
                src={ASSETS.envelopeOpenImg}
                alt=""
                aria-hidden="true"
                style={{
                  clipPath: 'polygon(21% 45.2%, 79% 45.2%, 79% 92%, 21% 92%)',
                }}
                className="pointer-events-none absolute bottom-[1.9%] left-1/2 z-10 w-[144.8%] max-w-none -translate-x-1/2 opacity-0"
              />

              {/* Layer B: Open Envelope Unfolding Velvet-and-Lace Top V-Flap */}
              <img
                ref={openFlapRef}
                src={ASSETS.envelopeOpenImg}
                alt=""
                aria-hidden="true"
                style={{
                  clipPath: 'polygon(21% 8%, 79% 8%, 79% 46%, 21% 46%)',
                }}
                className="pointer-events-none absolute bottom-[1.9%] left-1/2 z-[14] w-[144.8%] max-w-none -translate-x-1/2 opacity-0 will-change-transform"
              />

              {/* Layer C: CLIPPED POCKET SLOT -> Blank Lace Doily rises high upward */}
              <div className="pointer-events-none absolute inset-x-0 -top-[340px] bottom-[16.3%] z-20 flex items-end justify-center overflow-hidden">
                <img
                  ref={blankDoilyRef}
                  src={ASSETS.laceDoilyImg}
                  alt=""
                  aria-hidden="true"
                  className="w-[78%] opacity-0 will-change-transform"
                />
              </div>

              {/* Layer D: Open Envelope Front Pocket Mask */}
              <img
                ref={openPocketRef}
                src={ASSETS.envelopeOpenImg}
                alt=""
                aria-hidden="true"
                style={{
                  clipPath:
                    'polygon(21% 45.5%, 41.5% 61.8%, 58.5% 61.8%, 79% 45.5%, 79% 92%, 21% 92%)',
                }}
                className="pointer-events-none absolute bottom-[1.9%] left-1/2 z-30 w-[144.8%] max-w-none -translate-x-1/2 opacity-0"
              />

              {/* Layer E: Closed Envelope Lower Pocket */}
              <img
                ref={closedPocketRef}
                src={ASSETS.envelopeClosedImg}
                alt="Amplop Undangan Tertutup"
                style={{
                  clipPath: isClosed
                    ? 'none'
                    : 'polygon(9% 16.4%, 50% 67.5%, 91% 16.4%, 91% 85%, 9% 85%)',
                }}
                className="relative z-[32] w-full drop-shadow-[0_18px_28px_rgba(0,0,0,0.68)] transition-transform duration-500 group-hover:scale-[1.015]"
              />

              {/* Layer F: Closed Envelope Top V-Flap */}
              <img
                ref={closedFlapRef}
                src={ASSETS.envelopeClosedImg}
                alt=""
                aria-hidden="true"
                style={{
                  clipPath: 'polygon(9% 16%, 91% 16%, 50% 68.5%)',
                }}
                className="pointer-events-none absolute inset-0 z-[36] w-full will-change-transform"
              />

              {/* Layer G: Burgundy Wax Seal + Embossed Monogram */}
              <div className="pointer-events-none absolute left-1/2 top-[59%] z-40 h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2">
                <div
                  ref={waxSealRef}
                  className="relative flex h-full w-full items-center justify-center transition-transform duration-300 group-hover:scale-108 will-change-transform"
                >
                  <img
                    src={ASSETS.waxSealImg}
                    alt=""
                    className="h-full w-full object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.55)]"
                  />
                  <span className="seal-emboss absolute -translate-x-[3px] translate-y-[1px] font-script text-[21px] leading-none">
                    {WEDDING_DATA.monogram}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Prompt & Guest Name (starts opacity-0 -> glides up smoothly on first load) */}
          <footer
            ref={footerRef}
            className="absolute inset-x-0 bottom-[max(22px,env(safe-area-inset-bottom))] sm:bottom-[5%] z-30 flex flex-col items-center px-5 pb-1 opacity-0 will-change-transform"
          >
            <button
              type="button"
              onClick={isClosed ? onStartOpen : undefined}
              className="cursor-pointer font-serif text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.28em] text-[#F7F3EC]/90 transition hover:text-[#C2A88C]"
            >
              Ketuk Amplop Untuk Membuka
            </button>

            <div className="mt-3 sm:mt-4 flex flex-col items-center">
              <p className="font-serif text-[12.5px] sm:text-[13px] text-[#F7F3EC]/78">
                Kepada Yth. Bapak/Ibu/Saudara/i
              </p>
              <p className="mt-0.5 font-script text-[29px] sm:text-[32px] leading-[1.18] text-[#F7F3EC] drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
                {guestName}
              </p>
            </div>
          </footer>
        </div>
      )}

      {/* ==================== PURE IVORY PAPER VEIL (#F7F3EC) BETWEEN ZOOM-IN & SECTION 1 ==================== */}
      {showCoverLayer && (
        <div
          ref={ivoryVeilRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-50 h-dvh lg:h-[100cqh] bg-[#F7F3EC] opacity-0 will-change-[opacity]"
        />
      )}
    </section>
  )
}
