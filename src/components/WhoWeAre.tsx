import SectionLabel from './ui/SectionLabel'
import AdvantageCard, { type AdvantageCardProps } from './AdvantageCard'
import { BarChart3, CalendarCheck, Sparkles, Target } from 'lucide-react'

const advantages: AdvantageCardProps[] = [
  {
    id: 'creative-content',
    title: 'Konten Kreatif & Berkarakter',
    description:
      'Visual dan caption disesuaikan dengan identitas brand, bukan template generik.',
    icon: Sparkles,
    variant: 'lime',
  },
  {
    id: 'focused-strategy',
    title: 'Strategi Terarah',
    description:
      'Setiap konten direncanakan mengikuti tujuan dan target bisnis klien.',
    icon: Target,
    variant: 'lavender',
  },
  {
    id: 'consistent-schedule',
    title: 'Konsisten & Terjadwal',
    description:
      'Jadwal posting teratur agar brand selalu hadir di mata audiens.',
    icon: CalendarCheck,
    variant: 'periwinkle',
  },
  {
    id: 'monthly-reports',
    title: 'Laporan Performa Bulanan',
    description:
      'Hasil kerja dilaporkan jelas sehingga perkembangan mudah dipantau.',
    icon: BarChart3,
    variant: 'lime',
  },
]

function WhoWeAre() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="px-5 py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 md:gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <SectionLabel>Who we are</SectionLabel>
          <h2
            id="about-title"
            className="mt-4 font-display text-[clamp(3.5rem,9vw,7rem)] leading-[0.9] text-navy"
          >
            SOCIAL GROW
          </h2>
          <p className="mt-5 max-w-xl text-base font-medium text-navy sm:text-lg">
            Grow Your Brand, Elevate Your Business
          </p>
          <p className="mt-4 max-w-xl font-body text-sm leading-relaxed text-navy sm:text-base">
            Social Grow membantu UMKM dan pelaku usaha tampil konsisten dan
            menarik di media sosial. Kami menyiapkan konten yang selaras dengan
            identitas brand agar bisnis lebih mudah terhubung dengan audiens.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {advantages.map((advantage) => (
            <AdvantageCard key={advantage.id} {...advantage} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhoWeAre
