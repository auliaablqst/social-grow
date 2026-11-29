import SectionLabel from './ui/SectionLabel'
import ServiceCard from './ServiceCard'
import { services } from '../data/services'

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
