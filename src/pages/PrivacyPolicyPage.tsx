import SEO from '../components/layout/SEO'

export default function PrivacyPolicyPage() {
  return (
    <>
      <SEO
        title="Privacy Policy"
        description="How Nettario handles your data: what we collect (nothing, by default), how advertising cookies work, and your rights."
        path="/privacy-policy"
      />

      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Privacy Policy</h1>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-slate-600">
          <section>
            <h2 className="text-lg font-bold text-slate-900">No data collection by default</h2>
            <p className="mt-2">
              Every calculator on Nettario runs entirely in your browser. The numbers you enter — your
              salary, gift amount, income, or anything else — are processed locally on your device and are
              never sent to, stored on, or logged by any Nettario server. We don't have accounts, sign-ups,
              or a backend database of user inputs.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">Cookies & advertising</h2>
            <p className="mt-2">
              Nettario is supported by advertising. Ad partners such as Google AdSense may use cookies or
              similar technologies to serve ads, including personalized ads based on your browsing activity
              across sites. We don't control how these third parties process that data. You can review and
              manage how Google uses this information at{' '}
              <a
                href="https://myadcenter.google.com/"
                target="_blank"
                rel="noreferrer"
                className="text-blue-700 hover:underline"
              >
                Google's Ad Settings
              </a>
              , and read Google's own policy at{' '}
              <a
                href="https://policies.google.com/technologies/ads"
                target="_blank"
                rel="noreferrer"
                className="text-blue-700 hover:underline"
              >
                policies.google.com/technologies/ads
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">Analytics</h2>
            <p className="mt-2">
              Nettario does not currently use any analytics or tracking tool. If that changes in the future,
              this policy will be updated to reflect what's collected and why.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">Your rights</h2>
            <p className="mt-2">
              Because we don't collect or store personal data ourselves, most data-subject rights under GDPR
              (access, correction, deletion) apply to our third-party ad partners rather than to Nettario
              directly — see the links above to manage those. If you have any question about this policy,
              you can reach us via the <a href="/contact" className="text-blue-700 hover:underline">contact page</a>.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">Children's privacy</h2>
            <p className="mt-2">
              Nettario is not directed at children and we do not knowingly collect information from anyone
              under the age of 16.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">Changes to this policy</h2>
            <p className="mt-2">
              We may update this policy as the site evolves, for example if we add analytics or new ad
              partners. Continued use of Nettario after a change means you accept the updated policy.
            </p>
          </section>
        </div>
      </div>
    </>
  )
}
