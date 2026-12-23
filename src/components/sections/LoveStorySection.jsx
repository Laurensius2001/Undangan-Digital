import { Heart } from 'lucide-react'
import { ASSETS, WEDDING_DATA } from '../../data/weddingData'
import SectionReveal from '../SectionReveal'

export default function LoveStorySection() {
  const { loveStory, groom, bride, monogram } = WEDDING_DATA

  return (
    <section id="story" className="relative px-6 py-12">
      {/* Tilted Vintage Polaroid Frame (matching reference) */}
      <SectionReveal className="mx-auto flex max-w-[235px] flex-col items-center">
        <div className="-rotate-2 bg-[#F7F3EC] p-2 shadow-[0_18px_34px_rgba(0,0,0,0.65)] transition-transform duration-500 hover:rotate-0">
          <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#3D0E19] via-[#2A0810] to-[#170307]">
            <img
              src={ASSETS.velvetCoverBg}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover opacity-55 grayscale contrast-110"
            />
            <div className="relative z-10 flex flex-col items-center px-4 text-center">
              <span className="font-script text-[36px] leading-none text-[#F7F3EC] drop-shadow">
                {monogram}
              </span>
              <span className="mt-1 font-serif text-[10px] uppercase tracking-[0.26em] text-[#E7D5C0]/85">
                {groom.nickName} &amp; {bride.nickName}
              </span>
            </div>
          </div>
        </div>

        {/* Script Section Title + Hairline Divider */}
        <h2 className="mt-7 font-script text-[42px] leading-tight text-[#F7F3EC]">
          Love Story
        </h2>
        <div className="mt-1 h-px w-14 bg-gradient-to-r from-transparent via-[#C2A88C]/75 to-transparent" />
      </SectionReveal>

      {/* Left Vertical Heart-Marker Timeline */}
      <div className="relative mx-auto mt-8 max-w-[320px] pl-6">
        {/* Continuous vertical timeline line */}
        <div
          aria-hidden="true"
          className="absolute bottom-3 left-[6px] top-3 w-px bg-gradient-to-b from-[#C2A88C]/60 via-[#C2A88C]/35 to-transparent"
        />

        <div className="flex flex-col gap-7">
          {loveStory.map((chapter, idx) => (
            <SectionReveal
              key={chapter.title}
              delay={idx * 0.08}
              className="relative text-left"
            >
              {/* Small Heart Marker */}
              <span
                aria-hidden="true"
                className="absolute -left-6 top-2.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#2A0810]"
              >
                <Heart className="h-2.5 w-2.5 fill-[#F7F3EC] text-[#F7F3EC]" />
              </span>

              <h3 className="font-script text-[28px] leading-snug text-[#F7F3EC]">
                {chapter.title}
              </h3>
              <p className="mt-0.5 font-serif text-[11px] tracking-[0.22em] text-[#C2A88C]">
                {chapter.year}
              </p>
              <p className="mt-2 font-serif text-[13.5px] leading-[1.68] text-[#F7F3EC]/85">
                {chapter.story}
              </p>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
