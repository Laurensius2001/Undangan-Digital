import { useEffect, useState } from 'react'
import { CalendarPlus, MapPin } from 'lucide-react'
import { ASSETS, WEDDING_DATA } from '../../data/weddingData'
import SectionReveal from '../SectionReveal'

function getTimeRemaining(targetISO) {
  const diff = Math.max(0, new Date(targetISO).getTime() - Date.now())
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)
  return { days, hours, minutes, seconds }
}

export default function EventSection() {
  const [countdown, setCountdown] = useState(() =>
    getTimeRemaining(WEDDING_DATA.targetDateISO)
  )

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getTimeRemaining(WEDDING_DATA.targetDateISO))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [])

  const countdownUnits = [
    { label: 'HARI', value: countdown.days },
    { label: 'JAM', value: countdown.hours },
    { label: 'MENIT', value: countdown.minutes },
    { label: 'DETIK', value: countdown.seconds },
  ]

  const [akad, resepsi] = WEDDING_DATA.events

  return (
    <section id="acara" className="relative overflow-x-hidden px-5 py-12 text-center">
      {/* Classical Estate Architectural Illustration (transparent, no box background) */}
      <SectionReveal className="mx-auto max-w-[335px]">
        <img
          src={ASSETS.venueIllustrationImg}
          alt="Ilustrasi Lokasi Acara"
          className="mx-auto mb-6 w-full object-contain drop-shadow-[0_10px_22px_rgba(0,0,0,0.45)]"
        />

        <h2 className="font-script text-[44px] leading-tight text-[#F7F3EC]">
          Save the Date
        </h2>
      </SectionReveal>

      {/* Editorial Date Lockup: MEI | Akad Nikah · 22 · Resepsi Nikah | 2027 */}
      <SectionReveal delay={0.06} className="mx-auto mt-5 max-w-[330px]">
        <p className="font-serif text-[12px] font-medium uppercase tracking-[0.38em] text-[#C2A88C]">
          {WEDDING_DATA.monthLabel}
        </p>

        <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2.5 sm:gap-3 border-y border-[#C2A88C]/30 py-4">
          <div className="min-w-0 text-right pr-0.5 sm:pr-1">
            <p className="font-script text-[20px] sm:text-[22px] leading-tight text-[#F7F3EC]">
              {akad.title}
            </p>
            <p className="mt-0.5 font-serif text-[10.5px] sm:text-[11px] leading-snug text-[#E7D5C0]/80">
              {akad.timeShort}
            </p>
          </div>

          <div className="border-x border-[#C2A88C]/30 px-3 sm:px-4">
            <span className="font-display text-[40px] sm:text-[46px] font-semibold leading-none text-[#F7F3EC]">
              {WEDDING_DATA.dayNumber}
            </span>
          </div>

          <div className="min-w-0 text-left pl-0.5 sm:pl-1">
            <p className="font-script text-[20px] sm:text-[22px] leading-tight text-[#F7F3EC]">
              {resepsi.title}
            </p>
            <p className="mt-0.5 font-serif text-[10.5px] sm:text-[11px] leading-snug text-[#E7D5C0]/80">
              {resepsi.timeShort}
            </p>
          </div>
        </div>

        <p className="mt-3 font-serif text-[13px] font-medium tracking-[0.36em] text-[#C2A88C]">
          {WEDDING_DATA.yearLabel}
        </p>
      </SectionReveal>

      {/* 4-Column Live Countdown */}
      <SectionReveal
        delay={0.1}
        className="mx-auto mt-6 grid max-w-[320px] grid-cols-4 gap-2.5"
      >
        {countdownUnits.map((unit) => (
          <div
            key={unit.label}
            className="flex flex-col items-center rounded-xl border border-[#C2A88C]/30 bg-[#1B0409]/70 px-2 py-3 backdrop-blur-xs"
          >
            <span className="font-display text-xl font-semibold text-[#F7F3EC] tabular-nums">
              {String(unit.value).padStart(2, '0')}
            </span>
            <span className="mt-0.5 font-serif text-[9.5px] uppercase tracking-[0.2em] text-[#C2A88C]">
              {unit.label}
            </span>
          </div>
        ))}
      </SectionReveal>

      {/* Primary Save Date CTA */}
      <SectionReveal delay={0.14} className="mt-6">
        <a
          href={WEDDING_DATA.calendarUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-[#C2A88C]/50 bg-[#7A1E2C]/85 px-6 py-2.5 font-serif text-[11.5px] font-medium uppercase tracking-[0.26em] text-[#F7F3EC] shadow-[0_10px_22px_rgba(0,0,0,0.45)] transition hover:bg-[#932536]"
        >
          <CalendarPlus className="h-3.5 w-3.5 text-[#E7D5C0]" />
          Simpan Tanggal
        </a>
      </SectionReveal>

      {/* Detailed Event Cards: Akad Nikah & Resepsi Nikah */}
      <div className="mx-auto mt-9 flex max-w-[330px] flex-col gap-5">
        {WEDDING_DATA.events.map((event, idx) => (
          <SectionReveal
            key={event.id}
            delay={0.06 * (idx + 1)}
            className="rounded-2xl border border-[#C2A88C]/30 bg-[#1E050B]/70 px-5 py-6 text-center shadow-[0_14px_28px_rgba(0,0,0,0.45)] backdrop-blur-xs"
          >
            <h3 className="font-script text-[36px] leading-tight text-[#F7F3EC]">
              {event.title}
            </h3>
            <div className="mx-auto my-2.5 h-px w-10 bg-[#C2A88C]/50" />

            <p className="font-serif text-[14.5px] font-medium text-[#E7D5C0]">
              {event.date}
            </p>
            <p className="mt-1 font-serif text-[13px] text-[#C2A88C]">
              {event.time}
            </p>

            <div className="mt-4">
              <p className="font-serif text-[12px] font-semibold uppercase tracking-[0.18em] text-[#F7F3EC]">
                {event.venue}
              </p>
              <p className="mt-1 font-serif text-[13px] leading-relaxed text-[#F7F3EC]/75">
                {event.address}
              </p>
            </div>

            <a
              href={event.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#C2A88C]/45 bg-[#3D0E19]/80 px-5 py-2 font-serif text-[11px] font-medium uppercase tracking-[0.22em] text-[#F7F3EC] transition hover:border-[#C2A88C] hover:bg-[#7A1E2C]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#E7D5C0]" />
              Lihat Lokasi
            </a>
          </SectionReveal>
        ))}
      </div>
    </section>
  )
}
