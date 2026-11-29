import SectionLabel from './ui/SectionLabel'

const cards = [
  {
    title: 'Creative Ideas',
    description:
      'Menghadirkan ide dan solusi kreatif sesuai karakter setiap brand.',
    color: 'bg-lavender',
    hasIcon: false,
  },
  {
    title: 'Collaboration',
    description:
      'Membangun kerja sama dua arah dengan komunikasi yang terbuka.',
    color: 'bg-lime',
    hasIcon: true,
  },
  {
    title: 'Brand Growth',
    description:
      'Mendukung perkembangan brand melalui strategi digital yang terarah.',
    color: 'bg-lavender',
    hasIcon: false,
  },
]

function HowWeWork() {
  return (
    <section
      aria-labelledby="collaboration-title"
      className="section-y px-5"
    >
      <div className="mx-auto max-w-7xl">
        <SectionLabel>How we work</SectionLabel>

        <div className="mt-10 rounded-3xl bg-periwinkle px-5 py-8 text-center text-white md:mt-12 sm:px-10 sm:py-10">
          <h2
            id="collaboration-title"
            className="font-display text-[clamp(1.75rem,4vw,2.75rem)] leading-tight"
          >
            Bertumbuh Lebih Baik Melalui Kolaborasi.
          </h2>
          <p className="mx-auto mt-3 max-w-5xl text-sm leading-relaxed sm:text-base">
            SocialGrow percaya bahwa hasil terbaik tercipta melalui komunikasi
            terbuka, ide kreatif, dan kerja sama yang saling mendukung. Kami
            tidak hanya mengerjakan permintaan klien, tetapi juga memberikan
            masukan dan solusi untuk membantu brand berkembang.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 justify-items-center gap-5 md:mt-12 md:grid-cols-3 lg:gap-8">
          {cards.map((card) => (
            <article
              key={card.title}
              className={`mx-auto flex min-h-56 w-full max-w-96 flex-col items-center rounded-2xl px-6 py-6 text-center shadow-sm ${card.color}`}
            >
              <div className="flex h-12 w-full items-center">
                {card.hasIcon && (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 32 32"
                    fill="none"
                    className="h-9 w-9 text-navy"
                  >
                    <circle
                      cx="11"
                      cy="10"
                      r="4"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    />
                    <circle
                      cx="22"
                      cy="11"
                      r="3"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    />
                    <path
                      d="M3.5 25c0-4.1 3.3-7.5 7.5-7.5s7.5 3.4 7.5 7.5m-2-5.8a6.5 6.5 0 0 1 11 4.8"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeWidth="2.5"
                    />
                  </svg>
                )}
              </div>
              <div className="mt-auto">
                <h3 className="font-display text-2xl leading-tight text-navy sm:text-3xl">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy">
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowWeWork
