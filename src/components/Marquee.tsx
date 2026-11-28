import { Star } from 'lucide-react'

const services: string[] = [
  'Social Media Management',
  'Content Creation',
  'Social Media Strategy',
  'Branding',
]

function Marquee() {
  const repeatedServices = [...services, ...services]

  return (
    <div
      className="hero-marquee overflow-hidden bg-lime py-4 text-navy sm:py-5"
    >
      <p className="sr-only">Layanan Social Grow: {services.join(', ')}</p>
      <div aria-hidden="true" className="hero-marquee-track flex w-max">
        {repeatedServices.map((service, index) => (
          <span
            key={`${service}-${index}`}
            className="inline-flex shrink-0 items-center gap-6 px-5 font-body text-sm font-semibold sm:gap-8 sm:px-8 sm:text-base"
          >
            {service}
            <Star size={13} fill="currentColor" strokeWidth={1.5} />
          </span>
        ))}
      </div>
    </div>
  )
}

export default Marquee
