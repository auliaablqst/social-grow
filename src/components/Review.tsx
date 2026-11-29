import SectionLabel from './ui/SectionLabel'
import Starburst from './ui/Starburst'

type Testimonial = {
  client: string
  quote: string
  rating: number
}

const testimonials: Testimonial[] = [
  {
    client: 'Client A',
    quote:
      'Tim Social Grow membantu kami membangun konten yang konsisten dan terasa dekat dengan audiens. Perkembangan brand kami jadi lebih terarah.',
    rating: 5,
  },
  {
    client: 'Client B',
    quote:
      'Proses kolaborasinya jelas dan setiap ide benar-benar disesuaikan dengan karakter brand kami.',
    rating: 5,
  },
  {
    client: 'Client C',
    quote:
      'Strategi yang tepat membuat media sosial kami terlihat lebih profesional dan engagement terus bertumbuh.',
    rating: 5,
  },
]

function Review() {
  return (
    <section
      id="review"
      aria-labelledby="review-title"
      className="section-y bg-lavender"
    >
      <div className="relative px-5">
        <Starburst
          color="var(--color-periwinkle)"
          size={56}
          rotation={8}
          className="absolute right-7 top-7 sm:right-12 sm:top-10"
        />
        <div className="mx-auto max-w-7xl text-center">
          <SectionLabel>Review</SectionLabel>
          <h2
            id="review-title"
            className="mx-auto mt-3 max-w-3xl font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-tight text-navy"
          >
            What Our Clients Say?
          </h2>
          <p className="mt-3 text-lg font-semibold text-navy sm:text-xl">
            Real Stories, Real Results
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-navy sm:text-base">
            Setiap kolaborasi membawa cerita dan hasil nyata. Simak pengalaman
            klien yang bertumbuh bersama Social Grow.
          </p>
        </div>
      </div>

      <div
        className="mt-10 bg-violet-deep px-5 pt-16 text-white md:mt-12 md:pt-20 lg:pt-24"
        style={{
          clipPath: 'polygon(0 12%, 100% 0, 100% 100%, 0 100%)',
        }}
      >
        <div className="mx-auto max-w-7xl">
          <h3 className="text-center font-display text-[clamp(2.25rem,5vw,4rem)] leading-tight">
            Hear It From Our Clients
          </h3>

          <div className="mt-10 grid gap-5 md:mt-12 md:grid-cols-3 lg:gap-8">
            {testimonials.map((testimonial) => (
              <article
                key={testimonial.client}
                className="flex flex-col rounded-2xl bg-white p-6 text-navy sm:p-7"
              >
                <div
                  role="img"
                  aria-label={`${testimonial.rating} out of 5 stars`}
                  className="flex gap-1 text-xl leading-none text-rating-yellow"
                >
                  {Array.from({ length: testimonial.rating }, (_, index) => (
                    <span key={index} aria-hidden="true">
                      ★
                    </span>
                  ))}
                </div>
                <p className="mt-5 flex-1 text-sm leading-relaxed sm:text-base">
                  “{testimonial.quote}”
                </p>
                <p className="mt-5 text-sm font-semibold">
                  -{testimonial.client}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Review
