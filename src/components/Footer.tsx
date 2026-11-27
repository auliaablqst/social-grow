const serviceLinks = [
  'Social Media Management',
  'Content Creation',
  'Social Media Strategy',
]

const platformLinks = ['[Platform 1]', '[Platform 2]', '[Platform 3]']

const informationLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Portfolio', href: '#portofolio' },
  { label: 'Review', href: '#review' },
  { label: 'Contact', href: '#contact' },
]

function Footer() {
  return (
    <footer className="bg-lavender px-5 pb-6 pt-12 text-navy sm:pt-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <div
              role="img"
              aria-label="Logo placeholder"
              className="flex h-14 w-36 items-center justify-center rounded-xl border border-dashed border-navy/40 font-display text-2xl"
            >
              [Logo]
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            <div>
              <h2 className="font-semibold">Service</h2>
              <ul className="mt-4 space-y-2 text-sm">
                {serviceLinks.map((link) => (
                  <li key={link}>
                    <a className="transition-colors hover:text-periwinkle" href="#service">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-semibold">Platform</h2>
              <ul className="mt-4 space-y-2 text-sm">
                {platformLinks.map((link) => (
                  <li key={link}>{link}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-semibold">Information</h2>
              <ul className="mt-4 space-y-2 text-sm">
                {informationLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      className="transition-colors hover:text-periwinkle"
                      href={link.href}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-3 border-t border-navy/20 pt-6 text-sm sm:grid-cols-3">
          <p>Email: [Email]</p>
          <p>Alamat: [Alamat]</p>
          <p>IG: [Instagram]</p>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-navy/20 pt-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Social Grow. All rights reserved.</p>
          <p className="font-semibold tracking-wide">
            BASED IN INDONESIA · WORKING WITH BRANDS EVERYWHERE
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
