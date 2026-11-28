import type { LucideIcon } from 'lucide-react'

type AdvantageVariant = 'lime' | 'lavender' | 'periwinkle'

export type AdvantageCardProps = {
  id: string
  title: string
  description: string
  icon: LucideIcon
  variant: AdvantageVariant
}

const variantClasses: Record<AdvantageVariant, string> = {
  lime: 'bg-lime text-navy',
  lavender: 'bg-lavender text-navy',
  periwinkle: 'bg-periwinkle text-white',
}

function AdvantageCard({
  title,
  description,
  icon: Icon,
  variant,
}: AdvantageCardProps) {
  return (
    <article
      className={`h-full rounded-3xl p-5 transition-transform duration-200 hover:-translate-y-1 sm:p-6 ${variantClasses[variant]}`}
    >
      <div
        className={`flex h-11 w-11 items-center justify-center rounded-full ${
          variant === 'periwinkle'
            ? 'bg-white/20 text-white'
            : 'bg-periwinkle/15 text-periwinkle'
        }`}
      >
        <Icon size={22} strokeWidth={2} aria-hidden="true" />
      </div>
      <h3 className="mt-5 font-display text-2xl leading-tight">{title}</h3>
      <p className="mt-3 font-body text-sm leading-relaxed sm:text-base">
        {description}
      </p>
    </article>
  )
}

export default AdvantageCard
