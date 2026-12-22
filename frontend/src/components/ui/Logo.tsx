/**
 * Ububa logo: the slashed "U" mark (public/Logo.svg) followed by the word "Ububa",
 * both in the original brand colour #071019.
 */

export const brand = {
  ink: '#071019',
  blue: '#1E3856',
  orange: '#F6921E',
  mist: '#F2F9FF',
} as const

// Paths from public/Logo.svg (viewBox cropped to the mark's bounds)
const MARK_VIEWBOX = '4 5 32 39'
const MARK_PATHS = [
  'M16.7267 42.2334C23.9796 43.4587 31.88 40.691 34.7338 33.62C35.5004 31.7396 35.8837 29.7247 35.8611 27.6939V23.0711L16.7267 42.2334ZM4.13794 5.49951V19.846L12.5274 11.4303L18.4968 5.48571L4.13794 5.49951Z',
  'M35.8611 5.49486V14.0692C28.5462 21.393 17.5578 32.3971 10.2452 39.7163C8.45398 38.4975 6.97193 36.8767 5.91718 34.983C4.86244 33.0892 4.26417 30.9749 4.17009 28.8087L27.4051 5.54543L27.4465 5.58681V5.49486H35.8611Z',
]

interface LogoMarkProps {
  color?: string
  className?: string
  title?: string
}

export function LogoMark({ color = brand.ink, className = 'h-8 w-auto', title }: LogoMarkProps) {
  return (
    <svg
      viewBox={MARK_VIEWBOX}
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      xmlns="http://www.w3.org/2000/svg"
    >
      {MARK_PATHS.map((d) => (
        <path key={d} d={d} fill={color} />
      ))}
    </svg>
  )
}

interface LogoProps {
  /** `dark` = #071019 for light backgrounds, `light` = mist for dark backgrounds */
  tone?: 'dark' | 'light'
  /** Sets the overall size: the mark's height and the word's cap height follow the font size */
  className?: string
}

export function Logo({ tone = 'dark', className = 'text-[1.75rem]' }: LogoProps) {
  const color = tone === 'dark' ? brand.ink : brand.mist
  return (
    <span
      className={`inline-flex items-center gap-[0.3em] leading-none ${className}`}
      style={{ color }}
      role="img"
      aria-label="Ububa Technology Limited"
    >
      <LogoMark color={color} className="h-[1.05em] w-auto shrink-0" />
      <span
        aria-hidden
        className="font-semibold tracking-[-0.03em]"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        Ububa
      </span>
    </span>
  )
}
