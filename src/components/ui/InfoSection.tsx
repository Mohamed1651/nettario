import type { ReactNode } from 'react'

interface InfoSectionProps {
  title: string
  children: ReactNode
}

export default function InfoSection({ title, children }: InfoSectionProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
      <h2 className="text-xl font-bold text-slate-900">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-600">{children}</div>
    </section>
  )
}
