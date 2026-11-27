import SectionLabel from './ui/SectionLabel'

const missions = [
  'Memahami karakter dan tujuan setiap brand sebelum menyusun strategi.',
  'Menghadirkan konten kreatif, relevan, dan konsisten.',
  'Membangun interaksi yang bermakna antara brand dan audiens.',
  'Mengukur performa dan mengoptimalkan strategi secara berkelanjutan.',
]

function OurVisionMission() {
  return (
    <section
      aria-labelledby="vision-mission-title"
      className="bg-lavender px-5 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <SectionLabel>Our Visi Misi</SectionLabel>
        <h2
          id="vision-mission-title"
          className="mt-4 font-display text-[clamp(2.75rem,6vw,5rem)] leading-none text-navy"
        >
          Our Visi Misi
        </h2>

        <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-8">
          <article className="flex flex-col">
            <h3 className="mb-4 font-display text-4xl text-navy">Visi</h3>
            <div className="flex flex-1 items-center justify-center rounded-3xl bg-periwinkle p-8 text-center text-white sm:p-10 lg:min-h-64">
              <p className="max-w-lg text-base leading-relaxed sm:text-lg">
                Menjadi partner tepercaya bagi brand untuk tumbuh, terhubung,
                dan berkembang secara berkelanjutan melalui media sosial.
              </p>
            </div>
          </article>

          <article className="flex flex-col">
            <h3 className="mb-4 font-display text-4xl text-navy">Misi</h3>
            <div className="flex-1 rounded-3xl bg-periwinkle p-6 text-white sm:p-8 lg:min-h-64">
              <ol className="flex h-full flex-col justify-center gap-4">
                {missions.map((mission, index) => (
                  <li
                    key={mission}
                    className="flex items-start gap-4 text-sm leading-relaxed sm:text-base"
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-lavender text-xs font-semibold text-navy"
                    >
                      {index + 1}
                    </span>
                    <span className="pt-1">{mission}</span>
                  </li>
                ))}
              </ol>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

export default OurVisionMission
