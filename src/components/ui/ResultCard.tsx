interface ResultLine {
  label: string
  value: string
  emphasis?: boolean
}

interface ResultCardProps {
  highlightLabel: string
  highlightValue: string
  lines: ResultLine[]
}

export default function ResultCard({ highlightLabel, highlightValue, lines }: ResultCardProps) {
  return (
    <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-6 sm:p-8">
      <p className="text-sm font-medium text-blue-700">{highlightLabel}</p>
      <p className="mt-1 text-4xl font-extrabold tracking-tight text-slate-900">{highlightValue}</p>

      <dl className="mt-6 divide-y divide-blue-100 border-t border-blue-100">
        {lines.map((line) => (
          <div key={line.label} className="flex items-center justify-between gap-4 py-3">
            <dt className={`text-sm ${line.emphasis ? 'font-semibold text-slate-900' : 'text-slate-500'}`}>
              {line.label}
            </dt>
            <dd className={`text-sm tabular-nums ${line.emphasis ? 'font-semibold text-slate-900' : 'text-slate-700'}`}>
              {line.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
