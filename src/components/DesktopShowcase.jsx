import { motion } from 'framer-motion'
import { WEDDING_DATA } from '../data/weddingData'

function AvatarCircle({ person }) {
  return (
    <div className="relative h-16 w-16 rounded-full p-[2.5px] bg-gradient-to-tr from-[#C2A88C] via-[#E7B7A0] to-[#7A1E2C] shadow-[0_8px_22px_rgba(0,0,0,0.45)]">
      <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-gradient-to-b from-[#4B1220] to-[#23060D] border border-[#2A0810]">
        {person.photo ? (
          <img
            src={person.photo}
            alt={person.nickName}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="font-script text-3xl text-[#E7D5C0] translate-y-0.5 select-none">
            {person.initials}
          </span>
        )}
      </div>
    </div>
  )
}

export default function DesktopShowcase() {
  const { brandTag, groom, bride, coupleShort, dateDisplay, venueShort, desktopQuote } =
    WEDDING_DATA

  return (
    <aside
      aria-label="Wedding Overview"
      className="relative hidden lg:flex w-[440px] xl:w-[490px] h-full flex-col justify-between py-12 select-none"
    >
      {/* Oversized subtle couple watermark anchored at bottom-right of left column (matching mockup) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-4 -right-10 font-display text-[96px] xl:text-[112px] font-bold uppercase leading-[0.88] tracking-tight text-[#F7F3EC]/[0.05] text-right"
      >
        <div>{groom.nickName}</div>
        <div>&amp; {bride.nickName}</div>
      </div>

      {/* Top Brand Label */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10"
      >
        <p className="font-serif text-[11px] font-medium uppercase tracking-[0.3em] text-[#C2A88C]/90">
          {brandTag}
        </p>
        <p className="mt-1 font-display text-sm font-medium text-[#F7F3EC]/85">
          {coupleShort}
        </p>
      </motion.div>

      {/* Center Editorial Block */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="relative z-10 my-auto max-w-[410px]"
      >
        <p className="font-serif text-[11.5px] uppercase tracking-[0.28em] text-[#C2A88C]/85">
          The Wedding Of
        </p>

        <h1 className="mt-2 font-display text-5xl xl:text-[52px] font-bold tracking-tight text-[#F7F3EC] leading-[1.08]">
          {groom.nickName} <span className="text-[#F7F3EC]">&amp;</span>{' '}
          {bride.nickName}
        </h1>

        <p className="mt-3 font-serif text-[15.5px] text-[#F7F3EC]/85 tracking-wide">
          {dateDisplay} <span className="mx-1.5 text-[#C2A88C]">•</span>{' '}
          {venueShort}
        </p>

        {/* Two Circular Avatars */}
        <div className="mt-6 flex items-center gap-4">
          <AvatarCircle person={bride} />
          <AvatarCircle person={groom} />
        </div>

        {/* Dashed Pill Quote Box */}
        <div className="mt-7 rounded-[28px] border border-dashed border-[#C2A88C]/40 bg-[#1C040A]/40 px-6 py-4 backdrop-blur-[2px]">
          <p className="font-serif text-[14.5px] leading-relaxed text-[#F7F3EC]/88">
            {desktopQuote}
          </p>
        </div>
      </motion.div>

      {/* Bottom Spacer matching mockup vertical balance */}
      <div className="h-6" aria-hidden="true" />
    </aside>
  )
}
