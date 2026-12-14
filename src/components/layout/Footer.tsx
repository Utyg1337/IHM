import { BrandLogo } from '@/components/brand/BrandLogo'

export function Footer() {
  return (
    <footer className="text-muted-foreground mt-auto border-t border-white/[0.07]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-8 text-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <BrandLogo variant="mark" className="size-8" alt="" />
          <p>I Hate Math — подготовка к профильной математике.</p>
        </div>
        <p>Сделано для подготовки к экзамену.</p>
      </div>
    </footer>
  )
}
