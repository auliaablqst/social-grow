import SectionLabel from './ui/SectionLabel'

const steps = [
  {
    title: 'Consultation',
    description: 'Memahami kebutuhan, karakter, dan tujuan bisnis klien.',
  },
  {
    title: 'Planning',
    description: 'Menyusun konsep, strategi, dan perencanaan konten.',
  },
  {
    title: 'Creation',
    description: 'Membuat desain dan konten sesuai identitas brand.',
  },
  {
    title: 'Evaluation',
    description: 'Melakukan revisi, publikasi, dan evaluasi hasil.',
  },
]

function HowItWorks() {
  return (
    <section
      aria-labelledby="how-it-works-title"
      className="px-5 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <SectionLabel>How it works</SectionLabel>
        <h2
          id="how-it-works-title"
          className="mx-auto mt-8 max-w-5xl text-center font-display text-[clamp(1.75rem,4vw,2.75rem)] leading-tight text-navy"
        >
          Dari Ide Menjadi Strategi, Dari Strategi Menjadi Aksi.
        </h2>
        <p className="mx-auto mt-3 max-w-3xl text-center text-sm leading-relaxed text-navy sm:text-base">
          Setiap proyek dimulai dengan memahami kebutuhan klien, dilanjutkan
          dengan proses kreatif dan kolaboratif untuk menghasilkan solusi
          digital yang tepat.
        </p>

        <ol className="mt-14 grid gap-8 md:grid-cols-4 md:gap-0">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="relative grid grid-cols-[3rem_minmax(0,1fr)] items-start gap-x-4 md:flex md:flex-col md:items-center"
            >
              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-[-2rem] left-6 top-12 w-px bg-periwinkle md:bottom-auto md:left-[calc(50%+1.5rem)] md:right-[calc(-50%+1.5rem)] md:top-6 md:h-px md:w-auto"
                >
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    className="absolute -bottom-1 left-[-7px] h-3.5 w-3.5 rotate-90 text-periwinkle md:bottom-auto md:left-auto md:right-[-7px] md:top-[-7px] md:rotate-0"
                  >
                    <path
                      d="M2 8h11m-4-4 4 4-4 4"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                    />
                  </svg>
                </span>
              )}
              <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-lime font-display text-2xl text-navy shadow-sm">
                {index + 1}
              </span>
              <div className="pt-1 md:mt-3 md:max-w-56 md:text-center">
                <h3 className="text-sm font-semibold text-navy sm:text-base">
                  {step.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-navy">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default HowItWorks
