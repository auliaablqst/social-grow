import { ArrowUp, ArrowUpRight } from 'lucide-react'
import Logo from './Logo'
import { siteConfig } from '../data/siteConfig'

type PlatformIconName = 'whatsapp' | 'instagram' | 'tiktok'

type PlatformLink = {
  label: string
  href: string
  icon: PlatformIconName
}

const platformLinks: PlatformLink[] = [
  {
    label: 'WhatsApp',
    href: `https://wa.me/${siteConfig.whatsapp}`,
    icon: 'whatsapp',
  },
  ...(siteConfig.instagram?.trim()
    ? [
        {
          label: 'Instagram',
          href: siteConfig.instagram,
          icon: 'instagram' as const,
        },
      ]
    : []),
  ...(siteConfig.tiktok?.trim()
    ? [
        {
          label: 'TikTok',
          href: siteConfig.tiktok,
          icon: 'tiktok' as const,
        },
      ]
    : []),
]

const informationLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Service', href: '#service' },
  { label: 'Portofolio', href: '#portofolio' },
  { label: 'Review', href: '#review' },
  { label: 'Contact', href: '#contact' },
]

const cardStyle =
  'flex min-w-0 flex-col rounded-2xl border-2 border-navy bg-white p-5 shadow-[4px_4px_0_0_#0B0F5C]'
const linkStyle =
  'rounded-sm underline-offset-4 decoration-1 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy'

function BrandIcon({ name }: { name: PlatformIconName }) {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
    >
      {name === 'whatsapp' ? (
        <>
          <path d="M20.2 11.6a8.2 8.2 0 0 1-12.1 7.2L4 20l1.2-3.8a8.2 8.2 0 1 1 15-4.6Z" />
          <path d="M8.2 7.8c.2-.5.4-.5.7-.5h.6l.9 1.9c.1.3.1.5-.1.7l-.7.8a7 7 0 0 0 2.9 2.9l.8-.7c.2-.2.5-.2.7-.1l1.9.9c.3.1.4.4.3.7-.2.7-.6 1.2-1.3 1.5-.8.3-1.9.1-3.2-.5-2.1-1-3.8-2.7-4.6-4.6-.5-1.3-.5-2.3-.1-3Z" />
        </>
      ) : name === 'instagram' ? (
        <>
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.8" r="0.8" fill="currentColor" />
        </>
      ) : (
        <>
          <path d="M14 4v10.2a3.3 3.3 0 1 1-2.5-3.2" />
          <path d="M14 4c.5 2.8 2.2 4.4 5 4.6" />
        </>
      )}
    </svg>
  )
}

function MapArtwork() {
  return (
    <div
      aria-hidden="true"
      className="relative h-[110px] overflow-hidden rounded-xl bg-lavender/50"
    >
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 320 110"
        preserveAspectRatio="none"
      >
        <path
          d="M-20 88 86 24l72 46 100-60 92 44M-12 30l84 55 96-54 76 52 96-45M34 120l62-51-20-62m150 113 12-45-25-37"
          fill="none"
          stroke="var(--color-navy)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity=".2"
          strokeWidth="5"
        />
        <path
          d="M-20 88 86 24l72 46 100-60 92 44M-12 30l84 55 96-54 76 52 96-45"
          fill="none"
          stroke="white"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
        <path
          d="M160 35c-9 0-16 7-16 16 0 11 16 27 16 27s16-16 16-27c0-9-7-16-16-16Z"
          fill="var(--color-periwinkle)"
        />
        <circle cx="160" cy="51" r="5" fill="white" />
      </svg>
    </div>
  )
}

function Footer() {
  const address = siteConfig.address?.trim()
  const mapsUrl = siteConfig.mapsUrl?.trim()
  const mapsEmbedUrl = siteConfig.mapsEmbedUrl?.trim()

  return (
    <footer className="border-t-2 border-navy bg-lavender px-5 py-12 text-navy lg:py-14">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="min-w-0 lg:col-span-4">
            <Logo size="md" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              Social Grow membantu brand merancang dan mengelola konten media
              sosial.
            </p>
            {siteConfig.email?.trim() && (
              <a
                href={`mailto:${siteConfig.email}`}
                className={`${linkStyle} mt-2 inline-flex min-h-11 items-center text-sm`}
              >
                {siteConfig.email}
              </a>
            )}
          </div>

          <div className="grid min-w-0 grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
            <article className={cardStyle}>
              <h2 className="font-display text-2xl text-navy">Platform</h2>
              <ul className="mt-3 flex flex-1 flex-col justify-center gap-1">
                {platformLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${linkStyle} group flex min-h-11 items-center gap-3 text-sm`}
                    >
                      <BrandIcon name={link.icon} />
                      <span className="flex-1 group-hover:underline">
                        {link.label}
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </article>

            <article className={cardStyle}>
              <h2 className="font-display text-2xl text-navy">Information</h2>
              <ul className="mt-3 flex flex-col gap-1">
                {informationLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className={`${linkStyle} flex min-h-9 items-center gap-2 text-sm`}
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 bg-periwinkle"
                      />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </article>

            <article className={`${cardStyle} sm:col-span-2 lg:col-span-1`}>
              <h2 className="font-display text-2xl text-navy">Lokasi</h2>
              <div className="mt-3 flex flex-1 flex-col justify-center gap-3">
                {mapsEmbedUrl ? (
                  <iframe
                    src={mapsEmbedUrl}
                    loading="lazy"
                    title="Peta lokasi Social Grow"
                    className="h-[110px] w-full rounded-xl border-0"
                  />
                ) : (
                  <MapArtwork />
                )}
                {address ? (
                  <>
                    <p className="text-sm leading-relaxed">{address}</p>
                    {mapsUrl && (
                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 w-fit items-center justify-center rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
                      >
                        Buka di Google Maps
                      </a>
                    )}
                  </>
                ) : (
                  <p className="text-sm leading-relaxed">
                    Lokasi akan segera diumumkan.
                  </p>
                )}
              </div>
            </article>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-navy/20 pt-5 text-sm sm:flex-row sm:items-center sm:justify-between">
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
