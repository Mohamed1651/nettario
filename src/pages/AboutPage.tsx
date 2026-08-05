import { Link } from 'react-router-dom'
import SEO from '../components/layout/SEO'

export default function AboutPage() {
  return (
    <>
      <SEO
        title="About Nettario"
        description="Why Nettario exists: free, private, client-side financial calculators for the Netherlands and Europe."
        path="/about"
      />

      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">About Nettario</h1>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-slate-600">
          <section>
            <h2 className="text-lg font-bold text-slate-900">What we're building</h2>
            <p className="mt-2">
              Nettario is a free hub of financial calculators, built to make Dutch tax and benefit rules —
              salary, VAT, gift and inheritance tax, healthcare allowance, and more — easy to check without
              wading through Belastingdienst documentation. We also cover a few EU-wide topics: gross-to-net
              salary comparisons across the Netherlands, Germany, and Spain, and Spain's Beckham Law expat
              regime.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">Privacy by design</h2>
            <p className="mt-2">
              Every calculation runs entirely in your browser. Nothing you type — your salary, your gift
              amount, your income — is ever sent to a server. There's nothing to sign up for and nothing of
              yours for us to lose.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">Kept current, kept honest</h2>
            <p className="mt-2">
              Tax rules change every year, and every calculator here is built against the current tax year's
              published figures. Where a calculation simplifies something real — an exemption we don't
              model, an edge case we skip — we say so directly on that calculator's page, rather than
              quietly presenting an incomplete number as gospel.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">Not a substitute for advice</h2>
            <p className="mt-2">
              Nettario's calculators are planning tools, not tax advice. For anything that actually matters —
              a real filing, a real financial decision — confirm the numbers with the Belastingdienst or a
              licensed advisor.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">Get in touch</h2>
            <p className="mt-2">
              Spotted an outdated figure or have a calculator you'd like to see?{' '}
              <Link to="/contact" className="text-blue-700 hover:underline">
                Let us know
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </>
  )
}
