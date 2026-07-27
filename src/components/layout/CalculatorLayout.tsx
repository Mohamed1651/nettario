import type { ReactNode } from 'react'
import Sidebar from './Sidebar'

interface CalculatorLayoutProps {
  children: ReactNode
}

export default function CalculatorLayout({ children }: CalculatorLayoutProps) {
  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_300px] lg:px-8">
      <main className="min-w-0 space-y-10">{children}</main>
      <Sidebar />
    </div>
  )
}
