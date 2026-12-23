import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Camera, X } from 'lucide-react'
import { ASSETS, WEDDING_DATA } from '../../data/weddingData'
import SectionReveal from '../SectionReveal'

export default function GallerySection() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="galeri" className="relative px-5 py-12 text-center">
      <SectionReveal className="mx-auto max-w-[320px]">
        <p className="font-serif text-[11px] uppercase tracking-[0.32em] text-[#C2A88C]">
          Momen Bahagia
        </p>
        <h2 className="mt-1 font-script text-[42px] leading-tight text-[#F7F3EC]">
          Our Gallery
        </h2>
        <div className="mx-auto mt-1 h-px w-12 bg-gradient-to-r from-transparent via-[#C2A88C]/70 to-transparent" />
      </SectionReveal>

      {/* Editorial 2-Column Masonry-Feel Grid */}
      <div className="mx-auto mt-7 grid max-w-[330px] grid-cols-2 gap-3">
        {WEDDING_DATA.gallery.map((item, idx) => (
          <SectionReveal
            key={item.id}
            delay={idx * 0.06}
            className={idx % 2 === 1 ? 'mt-4' : ''}
          >
            <button
              type="button"
              onClick={() => setSelected(item)}
              className={`group relative w-full cursor-pointer overflow-hidden rounded-xl border border-[#C2A88C]/30 bg-[#1B0409] ${item.aspect} shadow-[0_12px_24px_rgba(0,0,0,0.45)] focus:outline-none`}
            >
              {item.photo ? (
                <img
                  src={item.photo}
                  alt={item.caption}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="relative flex h-full w-full flex-col items-center justify-center p-4 text-center">
                  <img
                    src={ASSETS.velvetCoverBg}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover opacity-45 transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="relative z-10 flex flex-col items-center">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C2A88C]/40 bg-[#2A0810]/70 text-[#E7D5C0]">
                      <Camera className="h-4 w-4" />
                    </span>
                    <span className="mt-2 font-serif text-[12px] tracking-wide text-[#F7F3EC]/90">
                      {item.caption}
                    </span>
                  </div>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#160307]/85 via-transparent to-transparent px-3 py-2 text-left">
                <p className="font-serif text-[11px] text-[#E7D5C0]/90">
                  {item.caption}
                </p>
              </div>
            </button>
          </SectionReveal>
        ))}
      </div>

      {/* Lightbox Preview Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xs overflow-hidden rounded-2xl border border-[#C2A88C]/40 bg-[#2A0810] p-3 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Tutup pratinjau"
                className="absolute right-4 top-4 z-20 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-black/60 text-[#F7F3EC] transition hover:bg-black/80"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative flex aspect-[3/4] w-full items-center justify-center overflow-hidden rounded-xl bg-[#1A0409]">
                {selected.photo ? (
                  <img
                    src={selected.photo}
                    alt={selected.caption}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <>
                    <img
                      src={ASSETS.velvetCoverBg}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover opacity-50"
                    />
                    <div className="relative z-10 px-6 text-center">
                      <p className="font-script text-4xl text-[#F7F3EC]">
                        {WEDDING_DATA.monogram}
                      </p>
                      <p className="mt-2 font-serif text-sm text-[#E7D5C0]">
                        {selected.caption}
                      </p>
                      <p className="mt-1 font-serif text-xs text-[#C2A88C]/80">
                        Siap diisi foto prewedding Anda
                      </p>
                    </div>
                  </>
                )}
              </div>
              <p className="mt-2.5 text-center font-serif text-sm text-[#E7D5C0]">
                {selected.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
