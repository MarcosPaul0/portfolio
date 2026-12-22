import { Outlet } from 'react-router-dom'

import { useScrollToHash } from '@/hooks/use-scroll-to-hash'

import { Footer } from './footer'
import { Header } from './header'

export function AppLayout() {
  useScrollToHash()

  return (
    <div className="flex min-h-svh flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
