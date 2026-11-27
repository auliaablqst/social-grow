import SectionLabel from './ui/SectionLabel'
import ServiceCard, { type ServiceCardProps } from './ServiceCard'

const services: ServiceCardProps[] = [
  {
    title: '01. Social Media Management',
    description:
      'Kelola kehadiran media sosial brand secara konsisten agar tetap terhubung dengan audiens.',
    included: [
      'Perencanaan kalender konten',
      'Penjadwalan dan publikasi konten',
      'Pengelolaan interaksi audiens',
      'Laporan performa bulanan',
    ],
  },
  {
    title: '02. Content Creation',
    description:
      'Konten kreatif yang selaras dengan karakter brand dan kebutuhan audiens.',
    included: [
      'Ide dan konsep konten',
      'Desain visual untuk media sosial',
      'Caption dan copywriting',
      'Penyesuaian format per platform',
    ],
  },
  {
    title: '03. Social Media Strategy',
    description:
      'Strategi berbasis tujuan brand untuk memperkuat jangkauan dan pertumbuhan digital.',
    included: [
      'Audit akun dan kompetitor',
      'Riset audiens dan platform',
      'Pilar konten dan arah komunikasi',
      'Rekomendasi dan evaluasi performa',
    ],
  },
]

function Service() {
  return (
    <section
      id="service"
      aria-labelledby="service-title"
      className="px-5 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <SectionLabel>Service</SectionLabel>
        <h2
          id="service-title"
          className="mt-4 font-display text-[clamp(3.5rem,9vw,7rem)] leading-[0.9] text-navy"
        >
          SOCIAL GROW
        </h2>
        <p className="mt-5 text-base font-medium text-navy sm:text-lg">
          Grow Your Brand, Elevate Your Business
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Service
