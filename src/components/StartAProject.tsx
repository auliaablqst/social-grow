import Starburst from './ui/Starburst'
import SectionLabel from './ui/SectionLabel'

type ContactCard = {
  title: string
  icon: 'phone' | 'location'
  label?: string
  detail?: string
}

const contactCards: ContactCard[] = [
  {
    title: 'Contact Person',
    icon: 'phone',
    label: 'Customer Service',
    detail: 'Putri - (087824962012)',
  },
  {
    title: 'Register office',
    icon: 'location',
  },
]

function StartAProject() {
  return (
    <section
      aria-labelledby="start-project-title"
      className="px-5 pb-16 pt-8 sm:pb-20"
    >
      <div className="mx-auto max-w-7xl">
        <SectionLabel>Start a Project</SectionLabel>
        <h2
          id="start-project-title"
          className="mt-4 font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-tight text-navy"
        >
          Start a Project
        </h2>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:gap-8">
          {contactCards.map((card) => (
            <article
              key={card.title}
              className="min-h-52 rounded-3xl bg-lime p-6 sm:p-8"
            >
              <div className="flex h-10 w-10 items-center justify-center text-navy">
                {card.icon === 'phone' ? (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-8 w-8"
                  >
                    <path
                      d="M7.5 3.5h9A2.5 2.5 0 0 1 19 6v12a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 5 18V6a2.5 2.5 0 0 1 2.5-2.5Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <path
                      d="M10 6.5h4m-4 11h4"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeWidth="1.8"
                    />
                  </svg>
                ) : (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-8 w-8"
                  >
                    <path
                      d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"
                      stroke="currentColor"
                      strokeLinejoin="round"
                      strokeWidth="1.8"
                    />
                    <circle
                      cx="12"
                      cy="10"
                      r="2.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                  </svg>
                )}
              </div>
              <h3 className="mt-4 font-display text-2xl text-navy sm:text-3xl">
                {card.title}
              </h3>
              {card.label && (
                <p className="mt-2 text-sm font-medium text-navy">
                  {card.label}
                </p>
              )}
              {card.detail && (
                <p className="mt-1 text-sm text-navy">{card.detail}</p>
              )}
            </article>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between px-4 sm:px-8">
          <Starburst
            color="var(--color-periwinkle)"
            size={40}
            rotation={-8}
          />
          <Starburst
            color="var(--color-periwinkle)"
            size={48}
            rotation={10}
          />
        </div>
      </div>
    </section>
  )
}

export default StartAProject
