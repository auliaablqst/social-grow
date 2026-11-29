import { useEffect, useRef, useState } from 'react'
import { siteConfig } from '../data/siteConfig'
import SectionLabel from './ui/SectionLabel'

const initialMessage = encodeURIComponent(
  'Halo Social Grow, saya ingin konsultasi layanan',
)

function ContactCard() {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>(
    'idle',
  )
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${initialMessage}`
  const displayNumber = siteConfig.whatsapp
    .replace(/^62/, '0')
    .replace(/(\d{4})(?=\d)/g, '$1-')

  useEffect(
    () => () => {
      if (resetTimer.current) clearTimeout(resetTimer.current)
    },
    [],
  )

  async function copyNumber() {
    if (resetTimer.current) clearTimeout(resetTimer.current)

    try {
      await navigator.clipboard.writeText(displayNumber)
      setCopyStatus('copied')
      resetTimer.current = setTimeout(() => setCopyStatus('idle'), 2000)
    } catch {
      setCopyStatus('error')
    }
  }

  return (
    <div className="group relative min-w-0 rounded-2xl shadow-[2px_2px_0_0_#0B0F5C] motion-safe:transition-shadow motion-safe:duration-200 motion-safe:hover:shadow-[4px_4px_0_0_#0B0F5C] motion-reduce:transition-none">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat Putri via WhatsApp"
        className="absolute inset-0 z-0 cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 focus-visible:ring-offset-lime"
      />
      <div className="pointer-events-none relative z-10 p-4 sm:p-5">
        <SectionLabel>Start a Project</SectionLabel>
        <h2
          id="start-project-title"
          className="mt-3 font-display text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.95] text-navy"
        >
          Yuk, mulai proyekmu.
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-navy sm:text-base">
          Ceritakan kebutuhan brand kamu, nanti kami bantu cari arah yang pas.
        </p>

        <div className="mt-7">
          {siteConfig.contactRole?.trim() && (
            <p className="text-sm font-semibold text-navy">
              {siteConfig.contactRole}
            </p>
          )}
          {siteConfig.contactName?.trim() && (
            <h3 className="mt-1 font-display text-2xl leading-tight text-navy sm:text-3xl">
              {siteConfig.contactName}
            </h3>
          )}

          <a
            href={`tel:+${siteConfig.whatsapp}`}
            className="relative z-20 pointer-events-auto mt-4 inline-flex min-h-12 max-w-full items-center rounded-md font-display text-[clamp(1.75rem,5vw,2.5rem)] leading-tight text-navy underline decoration-1 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
          >
            {displayNumber}
          </a>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-20 pointer-events-auto inline-flex min-h-12 w-full items-center justify-center rounded-full border-2 border-navy bg-navy px-5 py-2 text-center text-sm font-semibold text-white shadow-[3px_3px_0_0_#0B0F5C] transition-[transform,box-shadow] duration-200 motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-[5px_5px_0_0_#0B0F5C] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy sm:w-auto"
            >
              Chat via WhatsApp
            </a>
            <button
              type="button"
              onClick={copyNumber}
              aria-live="polite"
              className="relative z-20 pointer-events-auto inline-flex min-h-12 w-full items-center justify-center rounded-full border-2 border-navy bg-transparent px-5 py-2 text-sm font-semibold text-navy shadow-[3px_3px_0_0_#0B0F5C] transition-[transform,box-shadow] duration-200 motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-[5px_5px_0_0_#0B0F5C] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy sm:w-auto"
            >
              {copyStatus === 'copied'
                ? 'Tersalin'
                : copyStatus === 'error'
                  ? 'Gagal menyalin'
                  : 'Salin nomor'}
            </button>
          </div>

          {copyStatus === 'error' && (
            <p role="status" className="mt-2 text-sm text-navy">
              Nomor tidak dapat disalin. Silakan salin nomor di atas.
            </p>
          )}
          {siteConfig.hours?.trim() && (
            <p className="mt-5 text-sm leading-relaxed text-navy">
              Jam operasional: {siteConfig.hours}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default ContactCard
