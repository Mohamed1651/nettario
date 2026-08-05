import { Link } from 'react-router-dom'
import AdContainer from './AdContainer'

export default function Sidebar() {
  return (
    <aside className="space-y-6 lg:sticky lg:top-6 lg:self-start">
      <AdContainer variant="rectangle" />

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-900">Other calculators</h2>
        <ul className="mt-3 space-y-2 text-sm">
          <li>
            <Link to="/salary-calculator" className="text-blue-700 hover:underline">
              Gross-to-Net Salary
            </Link>
          </li>
          <li>
            <Link to="/vat-calculator" className="text-blue-700 hover:underline">
              VAT / Invoicing
            </Link>
          </li>
          <li>
            <Link to="/30-percent-ruling" className="text-blue-700 hover:underline">
              Netherlands 30% Ruling
            </Link>
          </li>
          <li>
            <Link to="/beckham-law-spain" className="text-blue-700 hover:underline">
              Spain Beckham Law
            </Link>
          </li>
          <li>
            <Link to="/box3-investment-tax" className="text-blue-700 hover:underline">
              Box 3 Investment Tax
            </Link>
          </li>
          <li>
            <Link to="/gift-tax-calculator" className="text-blue-700 hover:underline">
              Gift Tax (Schenkbelasting)
            </Link>
          </li>
          <li>
            <Link to="/inheritance-tax-calculator" className="text-blue-700 hover:underline">
              Inheritance Tax (Erfbelasting)
            </Link>
          </li>
          <li>
            <Link to="/healthcare-allowance-calculator" className="text-blue-700 hover:underline">
              Healthcare Allowance (Zorgtoeslag)
            </Link>
          </li>
          <li>
            <Link to="/rent-allowance-calculator" className="text-blue-700 hover:underline">
              Rent Allowance (Huurtoeslag)
            </Link>
          </li>
        </ul>
      </div>
    </aside>
  )
}
