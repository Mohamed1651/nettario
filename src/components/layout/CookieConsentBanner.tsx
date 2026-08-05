import { Link } from 'react-router-dom'
import { setStoredConsent, useCookieConsent } from '../../lib/hooks/useCookieConsent'

export default function CookieConsentBanner() {
  const consent = useCookieConsent()

  if (consent !== null) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white px-4 py-4 shadow-lg sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-600">
          Nettario uses cookies for advertising. See our{' '}
          <Link to="/privacy-policy" className="text-blue-700 hover:underline">
            Privacy Policy
          </Link>{' '}
          for details.
        </p>
        <div className="flex flex-shrink-0 gap-2">
          <button
            type="button"
            onClick={() => setStoredConsent('rejected')}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
          >
            Reject non-essential
          </button>
          <button
            type="button"
            onClick={() => setStoredConsent('accepted')}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  )
}
