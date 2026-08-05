import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import AdContainer from './AdContainer'

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/salary-calculator', label: 'Salary Calculator' },
  { to: '/vat-calculator', label: 'VAT Calculator' },
]

const EXPAT_TAX_LINKS = [
  { to: '/30-percent-ruling', label: 'NL 30% Ruling' },
  { to: '/beckham-law-spain', label: 'ES Beckham Law' },
]

const WEALTH_LINKS = [
  { to: '/box3-investment-tax', label: 'Box 3 Investment Tax' },
  { to: '/gift-tax-calculator', label: 'Gift Tax (Schenkbelasting)' },
  { to: '/inheritance-tax-calculator', label: 'Inheritance Tax (Erfbelasting)' },
  { to: '/healthcare-allowance-calculator', label: 'Healthcare Allowance (Zorgtoeslag)' },
  { to: '/rent-allowance-calculator', label: 'Rent Allowance (Huurtoeslag)' },
]

interface NavDropdownProps {
  label: string
  links: { to: string; label: string }[]
}

function NavDropdown({ label, links }: NavDropdownProps) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const location = useLocation()
  const isActive = links.some((link) => link.to === location.pathname)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="true"
        className={`flex items-center gap-1 rounded-md px-3 py-2 transition-colors ${
          isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
        }`}
      >
        {label}
        <svg
          className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute left-0 top-full z-10 mt-1 w-48 rounded-lg border border-slate-200 bg-white py-1 shadow-lg">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={({ isActive: linkActive }) =>
                `block px-4 py-2 text-sm transition-colors ${
                  linkActive ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <NavLink to="/" className="flex items-center gap-2 text-lg font-bold text-slate-900" end>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-sm text-white">
            €
          </span>
          Nettario
        </NavLink>

        <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-1 text-sm font-medium">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <NavDropdown label="Expat Tax" links={EXPAT_TAX_LINKS} />
          <NavDropdown label="Wealth & Gifts" links={WEALTH_LINKS} />
        </nav>
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-4 sm:px-6 lg:px-8">
        <AdContainer variant="leaderboard" />
      </div>
    </header>
  )
}
