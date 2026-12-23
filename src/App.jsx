import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ReactLenis } from 'lenis/react'
import DesktopShowcase from './components/DesktopShowcase'
import InvitationContent from './components/InvitationContent'
import Preloader from './components/Preloader'
import { getGuestNameFromUrl } from './data/weddingData'

const LENIS_OPTIONS = {
  lerp: 0.085,
  duration: 1.15,
  smoothWheel: true,
  wheelMultiplier: 0.9,
  touchMultiplier: 1.4,
  autoRaf: true,
}

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 1024px)').matches
      : false
  )

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = (e) => setIsDesktop(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return isDesktop
}

export default function App() {
  const isDesktop = useIsDesktop()
  const guestName = useMemo(() => getGuestNameFromUrl(), [])
  const [isLoaded, setIsLoaded] = useState(false)
  const [phase, setPhase] = useState('closed') // 'closed' | 'opening' | 'opened'
  const [isPlaying, setIsPlaying] = useState(false)

  const isOpened = phase === 'opened'

  const handleReady = useCallback(() => {
    setIsLoaded(true)
  }, [])

  const handleStartOpen = useCallback(() => {
    setPhase((prev) => {
      if (prev !== 'closed') return prev
      return 'opening'
    })
    setIsPlaying(true)
  }, [])

  const handleOpenComplete = useCallback(() => {
    setPhase('opened')
  }, [])

  // Strictly lock mobile viewport to 1 exact screen (zero scroll & zero iOS bounce) while cover/preloader is active
  useEffect(() => {
    if (isDesktop) return
    const locked = !isOpened || !isLoaded
    document.documentElement.style.overflow = locked ? 'hidden' : ''
    document.documentElement.style.height = locked ? '100dvh' : ''
    document.body.style.overflow = locked ? 'hidden' : ''
    document.body.style.height = locked ? '100dvh' : ''
    document.body.style.overscrollBehavior = locked ? 'none' : ''
    return () => {
      document.documentElement.style.overflow = ''
      document.documentElement.style.height = ''
      document.body.style.overflow = ''
      document.body.style.height = ''
      document.body.style.overscrollBehavior = ''
    }
  }, [isDesktop, isOpened, isLoaded])

  /* Desktop Split-Screen Layout (Balanced centered split matching mockup) */
  if (isDesktop) {
    return (
      <>
        <AnimatePresence>
          {!isLoaded && <Preloader onReady={handleReady} />}
        </AnimatePresence>

        <div
          className="relative flex h-dvh w-full items-center justify-center overflow-hidden bg-[#2A0810] text-[#F7F3EC]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 28% 35%, rgba(122, 30, 44, 0.32), transparent 55%), radial-gradient(circle at 70% 50%, rgba(122, 30, 44, 0.2), transparent 50%)',
          }}
        >
          <div className="relative z-10 flex h-full w-full max-w-[1180px] items-center justify-center gap-12 xl:gap-20 px-10">
            <DesktopShowcase />

            {/* Right Phone Mockup Stage */}
            <main className="relative flex items-center justify-center py-4">
              {/* Sleek Realistic Phone Shell */}
              <div className="phone-frame-shadow relative z-10 flex h-[min(845px,94dvh)] w-[min(395px,44.5dvh)] min-w-[355px] flex-col rounded-[48px] bg-[#141720] p-[9px]">
                {/* Side Hardware Buttons */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[3px] top-28 h-10 w-[3px] rounded-l bg-[#282E3B]"
                />
                <span
                  aria-hidden="true"
                  className="absolute -left-[3px] top-42 h-12 w-[3px] rounded-l bg-[#282E3B]"
                />
                <span
                  aria-hidden="true"
                  className="absolute -right-[3px] top-36 h-16 w-[3px] rounded-r bg-[#282E3B]"
                />

                {/* Inner Phone Screen */}
                <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[39px] bg-[#2A0810]">
                  <ReactLenis
                    options={LENIS_OPTIONS}
                    className={`lenis-phone no-scrollbar h-full w-full ${
                      isOpened ? 'overflow-y-auto' : 'overflow-hidden'
                    }`}
                  >
                    <InvitationContent
                      guestName={guestName}
                      phase={phase}
                      onStartOpen={handleStartOpen}
                      onOpenComplete={handleOpenComplete}
                      isPlaying={isPlaying}
                      onToggleMusic={() => setIsPlaying((p) => !p)}
                    />
                  </ReactLenis>
                </div>
              </div>
            </main>
          </div>
        </div>
      </>
    )
  }

  /* Mobile Full-Screen Edge-to-Edge Layout (Exact 100dvh locked cover -> smooth Lenis scroll once opened, zero remount) */
  return (
    <>
      <AnimatePresence>
        {!isLoaded && <Preloader onReady={handleReady} />}
      </AnimatePresence>

      <ReactLenis root options={LENIS_OPTIONS}>
        <main
          className={`relative w-full bg-[#2A0810] text-[#F7F3EC] ${
            isOpened ? 'min-h-dvh' : 'h-dvh max-h-dvh overflow-hidden'
          }`}
        >
          <InvitationContent
            guestName={guestName}
            phase={phase}
            onStartOpen={handleStartOpen}
            onOpenComplete={handleOpenComplete}
            isPlaying={isPlaying}
            onToggleMusic={() => setIsPlaying((p) => !p)}
          />
        </main>
      </ReactLenis>
    </>
  )
}
