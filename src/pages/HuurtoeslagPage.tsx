import { useState, useMemo } from 'react'
import CalculatorLayout from '../components/layout/CalculatorLayout'
import SEO from '../components/layout/SEO'
import CalculatorCard from '../components/ui/CalculatorCard'
import type { HuurtoeslagInputs } from '../lib/calculations/types'
import { calculateHuurtoeslag } from '../lib/calculations/huurtoeslagCalculator'
import InputField from '../components/ui/InputField'
import ResultCard from '../components/ui/ResultCard'
import AdContainer from '../components/layout/AdContainer'
import Disclaimer from '../components/ui/Disclaimer'
import InfoSection from '../components/ui/InfoSection'
import FAQSection from '../components/ui/FAQSection'
import { formatCurrency } from '../lib/format'

const DEFAULT_INPUTS: HuurtoeslagInputs = {
  rent: 700,
  income: 25000,
  assets: 10000,
  hasPartner: false,
}

const FAQ_ITEMS = [
  {
    question: 'What is huurtoeslag?',
    answer:
      'Huurtoeslag is a Dutch government contribution toward your rent, means-tested against your rent amount, income, and assets.',
  },
  {
    question: 'Why does my rent affect the calculation, not just my income?',
    answer:
      "Unlike zorgtoeslag, huurtoeslag is based on your actual rent. The first part of your rent (up to the basishuur) is always your own contribution, the next part is reimbursed at 100%, then 65%, then 40% as your rent gets higher — before your income-based reduction is applied on top.",
  },
  {
    question: "What isn't modeled here?",
    answer:
      "This is a simplified estimate for single-person and two-person (partner) households. It doesn't model households with children, who get a higher aftoppingsgrens (€764.14 instead of €713.02), or the lower rent limit that applies to tenants under 21.",
  },
  {
    question: 'How much savings can I have and still get huurtoeslag?',
    answer:
      'For 2026, your assets can be at most €38,479 if you\'re single, or €76,958 combined with a toeslagpartner. Go one cent over that and you lose huurtoeslag entirely, regardless of how low your income or how high your rent is.',
  },
]

export default function HuurtoeslagPage() {
  const [inputs, setInputs] = useState<HuurtoeslagInputs>(DEFAULT_INPUTS)
  const result = useMemo(() => calculateHuurtoeslag(inputs), [inputs])

  function updateField<K extends keyof HuurtoeslagInputs>(field: K, value: HuurtoeslagInputs[K]) {
    setInputs((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <>
      <SEO
        title="Dutch Rent Allowance Calculator (Huurtoeslag 2026)"
        description="Estimate your Dutch huurtoeslag (rent allowance) for 2026 based on your rent, income, and how much savings you can have and still qualify."
        path="/rent-allowance-calculator"
      />

      <CalculatorLayout>
        <CalculatorCard
          title="Dutch Rent Allowance Calculator"
          description="Estimate your 2026 huurtoeslag based on your rent, income, and assets."
        >
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <InputField
                id="rent"
                label="Monthly rent"
                value={inputs.rent}
                onChange={(v) => updateField('rent', v)}
                prefix="€"
                step={25}
              />
              <InputField
                id="income"
                label="Annual income (toetsingsinkomen)"
                value={inputs.income}
                onChange={(v) => updateField('income', v)}
                prefix="€"
                step={500}
              />
              <InputField
                id="assets"
                label="Assets (savings, investments)"
                value={inputs.assets}
                onChange={(v) => updateField('assets', v)}
                prefix="€"
                step={1000}
              />
            </div>

            <div>
              <span className="block text-sm font-medium text-slate-700">Do you have a toeslagpartner?</span>
              <div className="mt-1.5 flex w-full max-w-xs rounded-lg border border-slate-300 bg-slate-50 p-1">
                <button
                  type="button"
                  onClick={() => updateField('hasPartner', false)}
                  className={`flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                    !inputs.hasPartner ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500'
                  }`}
                >
                  No
                </button>
                <button
                  type="button"
                  onClick={() => updateField('hasPartner', true)}
                  className={`flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                    inputs.hasPartner ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500'
                  }`}
                >
                  Yes
                </button>
              </div>
            </div>
          </div>
        </CalculatorCard>

        <div className="space-y-6">
          <ResultCard
            highlightLabel={result.isEligible ? 'Estimated monthly huurtoeslag' : 'Not eligible for huurtoeslag'}
            highlightValue={result.isEligible ? formatCurrency(result.monthlyAllowance, 0) : 'Not eligible'}
            lines={[
              { label: 'Annual allowance', value: formatCurrency(result.annualAllowance, 0) },
              { label: 'Monthly allowance', value: formatCurrency(result.monthlyAllowance, 0), emphasis: true },
              { label: 'Eligibility', value: result.isEligible ? 'Eligible' : 'Not eligible' },
            ]}
          />

          <AdContainer variant="banner" />
        </div>

        <Disclaimer>
          Simplified estimate only, based on 2026 published thresholds. Confirm your actual entitlement with
          Dienst Toeslagen.
        </Disclaimer>

        <InfoSection title="How this calculation works">
          <p>
            Your rent is reimbursed in three tiers: 100% for the portion between the basishuur (€202.52
            single / €200.71 with a partner) and €498.20, 65% for the portion between €498.20 and €713.02,
            and 40% for the portion between €713.02 and the €932.93 rent cap. That base amount is then
            reduced by a fixed rate for every euro of income above the minimum threshold, floored at €0.
          </p>
        </InfoSection>

        <FAQSection items={FAQ_ITEMS} />
      </CalculatorLayout>
    </>
  )
}
