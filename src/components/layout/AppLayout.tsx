import { Suspense } from 'react'
import { Outlet, ScrollRestoration } from 'react-router-dom'
import { Toaster } from 'sonner'
import { AppBackground } from './AppBackground'
import { Footer } from './Footer'
import { Header } from './Header'
import { PageSkeleton } from '@/components/common/Skeletons'

export function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <AppBackground />
      <a
        href="#main-content"
        className="bg-background sr-only rounded-md px-3 py-2 text-sm focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:border"
      >
        Перейти к содержимому
      </a>
      <Header />
      <main id="main-content" className="flex-1">
        <Suspense fallback={<PageSkeleton />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <Toaster position="top-right" />
      <ScrollRestoration />
    </div>
  )
}
