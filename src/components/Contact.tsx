import Button from './ui/Button'
import { siteConfig } from '../data/siteConfig'

function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="section-y px-5 text-center"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-4xl">
          <h2
            id="contact-title"
            className="font-display text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.95] text-navy"
          >
            Let&apos;s Make Your Social Media Grow
          </h2>
          <p className="mt-3 text-lg font-semibold text-navy sm:text-xl">
            Ready to Grow Your Brand?
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-navy sm:text-base">
            Siap mengembangkan brand Anda melalui strategi dan konten media
            sosial yang tepat? Mari mulai percakapan dan rencanakan langkah
            berikutnya bersama Social Grow.
          </p>
          <Button
            href="https://wa.me/6287824962012"
            target="_blank"
            rel="noreferrer"
            className="mt-10 md:mt-12"
          >
            Let&apos;s Grow Together
          </Button>
          {siteConfig.instagram?.trim() && (
            <p className="mt-4 text-sm text-navy">
              Atau kunjungi kami di Instagram{' '}
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                @socia.lgroww
              </a>
            </p>
          )}
        </div>
      </div>
    </section>
  )
}

export default Contact
