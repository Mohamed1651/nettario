import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 text-base font-bold text-slate-900">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600 text-xs text-white">
                €
              </span>
              Nettario
            </div>
            <p className="mt-3 text-sm text-slate-500">
              Free, fast, client-side financial calculators for people living and working across Europe.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-sm font-semibold text-slate-900">Calculators</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-500">
              <li>
                <Link to="/salary-calculator" className="hover:text-blue-700">
                  Gross-to-Net Salary
                </Link>
              </li>
              <li>
                <Link to="/vat-calculator" className="hover:text-blue-700">
                  VAT / Invoicing
                </Link>
              </li>
              <li>
                <Link to="/30-percent-ruling" className="hover:text-blue-700">
                  Netherlands 30% Ruling
                </Link>
              </li>
              <li>
                <Link to="/beckham-law-spain" className="hover:text-blue-700">
                  Spain Beckham Law
                </Link>
              </li>
              <li>
                <Link to="/box3-investment-tax" className="hover:text-blue-700">
                  Box 3 Investment Tax
                </Link>
              </li>
              <li>
                <Link to="/gift-tax-calculator" className="hover:text-blue-700">
                  Gift Tax (Schenkbelasting)
                </Link>
              </li>
              <li>
                <Link to="/inheritance-tax-calculator" className="hover:text-blue-700">
                  Inheritance Tax (Erfbelasting)
                </Link>
              </li>
              <li>
                <Link to="/healthcare-allowance-calculator" className="hover:text-blue-700">
                  Healthcare Allowance (Zorgtoeslag)
                </Link>
              </li>
              <li>
                <Link to="/rent-allowance-calculator" className="hover:text-blue-700">
                  Rent Allowance (Huurtoeslag)
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold text-slate-900">Disclaimer</h2>
            <p className="mt-3 text-sm text-slate-500">
              All results are simplified estimates for general information purposes only and do not
              constitute tax, legal, or financial advice. Consult a qualified professional for your
              specific situation.
            </p>
          </div>

          <nav aria-label="Company navigation">
            <h2 className="text-sm font-semibold text-slate-900">Company</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-500">
              <li>
                <Link to="/about" className="hover:text-blue-700">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blue-700">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-blue-700">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-blue-700">
                  Terms of Use
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <p className="mt-8 border-t border-slate-100 pt-6 text-xs text-slate-400">
          © {new Date().getFullYear()} Nettario. All calculations run locally in your browser — no data is
          ever sent to a server.
        </p>
      </div>
    </footer>
  )
}
