import { cn } from '@/lib/utils'

type BrandLogoProps = {
  variant?: 'horizontal' | 'mark'
  theme?: 'dark' | 'light'
  className?: string
  alt?: string
}

const PALETTE = {
  dark: { blue: '#7c9cff', orange: '#ea5810' },
  light: { blue: '#2563eb', orange: '#ea5810' },
} as const

type Palette = (typeof PALETTE)[keyof typeof PALETTE]

function MarkShape({ palette }: { palette: Palette }) {
  return (
    <>
      <path
        d="M62 72c-14-10-32-14-48-12v42c18-2 36 3 48 12V72Z"
        fill={palette.blue}
      />
      <path
        d="M66 72c14-10 32-14 48-12v42c-18-2-36 3-48 12V72Z"
        fill={palette.blue}
      />
      <path
        d="M64.7 92.7c2.4 0 7.5-.2 12.9-3.3 4.2-2.4 6.8-5.5 8.1-7.3 1.5-2.3 3.6-6.2 4.5-11.5 1.4-7.9-.7-14.2-1.8-17-2.5 2-4.9 4-7.4 6 .6-4.1.9-10.7-1.3-18.3-3.5-12.5-11.6-19.9-15-22.8.4 2.4 1 8.9-2.5 15.7-2 3.9-4.7 6.4-6.5 7.9-.5-.8-1.3-1.7-2.2-2.6-1.7-1.5-3.4-2.4-4.6-2.8-.2.7-.5 1.9-.9 3.3-2 6.4-4.5 10-6 12.9-1.5 3.1-3.1 7.9-2.7 15.1 0 1.5-.4 10.4 6.4 17.5 7.6 8 17.7 7.3 19.1 7.2Z"
        fill={palette.orange}
      />
    </>
  )
}

/** Логотип платформы: раскрытая книга с пламенем и вертикальная надпись I Hate Math. */
export function BrandLogo({
  variant = 'horizontal',
  theme = 'dark',
  className,
  alt = 'I Hate Math — подготовка к ЕГЭ по профильной математике',
}: BrandLogoProps) {
  const palette = PALETTE[theme]
  const decorative = alt.length === 0
  const isHorizontal = variant === 'horizontal'

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={isHorizontal ? '0 0 252 128' : '0 0 128 128'}
      width={isHorizontal ? 252 : 128}
      height={128}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : alt}
      aria-hidden={decorative ? true : undefined}
      className={cn('block h-auto w-auto select-none', className)}
    >
      <MarkShape palette={palette} />
      {isHorizontal ? (
        <g
          fontFamily="'Montserrat', ui-sans-serif, system-ui, sans-serif"
          letterSpacing="-0.5"
          fill={palette.blue}
        >
          <text x="134" y="44" fontSize="34" fontWeight="800">
            I
          </text>
          <text x="134" y="80" fontSize="34" fontWeight="800">
            H
          </text>
          <text x="160.1" y="80" fontSize="24" fontWeight="600">
            ate
          </text>
          <text x="134" y="116" fontSize="34" fontWeight="800">
            M
          </text>
          <text x="165.4" y="116" fontSize="24" fontWeight="600">
            ath
          </text>
        </g>
      ) : null}
    </svg>
  )
}
