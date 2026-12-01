import Starburst from './ui/Starburst'
import ContactCard from './ContactCard'
import StepsCard from './StepsCard'

function StartAProject() {
  return (
    <section
      aria-labelledby="start-project-title"
      className="section-y px-5"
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

          <div className="relative z-10 grid items-stretch gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <ContactCard />
            <StepsCard />
          </div>
        </div>
      </div>
    </section>
  )
}

export default StartAProject
