import { useState } from 'react'

const navigationItems = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Service', href: '#service' },
  { label: 'Portofolio', href: '#portofolio' },
  { label: 'Review', href: '#review' },
  { label: 'Contact', href: '#contact' },
]

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-20 bg-lavender">
      <nav
        aria-label="Navigasi utama"
        className="navbar-container"
      >
        <button
          type="button"
          aria-label={isMenuOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="absolute right-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-periwinkle text-white md:hidden"
        >
          <span className="sr-only">Menu</span>
          <span className="flex w-5 flex-col gap-1" aria-hidden="true">
            <span className="h-0.5 w-full rounded bg-current" />
            <span className="h-0.5 w-full rounded bg-current" />
            <span className="h-0.5 w-full rounded bg-current" />
          </span>
        </button>

        <ul
          id="primary-navigation"
          className={`navbar-links${isMenuOpen ? ' is-open' : ''}`}
        >
          {navigationItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="navbar-link"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
