import { cn } from '@/lib/utils'

type BrandLogoProps = {
  variant?: 'horizontal' | 'mark'
  theme?: 'dark' | 'light'
  className?: string
  alt?: string
}

const PALETTE = {
  dark: { blue: '#7c9cff', orange: '#ff8a2a' },
  light: { blue: '#2563eb', orange: '#ea580c' },
} as const

type Palette = (typeof PALETTE)[keyof typeof PALETTE]

function MarkShape({ palette }: { palette: Palette }) {
  return (
    <>
      <path
        d="M62 72 C48 62 30 58 14 60 L14 102 C32 100 50 105 62 114 Z"
        fill={palette.blue}
      />
      <path
        d="M66 72 C80 62 98 58 114 60 L114 102 C96 100 78 105 66 114 Z"
        fill={palette.blue}
      />
      <path
        d="M64 14 C70 28 83 34 80 53 C78 65 70 69 68 80 C67 84 65 87 64 90 C63 87 61 84 60 80 C58 69 50 65 48 53 C45 34 58 28 64 14 Z"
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
            <tspan fontSize="24" fontWeight="600">
              ate
            </tspan>
          </text>
          <text x="134" y="116" fontSize="34" fontWeight="800">
            M
            <tspan fontSize="24" fontWeight="600">
              ath
            </tspan>
          </text>
        </g>
      ) : null}
    </svg>
  )
}
