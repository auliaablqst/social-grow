import { howItWorksSteps } from '../data/howItWorksSteps'

function StepsCard() {
  return (
    <article className="min-w-0 rounded-3xl border-2 border-navy bg-white p-6 sm:p-8">
      <h3 className="font-display text-3xl leading-tight text-navy sm:text-4xl">
        Cara mulai
      </h3>
      <ol className="relative mt-6 space-y-6">
        <span
          aria-hidden="true"
          className="absolute bottom-5 left-4 top-5 border-l border-dashed border-navy/70"
        />
        {howItWorksSteps.map((step, index) => (
          <li key={step.title} className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy font-display text-lg text-lime"
            >
              {index + 1}
            </span>
            <div className="min-w-0 pt-0.5">
              <h4 className="text-sm font-semibold leading-relaxed text-navy">
                {step.title}
              </h4>
              <p className="text-sm leading-relaxed text-navy">
                {step.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </article>
  )
}

export default StepsCard
