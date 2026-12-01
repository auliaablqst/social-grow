import logoImage from '../assets/logo.png'

type LogoProps = {
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

const logoSizes = {
  sm: 'h-7 sm:h-8',
  md: 'h-10 sm:h-12',
  lg: 'h-16 sm:h-[4.5rem]',
}

function Logo({ className = '', size = 'sm' }: LogoProps) {
  return (
    <a
      href="#home"
      className={`inline-flex shrink-0 items-center rounded-full transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy ${className}`}
    >
      <img
        src={logoImage}
        alt="Social Grow"
        className={`${logoSizes[size]} w-auto object-contain`}
      />
    </a>
  )
}

export default Logo
