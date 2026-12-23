import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ASSETS, WEDDING_DATA } from '../../data/weddingData'

/**
 * Scroll-triggered Closing Envelope Section matching the reference:
 * - Crushed burgundy velvet backdrop + top-left cascading burgundy floral spray.
 * - When scrolled into view, the closed envelope seamlessly swings open (0px-aligned scaleY hinge)
 *   and the ornate velvet & antique gold oval card (already carrying the closing text)
 *   glides smoothly upward in one unbroken motion out of the clipped envelope pocket.
 */
export default function ClosingSection() {
  const { groom, bride } = WEDDING_DATA
  const [triggered, setTriggered] = useState(false)

  const footerRef = useRef(null)
  const closedPocketRef = useRef(null)
  const closedFlapRef = useRef(null)
  const openInteriorRef = useRef(null)
  const openFlapRef = useRef(null)
  const openPocketRef = useRef(null)
  const closingCardRef = useRef(null)

  // Detect when closing section scrolls into view (works inside both desktop phone frame and mobile window)
  useEffect(() => {
    const node = footerRef.current
    if (!node || triggered) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setTriggered(true)
            observer.disconnect()
            break
          }
        }
      },
      { threshold: 0.35 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [triggered])

  // Play smooth envelope-open + oval card rise once scrolled into view
  useLayoutEffect(() => {
    if (!triggered) return

    const ctx = gsap.context(() => {
      // Explicit starting values inside the triggered context so cleanup never resets them
      gsap.set([openInteriorRef.current, openPocketRef.current], { opacity: 0 })
      gsap.set(openFlapRef.current, {
        opacity: 0,
        scaleY: 0,
        transformOrigin: '50% 45.6%',
      })
      gsap.set(closedFlapRef.current, {
        opacity: 1,
        scaleY: 1,
        transformOrigin: '50% 16.6%',
      })
      gsap.set(closingCardRef.current, {
        opacity: 0,
        y: 235,
        scale: 0.88,
      })

      const tl = gsap.timeline({ defaults: { force3D: true } })

      // 1. Unbroken smooth V-flap swing open (sine.in -> sine.out)
      tl.to(
        openInteriorRef.current,
        { opacity: 1, duration: 0.16, ease: 'none' },
        0.15
      )
        .to(
          openPocketRef.current,
          { opacity: 1, duration: 0.34, ease: 'sine.inOut' },
          0.18
        )
        .to(
          closedPocketRef.current,
          { opacity: 0, duration: 0.34, ease: 'sine.inOut' },
          0.18
        )
        .to(
          closedFlapRef.current,
          { scaleY: 0, duration: 0.38, ease: 'sine.in' },
          0.18
        )
        .set(closedFlapRef.current, { opacity: 0 }, 0.56)
        .set(openFlapRef.current, { opacity: 1 }, 0.55)
        .to(
          openFlapRef.current,
          { scaleY: 1, duration: 0.46, ease: 'sine.out' },
          0.55
        )

        // 2. Single continuous silky glide of the ornate oval card (with closing text already visible!)
        .to(
          closingCardRef.current,
          { opacity: 1, duration: 0.24, ease: 'power1.out' },
          0.66
        )
        .to(
          closingCardRef.current,
          {
            y: -178,
            scale: 1,
            duration: 1.35,
            ease: 'power2.inOut',
          },
          0.66
        )
    }, footerRef)

    return () => ctx.revert()
  }, [triggered])

  return (
    <footer
      ref={footerRef}
      className="relative flex min-h-[750px] w-full flex-col items-center justify-end overflow-hidden px-2 pt-28 pb-0 text-center select-none"
    >
      {/* Crushed Burgundy Velvet Backdrop (bookending the Cover Screen) */}
      <img
        src={ASSETS.velvetCoverBg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Soft Top Blend Gradient & Edge Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(42,8,16,0.92) 0%, rgba(30,5,11,0.28) 18%, rgba(20,3,8,0.18) 65%, rgba(16,2,6,0.58) 100%)',
        }}
      />

      {/* Top-Left Cascading Burgundy Floral Spray (matching reference) */}
      <img
        src={ASSETS.floralCascadeImg}
        alt=""
        aria-hidden="true"
        className="animate-sway pointer-events-none absolute -top-2 -left-7 z-30 w-36 rotate-[-4deg] opacity-95 drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)]"
      />

      {/* Closing Envelope & Rising Ornate Velvet-Gold Oval Card Assembly */}
      <div className="relative z-20 mt-auto flex w-[106%] max-w-[405px] translate-y-4 items-center justify-center">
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

        {/* Layer C: CLIPPED POCKET SLOT -> Ornate Velvet & Gold Oval Card (text ALREADY on card!) rises smoothly upward */}
        <div className="pointer-events-none absolute inset-x-0 -top-[435px] bottom-[16.3%] z-20 flex items-end justify-center overflow-hidden">
          <div
            ref={closingCardRef}
            className="relative flex w-[84%] items-center justify-center opacity-0 will-change-transform"
          >
            <img
              src={ASSETS.ovalGoldFrameImg}
              alt="Kartu Ucapan Penutup"
              className="w-full drop-shadow-[0_18px_30px_rgba(0,0,0,0.72)]"
            />

            {/* Closing Text Printed Strictly Inside the Deep Burgundy Velvet Oval */}
            <div className="absolute inset-0 flex flex-col items-center justify-center px-[76px] py-16 text-center text-[#F7F3EC]">
              <p className="max-w-[146px] font-serif text-[10.5px] leading-[1.52] text-[#F7F3EC]/94">
                Merupakan suatu kebahagiaan bagi kami apabila
                Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.
              </p>

              <p className="mt-3 max-w-[146px] font-serif text-[10px] italic leading-snug text-[#E7D5C0]/94">
                Wassalamu&apos;alaikum
                <br />
                Warahmatullahi Wabarakatuh
              </p>

              <div className="mt-3 flex flex-col items-center leading-none">
                <span className="font-script text-[32px] leading-[1.04] text-[#F7F3EC] drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]">
                  {groom.nickName}
                </span>
                <span className="my-0.5 font-script text-[16px] leading-none text-[#C2A88C]">
                  &amp;
                </span>
                <span className="font-script text-[32px] leading-[1.04] text-[#F7F3EC] drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]">
                  {bride.nickName}
                </span>
              </div>
            </div>
          </div>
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

        {/* Layer E: Closed Envelope Base Sizing Anchor & Lower Pocket */}
        <img
          ref={closedPocketRef}
          src={ASSETS.envelopeClosedImg}
          alt="Amplop Penutup"
          style={{
            clipPath: triggered
              ? 'polygon(9% 16.4%, 50% 67.5%, 91% 16.4%, 91% 85%, 9% 85%)'
              : 'none',
          }}
          className="relative z-[32] w-full drop-shadow-[0_18px_28px_rgba(0,0,0,0.68)]"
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
      </div>
    </footer>
  )
}
