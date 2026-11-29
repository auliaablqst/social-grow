import { ArrowRight } from 'lucide-react'
import HeroCollage from './HeroCollage'
import Marquee from './Marquee'

function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-gradient-to-br from-white via-white to-lavender/40 pt-20 sm:pt-24"
    >
      <div
        aria-hidden="true"
        className="hero-dot-pattern pointer-events-none absolute inset-0 z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-20 z-0 h-80 w-80 rounded-full bg-lavender/60 opacity-70 blur-[90px] sm:h-[28rem] sm:w-[28rem]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 top-1/4 z-0 h-72 w-72 rounded-full bg-lime/50 opacity-60 blur-[90px] sm:h-[26rem] sm:w-[26rem]"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-8 px-4 pb-10 sm:gap-10 sm:px-6 sm:pb-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-8 lg:pb-16">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <div
            className="hero-entry inline-flex max-w-full items-center gap-2 rounded-full border border-lavender/70 bg-lavender/65 px-4 py-2 text-[11px] font-medium text-navy sm:text-xs"
            style={{ animationDelay: '0ms' }}
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-lime"
            />
            Social Media Management untuk UMKM
          </div>

          <h1
            id="hero-title"
            className="hero-entry mt-6 font-display text-[clamp(2.5rem,4.2vw,4rem)] leading-[0.94] font-normal text-navy lg:mt-7"
            style={{ animationDelay: '100ms' }}
          >
            <span className="block">Social Grow</span>
            <span className="mt-1 block">
              <span className="hero-highlight relative z-0 inline lg:inline-block lg:whitespace-nowrap">
                Social Media Management
              </span>
            </span>
          </h1>

          <div
            className="hero-entry mt-6 max-w-xl"
            style={{ animationDelay: '200ms' }}
          >
            <p className="font-body text-base font-medium text-navy sm:text-lg">
              Grow Your Brand, Elevate Your Business
            </p>
            <p className="mt-3 font-body text-sm leading-relaxed text-navy/75 sm:text-base">
              Kami bantu brand tampil konsisten, kreatif, dan terarah di media
              sosial.
            </p>
          </div>

          <div
            className="hero-entry mt-7 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center"
            style={{ animationDelay: '300ms' }}
          >
            <a
              href="https://wa.me/6287824962012"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-periwinkle px-6 py-3 font-body text-sm font-medium text-white transition-colors duration-200 hover:bg-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            >
              Let&apos;s Grow Together
              <ArrowRight
                size={17}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>
            <a
              href="#portofolio"
              className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-navy/30 bg-white/70 px-6 py-3 font-body text-sm font-medium text-navy transition-colors duration-200 hover:border-periwinkle hover:text-periwinkle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            >
              Lihat Portofolio
              <ArrowRight
                size={17}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>

        <HeroCollage />
      </div>

      <Marquee />
    </section>
  )
}

export default Hero
