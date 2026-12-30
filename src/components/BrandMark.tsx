import { useId } from 'react'

type BrandMarkProps = {
  className?: string
  title?: string
}

/**
 * Marca "D partido": a haste e o bojo do D separados por uma pequena fenda.
 * Grade 64, traço 6, gradiente da marca. As cores vêm da paleta e escurecem
 * no tema claro para manter contraste.
 */
export function BrandMark({ className, title }: BrandMarkProps) {
  const gradientId = `brand-mark-${useId().replace(/:/g, '')}`

  return (
    <svg
      aria-hidden={title ? undefined : true}
      className={className}
      fill="none"
      role={title ? 'img' : undefined}
      viewBox="6 6.5 51 51"
      xmlns="http://www.w3.org/2000/svg"
    >
      {title ? <title>{title}</title> : null}
      <defs>
        <linearGradient id={gradientId} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0" style={{ stopColor: 'var(--accent-start)' }} />
          <stop offset=".5" style={{ stopColor: 'var(--accent-mid)' }} />
          <stop offset="1" style={{ stopColor: 'var(--accent-end)' }} />
        </linearGradient>
      </defs>
      <g stroke={`url(#${gradientId})`} strokeLinecap="round" strokeLinejoin="round" strokeWidth="6">
        <path d="M13 10 V54" />
        <path d="M25.5 10 H28 A22 22 0 0 1 28 54 H25.5" />
      </g>
    </svg>
  )
}
