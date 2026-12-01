import { ArrowUp } from 'lucide-react'
import { useState } from 'react'
import Logo from './Logo'
import PlatformIcon, { type PlatformIconName } from './PlatformIcon'
import Starburst from './ui/Starburst'
import { siteConfig } from '../data/siteConfig'

type SocialLink = {
  label: string
  href: string
  ariaLabel: string
  icon: PlatformIconName
  detail?: string
}

const socialLinks: SocialLink[] = [
  {
    label: 'WhatsApp',
    href: `https://wa.me/${siteConfig.whatsapp}`,
    ariaLabel: 'Buka WhatsApp Social Grow',
    icon: 'whatsapp',
  },
  ...(siteConfig.instagram?.trim()
    ? [
        {
          label: 'Instagram',
          href: siteConfig.instagram,
          ariaLabel: 'Buka Instagram Social Grow @socia.lgroww',
          icon: 'instagram' as const,
          detail: '@socia.lgroww',
        },
      ]
    : []),
]

function Footer() {
  const [mapFailed, setMapFailed] = useState(false)
  const address = siteConfig.address?.trim()
  const mapsUrl = siteConfig.mapsUrl?.trim()
  const mapsEmbedUrl = siteConfig.mapsEmbedUrl?.trim()

  return (
    <footer className="border-t-2 border-navy bg-lavender px-5 pt-16 pb-8 text-navy md:pt-20">
      <div className="mx-auto max-w-7xl">
        <div className="relative grid items-stretch overflow-hidden rounded-[2.5rem] border-2 border-navy bg-white shadow-[6px_6px_0_0_#0B0F5C] md:grid-cols-[minmax(320px,1fr)_minmax(0,1.25fr)] lg:min-h-[380px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
          <div className="relative flex min-w-0 flex-col justify-between gap-6 p-6 sm:p-8 md:gap-4 md:p-6 lg:gap-0">
            <Starburst
              color="var(--color-periwinkle)"
              size={64}
              className="pointer-events-none absolute right-4 top-4 z-20 h-10 w-10 lg:h-12 lg:w-12"
            />
            <div className="flex flex-col gap-4">
              <Logo size="lg" />
              <p className="max-w-md text-base leading-relaxed sm:text-lg">
                Social Grow membantu brand merancang dan mengelola konten media
                sosial.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-navy">Lokasi</h2>
              {address && (
                <p className="mt-3 text-sm leading-relaxed text-navy">
                  {address}
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.ariaLabel}
                  className="inline-flex min-h-16 w-full items-center gap-3 rounded-full border-2 border-navy bg-white px-5 py-3 text-sm font-semibold shadow-[3px_3px_0_0_#0B0F5C] transition-[transform,box-shadow] duration-200 motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-[5px_5px_0_0_#0B0F5C] motion-safe:focus-visible:-translate-y-0.5 motion-safe:focus-visible:shadow-[5px_5px_0_0_#0B0F5C] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 focus-visible:ring-offset-white sm:w-fit"
                >
                  <PlatformIcon name={link.icon} />
                  <span className="flex flex-col leading-tight">
                    <span>{link.label}</span>
                    {link.detail && (
                      <span className="text-xs font-normal text-navy/70">
                        {link.detail}
                      </span>
                    )}
                  </span>
                </a>
              ))}
              {mapsUrl && (
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-navy px-5 py-2 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy sm:w-fit"
                >
                  Buka di Google Maps
                </a>
              )}
            </div>
          </div>

          <div className="relative min-h-0 border-t-2 border-navy bg-lavender/50 md:min-h-[280px] md:border-l-2 md:border-t-0">
            <div className="relative h-[220px] bg-lavender/50 md:absolute md:inset-0 md:h-auto">
              {mapsEmbedUrl && !mapFailed && (
                <iframe
                  src={mapsEmbedUrl}
                  loading="lazy"
                  title="Peta lokasi Social Grow"
                  onError={() => setMapFailed(true)}
                  className="absolute inset-0 h-full w-full border-0"
                />
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-navy/20 pt-5 text-sm sm:mt-10 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Social Grow. All rights reserved.</p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <p>Based in Indonesia · Working with brands everywhere</p>
            <a
              href="#home"
              aria-label="Kembali ke atas"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
            >
              <ArrowUp aria-hidden="true" className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
