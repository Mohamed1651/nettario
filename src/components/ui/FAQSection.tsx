interface FAQItem {
  question: string
  answer: string
}

interface FAQSectionProps {
  items: FAQItem[]
}

export default function FAQSection({ items }: FAQSectionProps) {
  return (
    <section aria-labelledby="faq-heading" className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
      <h2 id="faq-heading" className="text-xl font-bold text-slate-900">
        Frequently asked questions
      </h2>
      <div className="mt-4 divide-y divide-slate-100">
        {items.map((item) => (
          <details key={item.question} className="group py-4">
            <summary className="flex items-center justify-between gap-4 text-sm font-semibold text-slate-800">
              {item.question}
              <svg
                className="faq-chevron h-4 w-4 flex-shrink-0 text-slate-400 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
