import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronDown, Copy, Gift, MapPin } from 'lucide-react'
import { WEDDING_DATA } from '../../data/weddingData'
import SectionReveal from '../SectionReveal'

export default function GiftSection() {
  const [expanded, setExpanded] = useState(false)
  const [copiedId, setCopiedId] = useState(null)

  const handleCopy = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // Clipboard fallback ignored gracefully
    }
    setCopiedId(id)
    window.setTimeout(() => setCopiedId(null), 2200)
  }

  return (
    <section id="hadiah" className="relative px-5 py-12 text-center">
      <SectionReveal className="mx-auto max-w-[325px]">
        <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-[#C2A88C]/35 bg-[#3D0E19]/70 text-[#E7D5C0]">
          <Gift className="h-4 w-4" />
        </div>
        <p className="font-serif text-[13.5px] leading-relaxed text-[#F7F3EC]/85">
          Doa restu dan kehadiran Bapak/Ibu/Saudara/i merupakan karunia yang
          sangat berarti bagi kami. Namun, jika ingin memberi tanda kasih, dapat
          melalui:
        </p>

        {/* Expandable KIRIM HADIAH Button (matching reference) */}
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C2A88C]/50 bg-[#7A1E2C]/85 px-6 py-2.5 font-serif text-[11.5px] font-medium uppercase tracking-[0.26em] text-[#F7F3EC] shadow-[0_10px_22px_rgba(0,0,0,0.45)] transition hover:bg-[#932536]"
        >
          Kirim Hadiah
          <ChevronDown
            className={`h-3.5 w-3.5 text-[#E7D5C0] transition-transform duration-300 ${
              expanded ? 'rotate-180' : ''
            }`}
          />
        </button>
      </SectionReveal>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 max-w-[330px] overflow-hidden"
          >
            <div className="flex flex-col gap-4 pb-1">
              {WEDDING_DATA.gifts.map((gift) => {
                const isCopied = copiedId === gift.id
                return (
                  <div
                    key={gift.id}
                    className="rounded-2xl border border-[#C2A88C]/30 bg-gradient-to-br from-[#3D0E19]/80 via-[#26070E]/85 to-[#190409]/90 p-5 text-left shadow-[0_14px_26px_rgba(0,0,0,0.45)]"
                  >
                    <p className="font-serif text-[11px] uppercase tracking-[0.22em] text-[#C2A88C]">
                      {gift.bank}
                    </p>
                    <p className="mt-2 font-display text-lg font-semibold tracking-wider text-[#F7F3EC]">
                      {gift.accountNumber}
                    </p>
                    <p className="mt-0.5 font-serif text-[13px] text-[#E7D5C0]/80">
                      a.n. {gift.holder}
                    </p>

                    <button
                      type="button"
                      onClick={() => handleCopy(gift.id, gift.rawNumber)}
                      className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C2A88C]/40 bg-[#7A1E2C]/80 px-4 py-1.5 font-serif text-[12px] tracking-wide text-[#F7F3EC] transition hover:bg-[#932536]"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#E7D5C0]" />
                          Nomor Tersalin
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#E7D5C0]" />
                          Salin Rekening
                        </>
                      )}
                    </button>
                  </div>
                )
              })}

              {/* Physical Gift Address */}
              <div className="rounded-2xl border border-dashed border-[#C2A88C]/35 bg-[#1B0409]/60 p-5 text-left">
                <div className="flex items-center gap-2 text-[#C2A88C]">
                  <MapPin className="h-3.5 w-3.5" />
                  <span className="font-serif text-[11px] uppercase tracking-[0.22em]">
                    Kirim Kado Fisik
                  </span>
                </div>
                <p className="mt-2 font-serif text-[14px] font-medium text-[#F7F3EC]">
                  {WEDDING_DATA.giftAddress.recipient}
                </p>
                <p className="mt-1 font-serif text-[13px] leading-relaxed text-[#F7F3EC]/75">
                  {WEDDING_DATA.giftAddress.address}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy('address', WEDDING_DATA.giftAddress.address)
                  }
                  className="mt-3.5 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C2A88C]/35 px-3.5 py-1.5 font-serif text-[12px] text-[#E7D5C0] transition hover:border-[#C2A88C] hover:bg-[#3D0E19]/60"
                >
                  {copiedId === 'address' ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Alamat Tersalin
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Salin Alamat
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
