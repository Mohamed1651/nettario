import { Link } from 'react-router-dom'
import SEO from '../components/layout/SEO'

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found"
        description="The page you're looking for doesn't exist."
        path="/404"
      />
      <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:px-8">
        <h1 className="text-4xl font-extrabold text-slate-900">404</h1>
        <p className="mt-3 text-slate-500">We couldn't find that page.</p>
        <Link
          to="/"
          className="mt-6 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Back to calculators
        </Link>
      </div>
    </>
  )
}
