import { useState } from 'react'
import { CheckCircle2, Send } from 'lucide-react'
import { WEDDING_DATA } from '../../data/weddingData'
import SectionReveal from '../SectionReveal'

const STORAGE_KEY = 'tirai-ranum-wishes-v2'

function loadInitialWishes() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length > 0) return parsed
    }
  } catch {
    // Fallback to default wishes
  }
  return WEDDING_DATA.initialWishes
}

export default function RsvpSection({ defaultGuestName }) {
  const [wishes, setWishes] = useState(loadInitialWishes)
  const [name, setName] = useState(
    defaultGuestName && defaultGuestName !== 'Tamu Undangan'
      ? defaultGuestName
      : ''
  )
  const [attendance, setAttendance] = useState('Hadir')
  const [guests, setGuests] = useState('1 orang')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !message.trim()) return

    const today = new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date())

    const newEntry = {
      id: `w-${Date.now()}`,
      name: name.trim(),
      attendance,
      guests,
      message: message.trim(),
      time: today,
    }

    const updated = [newEntry, ...wishes]
    setWishes(updated)
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    } catch {
      // Ignore storage quota errors
    }

    setMessage('')
    setSubmitted(true)
    window.setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="ucapan" className="relative px-5 py-12 text-center">
      <SectionReveal className="mx-auto max-w-[330px]">
        <p className="font-serif text-[11px] uppercase tracking-[0.32em] text-[#C2A88C]">
          Konfirmasi Kehadiran
        </p>
        <h2 className="mt-1 font-script text-[44px] leading-tight text-[#F7F3EC]">
          RSVP
        </h2>
      </SectionReveal>

      {/* Form Card */}
      <SectionReveal
        delay={0.08}
        className="mx-auto mt-5 max-w-[330px] rounded-2xl border border-[#C2A88C]/30 bg-[#1C040A]/75 p-5 text-left shadow-[0_14px_28px_rgba(0,0,0,0.45)]"
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label
              htmlFor="rsvp-name"
              className="block font-serif text-[11px] uppercase tracking-[0.2em] text-[#C2A88C]"
            >
              Nama
            </label>
            <input
              id="rsvp-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tulis nama Anda"
              className="mt-1.5 w-full rounded-xl border border-[#C2A88C]/30 bg-[#2A0810]/70 px-3.5 py-2.5 font-serif text-[14px] text-[#F7F3EC] placeholder-[#C2A88C]/45 focus:border-[#C2A88C] focus:outline-none"
            />
          </div>

          {/* Radio Kehadiran: Hadir / Berhalangan */}
          <div>
            <span className="block font-serif text-[11px] uppercase tracking-[0.2em] text-[#C2A88C]">
              Kehadiran
            </span>
            <div className="mt-1.5 grid grid-cols-2 gap-2.5">
              {['Hadir', 'Berhalangan'].map((option) => {
                const active = attendance === option
                return (
                  <label
                    key={option}
                    className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2 font-serif text-[13.5px] transition ${
                      active
                        ? 'border-[#C2A88C] bg-[#7A1E2C]/80 text-[#F7F3EC]'
                        : 'border-[#C2A88C]/25 bg-[#2A0810]/55 text-[#E7D5C0]/75 hover:border-[#C2A88C]/50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="attendance"
                      value={option}
                      checked={active}
                      onChange={() => setAttendance(option)}
                      className="sr-only"
                    />
                    {option}
                  </label>
                )
              })}
            </div>
          </div>

          {/* Jumlah Tamu */}
          <div>
            <label
              htmlFor="rsvp-guests"
              className="block font-serif text-[11px] uppercase tracking-[0.2em] text-[#C2A88C]"
            >
              Jumlah Tamu
            </label>
            <select
              id="rsvp-guests"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#C2A88C]/30 bg-[#2A0810] px-3.5 py-2.5 font-serif text-[14px] text-[#F7F3EC] focus:border-[#C2A88C] focus:outline-none"
            >
              <option value="1 orang">1 orang</option>
              <option value="2 orang">2 orang</option>
              <option value="3 orang">3 orang</option>
              <option value="4 orang">4 orang</option>
            </select>
          </div>

          {/* Ucapan */}
          <div>
            <label
              htmlFor="rsvp-message"
              className="block font-serif text-[11px] uppercase tracking-[0.2em] text-[#C2A88C]"
            >
              Ucapan
            </label>
            <textarea
              id="rsvp-message"
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tuliskan doa terbaik untuk kedua mempelai..."
              className="mt-1.5 w-full resize-none rounded-xl border border-[#C2A88C]/30 bg-[#2A0810]/70 px-3.5 py-2.5 font-serif text-[14px] text-[#F7F3EC] placeholder-[#C2A88C]/45 focus:border-[#C2A88C] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="mt-1 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#7A1E2C] px-5 py-2.5 font-serif text-[12px] font-medium uppercase tracking-[0.28em] text-[#F7F3EC] shadow-md transition hover:bg-[#932536]"
          >
            <Send className="h-3.5 w-3.5" />
            Kirim
          </button>

          {submitted && (
            <p className="inline-flex items-center justify-center gap-1.5 font-serif text-[12.5px] text-[#E7D5C0]">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#9CB388]" />
              Terima kasih! Ucapan Anda telah tersimpan.
            </p>
          )}
        </form>
      </SectionReveal>

      {/* Wishes Feed */}
      <SectionReveal
        delay={0.14}
        className="mx-auto mt-6 flex max-w-[330px] flex-col gap-3 text-left"
      >
        <p className="font-serif text-[11px] uppercase tracking-[0.24em] text-[#C2A88C]/85">
          {wishes.length} Ucapan &amp; Doa
        </p>

        <div
          data-lenis-prevent
          className="no-scrollbar flex max-h-[300px] flex-col gap-3 overflow-y-auto pr-0.5"
        >
          {wishes.map((wish) => (
            <article
              key={wish.id}
              className="rounded-xl border border-[#C2A88C]/20 bg-[#1B0409]/60 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-serif text-[14.5px] font-semibold text-[#F7F3EC]">
                  {wish.name}
                </h4>
                <span
                  className={`rounded-full px-2.5 py-0.5 font-serif text-[10px] tracking-wide ${
                    wish.attendance === 'Hadir'
                      ? 'bg-[#9CB388]/20 text-[#C8DFB4]'
                      : 'bg-[#7A1E2C]/40 text-[#E7B7A0]'
                  }`}
                >
                  {wish.attendance}
                </span>
              </div>
              <p className="mt-1.5 font-serif text-[13px] leading-relaxed text-[#F7F3EC]/80">
                {wish.message}
              </p>
              <p className="mt-2 font-serif text-[11px] text-[#C2A88C]/65">
                {wish.time}
              </p>
            </article>
          ))}
        </div>
      </SectionReveal>
    </section>
  )
}
