import { BarChart3, PenLine, type LucideIcon } from 'lucide-react'
import craftCover from '../assets/craft-brand/cover.jpeg'
import propertyCover from '../assets/property/cover.jpeg'
import Starburst from './ui/Starburst'

type FloatingChip = {
  label: string
  icon: LucideIcon
  position: string
}

const floatingChips: FloatingChip[] = [
  {
    label: 'Konten Kreatif',
    icon: PenLine,
    position: 'left-0 top-[17%] sm:left-1',
  },
  {
    label: 'Laporan Bulanan',
    icon: BarChart3,
    position: 'bottom-[10%] right-0 sm:right-1',
  },
]

function HeroCollage() {
  return (
    <div className="hero-collage-entry relative mx-auto h-[280px] w-full max-w-[34rem] sm:h-[360px] lg:h-[420px]">
      <div className="hero-star-float absolute right-[10%] top-[2%] z-20">
        <Starburst color="var(--color-lime)" size={48} rotation={8} />
      </div>
      <div className="hero-star-float hero-star-float-slow absolute bottom-[8%] left-[12%] z-20">
        <Starburst color="var(--color-periwinkle)" size={34} rotation={-12} />
      </div>

      <div className="hero-collage-card absolute bottom-[9%] left-[3%] z-0 aspect-[4/3] w-[67%] rotate-[-4deg] overflow-hidden rounded-3xl border-[6px] border-white shadow-xl sm:bottom-[10%] sm:left-[5%] sm:w-[70%] sm:border-[8px]">
        <img
          src={craftCover}
          alt="Kolase produk kertas dan stiker dari brand craft"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="hero-collage-card absolute right-[3%] top-[8%] z-10 aspect-[4/3] w-[70%] rotate-[3deg] overflow-hidden rounded-3xl border-[6px] border-white shadow-2xl sm:right-[5%] sm:top-[7%] sm:w-[72%] sm:border-[8px]">
        <img
          src={propertyCover}
          alt="Visual brand properti dengan rumah modern dan materi pemasaran"
          className="h-full w-full object-cover"
        />
      </div>

      {floatingChips.map(({ label, icon: Icon, position }) => (
        <div
          key={label}
          className={`absolute ${position} z-30 inline-flex items-center gap-2 rounded-full border border-lavender/50 bg-white/95 px-3 py-2 text-[10px] font-medium text-navy shadow-lg sm:px-4 sm:text-xs`}
        >
          <Icon
            aria-hidden="true"
            size={15}
            className="shrink-0 text-periwinkle"
          />
          {label}
        </div>
      ))}
    </div>
  )
}

export default HeroCollage
