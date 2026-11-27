import SectionLabel from './ui/SectionLabel'
import Starburst from './ui/Starburst'
import craftImage1 from '../assets/craft-brand/image-01.jpeg'
import craftImage2 from '../assets/craft-brand/image-02.jpeg'
import craftImage3 from '../assets/craft-brand/image-03.jpeg'
import craftImage4 from '../assets/craft-brand/image-04.jpeg'
import craftImage5 from '../assets/craft-brand/image-05.jpeg'
import craftImage6 from '../assets/craft-brand/image-06.jpeg'
import craftImage7 from '../assets/craft-brand/image-07.jpeg'
import craftImage8 from '../assets/craft-brand/image-08.jpeg'
import propertyImage1 from '../assets/property/image-01.jpeg'
import propertyImage2 from '../assets/property/image-02.jpeg'
import propertyImage3 from '../assets/property/image-03.jpeg'
import propertyImage4 from '../assets/property/image-04.jpeg'
import propertyImage5 from '../assets/property/image-05.jpeg'
import propertyImage6 from '../assets/property/image-06.jpeg'
import propertyImage7 from '../assets/property/image-07.jpeg'
import propertyImage8 from '../assets/property/image-08.jpeg'

type PortfolioProject = {
  title: string
  detailTitle: string
  summary: string
  detail: string
  starPosition: 'top-right' | 'bottom-left'
  images: (string | null)[]
}

const projects: PortfolioProject[] = [
  {
    title: 'Craft Brand',
    detailTitle: 'Craft Brand',
    summary:
      'Membangun identitas visual yang autentik dan memperkuat kehadiran digital brand craft.',
    detail:
      'Eksplorasi visual dan strategi konten untuk membawa karakter brand craft ke setiap platform.',
    starPosition: 'top-right',
    images: [
      craftImage1,
      craftImage2,
      craftImage3,
      craftImage4,
      craftImage5,
      craftImage6,
      craftImage7,
      craftImage8,
    ],
  },
  {
    title: 'Property',
    detailTitle: 'Property & Real Estate',
    summary:
      'Menghadirkan cara baru untuk menampilkan properti dan menjangkau calon pembeli.',
    detail:
      'Visual dan konten digital yang menonjolkan nilai properti serta membantu calon pembeli mengenal setiap ruang.',
    starPosition: 'bottom-left',
    images: [
      propertyImage1,
      propertyImage2,
      propertyImage3,
      propertyImage4,
      propertyImage5,
      propertyImage6,
      propertyImage7,
      propertyImage8,
    ],
  },
]

function Portfolio() {
  return (
    <section
      id="portofolio"
      aria-labelledby="portfolio-title"
      className="px-5 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <SectionLabel>Portofolio</SectionLabel>
        <h2
          id="portfolio-title"
          className="mt-4 font-display text-[clamp(2.5rem,6vw,5rem)] leading-tight text-navy"
        >
          Explore Our Latest Projects.
        </h2>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:gap-8">
          {projects.map((project) => (
            <article
              key={project.title}
              className="flex flex-col rounded-3xl bg-violet-deep p-5 text-white sm:p-7"
            >
              <h3 className="font-display text-3xl leading-tight sm:text-4xl">
                {project.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed sm:text-base">
                {project.summary}
              </p>
              {project.images[0] ? (
                <div className="mt-6 aspect-[16/10] w-full overflow-hidden rounded-2xl">
                  <img
                    src={project.images[0]}
                    alt={`${project.title} project cover`}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div
                  role="img"
                  aria-label={`${project.title} project image placeholder`}
                  className="mt-6 aspect-[16/10] w-full rounded-2xl bg-lime"
                />
              )}
            </article>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:gap-8">
          {projects.map((project) => (
            <article
              key={project.detailTitle}
              className="relative grid overflow-hidden rounded-3xl bg-lime p-6 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-10 lg:p-10"
            >
              {project.starPosition === 'top-right' && (
                <Starburst
                  color="var(--color-periwinkle)"
                  size={56}
                  rotation={8}
                  className="absolute right-5 top-5 sm:right-8 sm:top-8"
                />
              )}
              {project.starPosition === 'bottom-left' && (
                <Starburst
                  color="var(--color-periwinkle)"
                  size={56}
                  rotation={-8}
                  className="absolute bottom-5 left-5 sm:bottom-8 sm:left-8"
                />
              )}

              <div
                className={`relative z-10 ${
                  project.starPosition === 'top-right'
                    ? 'pb-8 pr-12 lg:pb-0'
                    : 'pb-20 lg:pb-16'
                }`}
              >
                <h3 className="font-display text-3xl leading-tight text-navy sm:text-4xl">
                  {project.detailTitle}
                </h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-navy sm:text-base">
                  {project.detail}
                </p>
              </div>

              <div className="relative z-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:gap-4">
                {project.images.map((image, index) =>
                  image ? (
                    <img
                      key={`${project.title}-${index}`}
                      src={image}
                      alt={`${project.title} gallery photo ${index + 1}`}
                      className="aspect-square w-full rounded-xl object-cover"
                    />
                  ) : (
                    <div
                      key={`${project.title}-${index}`}
                      role="img"
                      aria-label={`${project.title} gallery image placeholder ${index + 1}`}
                      className="aspect-square rounded-xl bg-lavender"
                    />
                  ),
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Portfolio
