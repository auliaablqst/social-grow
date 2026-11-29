import Starburst from './ui/Starburst'
import ContactCard from './ContactCard'
import OfficeCard from './OfficeCard'
import StepsCard from './StepsCard'
import { siteConfig } from '../data/siteConfig'

function StartAProject() {
  return (
    <section
      aria-labelledby="start-project-title"
      className="px-5 pb-16 pt-8 sm:pb-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[2.5rem] border-2 border-navy bg-lime p-6 shadow-[6px_6px_0_0_#0B0F5C] lg:p-14">
          <Starburst
            color="var(--color-periwinkle)"
            size={128}
            className="pointer-events-none absolute right-[-12px] top-[-28px] z-0 h-12 w-12 lg:right-[-24px] lg:top-[-24px] lg:h-32 lg:w-32"
          />
          <Starburst
            color="var(--color-navy)"
            size={64}
            className="pointer-events-none absolute bottom-[-12px] left-[-12px] z-0"
          />

          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <ContactCard />
            <div className="min-w-0 space-y-4">
              <StepsCard />
              {siteConfig.address?.trim() && <OfficeCard />}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default StartAProject
