import { motion } from 'framer-motion'
import { ASSETS } from '../data/weddingData'
import OpeningEnvelopeStage from './OpeningEnvelopeStage'
import CoupleSection from './sections/CoupleSection'
import EventSection from './sections/EventSection'
import DressCodeSection from './sections/DressCodeSection'
import LoveStorySection from './sections/LoveStorySection'
import GallerySection from './sections/GallerySection'
import GiftSection from './sections/GiftSection'
import RsvpSection from './sections/RsvpSection'
import ClosingSection from './sections/ClosingSection'

function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex max-w-[200px] items-center justify-center gap-3 py-1 opacity-60"
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C2A88C]/60" />
      <span className="h-1.5 w-1.5 rotate-45 border border-[#C2A88C]/80" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C2A88C]/60" />
    </div>
  )
}

export default function InvitationContent({
  guestName,
  phase,
  onStartOpen,
  onOpenComplete,
  isPlaying,
  onToggleMusic,
}) {
  const isOpened = phase === 'opened'

  return (
    <div
      className="relative flex min-h-full w-full max-w-full flex-1 flex-col overflow-x-hidden text-[#F7F3EC]"
      style={{
        backgroundColor: '#2A0810',
        backgroundImage: `linear-gradient(180deg, rgba(26,4,9,0.22) 0%, rgba(26,4,9,0.14) 50%, rgba(20,3,7,0.38) 100%), url(${ASSETS.velvetTextureBg})`,
        backgroundSize: '100% auto',
        backgroundRepeat: 'repeat-y',
        backgroundPosition: 'top center',
      }}
    >
      {/* Continuous Cover -> GSAP Opening Envelope -> Section 1 Show-In */}
      <OpeningEnvelopeStage
        guestName={guestName}
        phase={phase}
        onStartOpen={onStartOpen}
        onOpenComplete={onOpenComplete}
        isPlaying={isPlaying}
        onToggleMusic={onToggleMusic}
      />

      {/* Sections 2–10 smoothly unlock once the envelope opening animation completes */}
      {isOpened && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
        >
          <SectionDivider />
          <CoupleSection />
          <SectionDivider />
          <EventSection />
          <SectionDivider />
          <DressCodeSection />
          <LoveStorySection />
          <SectionDivider />
          <GallerySection />
          <SectionDivider />
          <GiftSection />
          <SectionDivider />
          <RsvpSection defaultGuestName={guestName} />
          <ClosingSection />
        </motion.div>
      )}
    </div>
  )
}
