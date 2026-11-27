import SectionLabel from './ui/SectionLabel'

function WhoWeAre() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="px-5 py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 md:gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionLabel>Who we are</SectionLabel>
          <h2
            id="about-title"
            className="mt-4 font-display text-[clamp(3.5rem,9vw,7rem)] leading-[0.9] text-navy"
          >
            SOCIAL GROW
          </h2>
          <p className="mt-5 max-w-xl text-base font-medium text-navy sm:text-lg">
            Grow Your Brand, Elevate Your Business
          </p>
        </div>

        <div
          role="img"
          aria-label="Image placeholder"
          className="aspect-[4/3] w-full rounded-3xl bg-lime"
        />
      </div>
    </section>
  )
}

export default WhoWeAre
