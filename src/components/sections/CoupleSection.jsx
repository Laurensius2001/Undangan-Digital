import { ASSETS, WEDDING_DATA } from '../../data/weddingData'
import SectionReveal from '../SectionReveal'

function SparkleStar({ className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
    </svg>
  )
}

function CoupleRow({ person, photoSide = 'left', delay = 0 }) {
  const isPhotoLeft = photoSide === 'left'

  const portraitBlock = (
    <div className="relative mx-auto flex w-[144px] sm:w-[152px] shrink-0 items-center justify-center">
      {/* Subtle 4-point Champagne Sparkle Accents matching reference */}
      <SparkleStar
        className={`pointer-events-none absolute z-30 h-3 w-3 text-[#C2A88C]/85 ${
          isPhotoLeft ? '-right-1 top-3' : '-left-1 top-3'
        }`}
      />
      <SparkleStar
        className={`pointer-events-none absolute z-30 h-2.5 w-2.5 text-[#C2A88C]/75 ${
          isPhotoLeft ? 'left-0 bottom-2' : 'right-0 bottom-2'
        }`}
      />

      {/* Ornate Velvet & Gold Oval Frame */}
      <img
        src={ASSETS.ovalGoldFrameImg}
        alt={`Bingkai ${person.fullName}`}
        className="relative z-10 w-full drop-shadow-[0_12px_22px_rgba(0,0,0,0.6)]"
      />

      <div
        className="absolute inset-[13.5%] z-20 flex items-center justify-center overflow-hidden border border-[#C2A88C]/35 bg-gradient-to-b from-[#4A1120] to-[#23060C]"
        style={{ borderRadius: '50% / 50%' }}
      >
        {person.photo ? (
          <img
            src={person.photo}
            alt={person.fullName}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="font-script text-5xl text-[#E7D5C0]">
            {person.initials}
          </span>
        )}
      </div>
    </div>
  )

  const infoBlock = (
    <div
      className={`flex flex-col justify-center ${
        isPhotoLeft ? 'items-start text-left pl-1' : 'items-end text-right pr-1'
      }`}
    >
      <h3 className="font-script text-[31px] leading-[1.12] text-[#F7F3EC]">
        {person.fullName}
      </h3>

      <p className="mt-2.5 font-serif text-[12px] text-[#C2A88C]/90">
        {person.role}
      </p>

      <p className="mt-1 font-serif text-[13px] leading-[1.5] text-[#F7F3EC]/90">
        {person.father} <span className="text-[#C2A88C]">&amp;</span>
        <br />
        {person.mother}
      </p>

      <a
        href={`https://instagram.com/${person.instagram.replace('@', '')}`}
        target="_blank"
        rel="noreferrer"
        className="mt-2.5 inline-block font-serif text-[12.5px] tracking-wide text-[#C2A88C]/90 transition hover:text-[#F7F3EC]"
      >
        {person.instagram}
      </a>
    </div>
  )

  return (
    <SectionReveal
      delay={delay}
      className={`grid w-full items-center gap-3.5 ${
        isPhotoLeft
          ? 'grid-cols-[144px_1fr] sm:grid-cols-[152px_1fr]'
          : 'grid-cols-[1fr_144px] sm:grid-cols-[1fr_152px]'
      }`}
    >
      {isPhotoLeft ? (
        <>
          {portraitBlock}
          {infoBlock}
        </>
      ) : (
        <>
          {infoBlock}
          {portraitBlock}
        </>
      )}
    </SectionReveal>
  )
}

export default function CoupleSection() {
  const { groom, bride } = WEDDING_DATA

  return (
    <section id="mempelai" className="relative px-5 py-12 text-center">
      <SectionReveal className="mx-auto max-w-xs">
        <p
          dir="rtl"
          className="font-serif text-[22px] leading-relaxed text-[#E7D5C0]"
        >
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </p>
        <p className="mt-3 font-serif text-[13.5px] leading-relaxed text-[#F7F3EC]/80">
          Dengan memohon rahmat dan ridho Allah SWT, kami mengundang
          Bapak/Ibu/Saudara/i untuk hadir pada pernikahan kami:
        </p>
      </SectionReveal>

      <div className="mx-auto mt-10 flex max-w-[355px] flex-col items-center gap-7">
        {/* Groom: Photo Left, Text Right */}
        <CoupleRow person={groom} photoSide="left" delay={0.05} />

        {/* Clean Centered Ampersand */}
        <SectionReveal className="py-0.5">
          <span className="font-script text-[38px] leading-none text-[#C2A88C]">
            &amp;
          </span>
        </SectionReveal>

        {/* Bride: Text Left (right-aligned), Photo Right */}
        <CoupleRow person={bride} photoSide="right" delay={0.1} />
      </div>
    </section>
  )
}
