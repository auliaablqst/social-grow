import Button from './ui/Button'
import Starburst from './ui/Starburst'

function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[31rem] items-center justify-center overflow-hidden bg-white px-5 pb-24 pt-36 md:min-h-[38rem] md:pt-40 lg:min-h-[calc(100svh-3.5rem)]"
    >
      <Starburst
        color="var(--color-lime)"
        size={52}
        rotation={-8}
        className="absolute left-[5%] top-[12%] -z-10 md:left-[8%] md:top-[14%] md:h-24 md:w-24"
      />
      <Starburst
        color="var(--color-lime)"
        size={58}
        rotation={12}
        className="absolute bottom-[8%] right-[4%] -z-10 md:bottom-[10%] md:right-[7%] md:h-28 md:w-28"
      />

      <div className="w-full max-w-7xl text-center">
        <h1
          id="hero-title"
          className="font-display text-[clamp(2.5rem,6vw,6.5rem)] leading-[0.98] font-normal text-navy"
        >
          <span className="block">Social Grow</span>
          <span className="mt-1 block">Social Media Management</span>
        </h1>

        <p className="mx-auto mt-7 max-w-3xl rounded-sm bg-lavender px-4 py-1.5 text-sm font-medium text-navy sm:text-base">
          Grow Your Brand, Elevate Your Business
        </p>

        <Button href="#contact" className="mt-8 min-w-48 rounded-xl">
          Let&apos;s Grow Together
        </Button>
      </div>
    </section>
  )
}

export default Hero
