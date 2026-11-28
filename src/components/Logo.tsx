type LogoProps = {
  className?: string
}

function Logo({ className = '' }: LogoProps) {
  return (
    <a
      href="#home"
      aria-label="Social Grow - ke beranda"
      className={`inline-flex shrink-0 items-center gap-2 rounded-full text-navy transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy ${className}`}
    >
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-periwinkle font-display text-base leading-none text-white sm:h-10 sm:w-10 sm:text-lg">
        SG
      </span>
      <span className="font-display text-lg leading-none sm:text-xl">
        Social Grow
      </span>
    </a>
  )
}

export default Logo
