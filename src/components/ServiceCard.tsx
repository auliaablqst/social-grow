export type ServiceCardProps = {
  title: string
  image: string
  imageAlt: string
  imageWidth: number
  imageHeight: number
  description: string
  included: string[]
}

function ServiceCard({
  title,
  image,
  imageAlt,
  imageWidth,
  imageHeight,
  description,
  included,
}: ServiceCardProps) {
  return (
    <article className="flex h-full flex-col rounded-3xl bg-lavender p-5 sm:p-6">
      <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl">
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          decoding="async"
          width={imageWidth}
          height={imageHeight}
          className="h-full w-full scale-[1.25] object-cover object-center transition-transform duration-300 motion-safe:hover:scale-[1.2875] motion-reduce:transition-none"
        />
      </div>

      <h3 className="mt-6 font-display text-2xl leading-tight text-navy sm:text-3xl">
        {title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-navy">{description}</p>

      <h4 className="mt-6 text-sm font-semibold text-navy">What&apos;s Included</h4>
      <ul className="mt-3 space-y-2">
        {included.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2 text-sm leading-relaxed text-navy"
          >
            <span
              aria-hidden="true"
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-periwinkle"
            />
            {item}
          </li>
        ))}
      </ul>
    </article>
  )
}

export default ServiceCard
