import { MapPin } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'

function OfficeCard() {
  const hasAddress = Boolean(siteConfig.address?.trim())
  const hasMapsUrl = Boolean(siteConfig.mapsUrl?.trim())

  if (!hasAddress) return null

  return (
    <article
      className={`relative min-w-0 rounded-3xl border-2 border-navy bg-white p-6 sm:p-8 ${
        hasMapsUrl
          ? 'group shadow-[4px_4px_0_0_#0B0F5C] motion-safe:transition-shadow motion-safe:duration-200 motion-safe:hover:shadow-[6px_6px_0_0_#0B0F5C] motion-reduce:transition-none'
          : ''
      }`}
    >
      {hasMapsUrl && (
        <a
          href={siteConfig.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Buka lokasi Social Grow di Google Maps"
          className="absolute inset-0 z-0 cursor-pointer rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy focus-visible:ring-2 focus-visible:ring-navy"
        />
      )}
      <div
        className={
          hasMapsUrl ? 'pointer-events-none relative z-10' : undefined
        }
      >
        <MapPin
          aria-hidden="true"
          className="h-8 w-8 text-navy"
          strokeWidth={1.8}
        />
        <h3 className="mt-3 font-display text-2xl leading-tight text-navy sm:text-3xl">
          Alamat
        </h3>
        <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-navy sm:text-base">
          {siteConfig.address}
        </p>
        {siteConfig.hours?.trim() && (
          <p className="mt-3 text-sm leading-relaxed text-navy">
            Jam operasional: {siteConfig.hours}
          </p>
        )}
        {hasMapsUrl && (
          <a
            href={siteConfig.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-20 pointer-events-auto mt-5 inline-flex min-h-12 w-fit items-center rounded-full border-2 border-navy px-5 py-2 text-center text-sm font-semibold text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
          >
            Buka di Google Maps
          </a>
        )}
      </div>
    </article>
  )
}

export default OfficeCard
