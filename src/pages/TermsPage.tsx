import SEO from '../components/layout/SEO'

export default function TermsPage() {
  return (
    <>
      <SEO
        title="Terms of Use"
        description="The terms governing your use of Nettario's free financial calculators."
        path="/terms"
      />

      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Terms of Use</h1>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-slate-600">
          <section>
            <h2 className="text-lg font-bold text-slate-900">Acceptance of terms</h2>
            <p className="mt-2">
              By using Nettario, you agree to these terms. If you don't agree, please don't use the site.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">What Nettario is</h2>
            <p className="mt-2">
              Nettario provides free, client-side financial calculators covering salary, VAT, and Dutch tax
              and benefit topics. There are no accounts, no sign-ups, and no paid tiers — every calculation
              runs locally in your browser.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">Not tax, legal, or financial advice</h2>
            <p className="mt-2">
              Every calculator on this site produces a simplified estimate for general informational
              purposes only. Results do not constitute tax, legal, or financial advice, and may not reflect
              your exact circumstances, regional variations, or the most recent rule changes. Always confirm
              any figure that matters with a licensed advisor or the relevant tax authority before acting on
              it.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">No warranty</h2>
            <p className="mt-2">
              Nettario is provided "as is," without warranty of any kind, express or implied, including but
              not limited to accuracy, completeness, or fitness for a particular purpose.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">Limitation of liability</h2>
            <p className="mt-2">
              To the fullest extent permitted by law, Nettario and its operator are not liable for any loss
              or damage arising from your use of, or reliance on, this site or its calculators.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">Third-party links and advertising</h2>
            <p className="mt-2">
              Nettario displays advertising served by third parties and may link to external sites. We don't
              control and aren't responsible for the content, accuracy, or practices of those third parties.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">Intellectual property</h2>
            <p className="mt-2">
              The Nettario name, design, and underlying code are the property of their owner. You're welcome
              to use the calculators for personal or professional reference; you may not copy or republish
              the site's content or code without permission.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">Changes to these terms</h2>
            <p className="mt-2">
              We may update these terms as the site evolves. Continued use of Nettario after a change means
              you accept the updated terms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">Contact</h2>
            <p className="mt-2">
              Questions about these terms? Reach out via the{' '}
              <a href="/contact" className="text-blue-700 hover:underline">
                contact page
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </>
  )
}
