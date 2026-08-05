import { Link } from 'react-router-dom'
import SEO from '../components/layout/SEO'
import AdContainer from '../components/layout/AdContainer'

const CALCULATORS = [
  {
    to: '/salary-calculator',
    icon: '💶',
    title: 'Gross-to-Net Salary Calculator',
    description:
      'See your real monthly take-home pay in the Netherlands, Germany, or Spain, with a full tax and social security breakdown.',
  },
  {
    to: '/vat-calculator',
    icon: '🧾',
    title: 'VAT / Invoicing Calculator',
    description:
      'Work out net, VAT, and gross amounts instantly using preset EU VAT rates or your own custom rate.',
  },
  {
    to: '/30-percent-ruling',
    icon: '✈️',
    title: 'Netherlands 30% Ruling',
    description:
      'Estimate how much extra you could take home in the Netherlands as a qualifying incoming employee.',
  },
  {
    to: '/beckham-law-spain',
    icon: '⚽',
    title: 'Spain Beckham Law',
    description:
      'Estimate your tax saving under Spain\'s flat-rate regime for qualifying incoming employees.',
  },
  {
    to: '/box3-investment-tax',
    icon: '📈',
    title: 'Box 3 Investment Tax',
    description:
      'Estimate your 2026 Dutch wealth tax on savings, crypto, stocks, precious metals, and real estate.',
  },
  {
    to: '/gift-tax-calculator',
    icon: '🎁',
    title: 'Gift Tax (Schenkbelasting)',
    description:
      'Estimate Dutch gift tax owed on a gift, based on your relationship to the giver and the 2026 exemptions.',
  },
  {
    to: '/inheritance-tax-calculator',
    icon: '🏛️',
    title: 'Inheritance Tax (Erfbelasting)',
    description:
      'Estimate Dutch inheritance tax owed on an inheritance, based on your relationship to the deceased and the 2026 exemptions.',
  },
  {
    to: '/healthcare-allowance-calculator',
    icon: '🏥',
    title: 'Healthcare Allowance (Zorgtoeslag)',
    description:
      'Estimate your 2026 Dutch zorgtoeslag based on your income, assets, and whether you have a toeslagpartner.',
  },
  {
    to: '/rent-allowance-calculator',
    icon: '🏠',
    title: 'Rent Allowance (Huurtoeslag)',
    description:
      'Estimate your 2026 Dutch huurtoeslag based on your rent, income, assets, and whether you have a toeslagpartner.',
  },
]

export default function Home() {
  return (
    <>
      <SEO
        title="Free EU Salary, VAT & 30% Ruling Calculators"
        description="Fast, free, client-side financial calculators for Europe: gross-to-net salary (NL, DE, ES), EU VAT/invoicing, and the Dutch 30% ruling estimator."
        path="/"
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            The Netherlands financial calculators, done right
          </h1>
          <p className="mt-4 text-lg text-slate-500">
            Salary, VAT, and expat tax estimates for the Netherlands, Germany, and Spain — calculated
            instantly in your browser. No sign-up, no data collection, no server round-trip.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CALCULATORS.map((calc) => (
            <Link
              key={calc.to}
              to={calc.to}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                {calc.icon}
              </span>
              <h2 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-blue-700">
                {calc.title}
              </h2>
              <p className="mt-2 text-sm text-slate-500">{calc.description}</p>
              <span className="mt-4 inline-flex items-center text-sm font-semibold text-blue-700">
                Try it
                <svg
                  className="ml-1 h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-14">
          <AdContainer variant="banner" />
        </div>

        <section className="mx-auto mt-14 max-w-3xl">
          <h2 className="text-2xl font-bold text-slate-900">Why Nettario?</h2>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
            <p>
              Moving to a new country or freelancing across the EU means untangling unfamiliar tax
              brackets, social security rules, and VAT rates. Nettario brings the most common
              calculations together in one fast, ad-supported hub — every calculation runs locally on
              your device, so your salary and invoice figures never leave your browser.
            </p>
            <p>
              All figures are simplified estimates intended for general planning purposes. For a
              decision that matters, always confirm the numbers with a licensed tax advisor or your
              local tax authority.
            </p>
          </div>
        </section>
      </div>
    </>
  )
}
