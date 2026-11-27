import type { AnchorHTMLAttributes, ReactNode } from 'react'

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode
}

function Button({ children, className = '', ...props }: ButtonProps) {
  return (
    <a
      className={`inline-flex items-center justify-center rounded-xl bg-periwinkle px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${className}`}
      {...props}
    >
      {children}
    </a>
  )
}

export default Button
