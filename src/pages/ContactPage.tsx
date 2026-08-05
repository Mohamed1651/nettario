import SEO from '../components/layout/SEO'

// TODO: replace with a real monitored inbox before launch.
const CONTACT_EMAIL = 'hello@nettario.com'

export default function ContactPage() {
  return (
    <>
      <SEO
        title="Contact"
        description="Report an outdated figure, a bug, or suggest a calculator for Nettario."
        path="/contact"
      />

      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Contact</h1>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-600">
          <p>
            Found an outdated tax figure, a bug, or want to suggest a new calculator? We'd like to hear
            about it — corrections to real tax rules matter most, since Nettario's whole value is being
            accurate for the current year.
          </p>

          <p>
            Email us at{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-blue-700 hover:underline">
              {CONTACT_EMAIL}
            </a>
            .
          </p>

          <p>
            When reporting a figure that looks wrong, it helps to include which calculator, what number you
            expected, and a link to the official source if you have one.
          </p>
        </div>
      </div>
    </>
  )
}
