 import type { ReactNode } from 'react'

type SectionLabelProps = {
  children: ReactNode
}

function SectionLabel({ children }: SectionLabelProps) {
  return (
    <p className="flex items-center gap-2 text-xs font-semibold text-navy">
      <span aria-hidden="true" className="h-1.5 w-1.5 bg-periwinkle" />
      {children}
    </p>
  )
}

export default SectionLabel
