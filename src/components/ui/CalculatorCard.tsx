import type { ReactNode } from 'react'

interface CalculatorCardProps {
  title: string
  description?: string
  children: ReactNode
}

export default function CalculatorCard({ title, description, children }: CalculatorCardProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
      {description && <p className="mt-2 text-slate-500">{description}</p>}
      <div className="mt-6">{children}</div>
    </section>
  )
}
