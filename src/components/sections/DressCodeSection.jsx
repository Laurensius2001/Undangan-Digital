import { WEDDING_DATA } from '../../data/weddingData'
import SectionReveal from '../SectionReveal'

function ColorSwatch({ item }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <span
        aria-label={item.name}
        className="h-10 w-10 rounded-full border border-[#F7F3EC]/35 shadow-[0_6px_14px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:scale-110"
        style={{ backgroundColor: item.hex }}
      />
      <span className="font-serif text-[11.5px] tracking-wide text-[#F7F3EC]/85">
        {item.name}
      </span>
    </div>
  )
}

export default function DressCodeSection() {
  const { subtitle, recommended, avoid } = WEDDING_DATA.dressCode

  return (
    <section id="dresscode" className="relative px-6 py-12 text-center">
      <SectionReveal className="mx-auto max-w-[320px]">
        <p className="font-serif text-[11px] uppercase tracking-[0.32em] text-[#C2A88C]">
          Dress Code
        </p>
        <p className="mt-2 font-serif text-[16px] text-[#F7F3EC]/95">
          {subtitle}
        </p>

        {/* Recommended Palette */}
        <div className="mt-6">
          <p className="font-serif text-[10.5px] uppercase tracking-[0.28em] text-[#C2A88C]/90">
            Dianjurkan
          </p>
          <div className="mt-4 flex items-center justify-center gap-4">
            {recommended.map((item) => (
              <ColorSwatch key={item.name} item={item} />
            ))}
          </div>
        </div>

        {/* Avoid Palette */}
        <div className="mt-7">
          <p className="font-serif text-[10.5px] uppercase tracking-[0.28em] text-[#C2A88C]/90">
            Mohon Dihindari
          </p>
          <div className="mt-4 flex items-center justify-center gap-5">
            {avoid.map((item) => (
              <ColorSwatch key={item.name} item={item} />
            ))}
          </div>
        </div>
      </SectionReveal>
    </section>
  )
}
