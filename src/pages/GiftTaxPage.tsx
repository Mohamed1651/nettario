import { useMemo, useState } from 'react'
import SEO from '../components/layout/SEO'
import AdContainer from '../components/layout/AdContainer'
import CalculatorLayout from '../components/layout/CalculatorLayout'
import CalculatorCard from '../components/ui/CalculatorCard'
import ResultCard from '../components/ui/ResultCard'
import InputField from '../components/ui/InputField'
import SelectField from '../components/ui/SelectField'
import InfoSection from '../components/ui/InfoSection'
import FAQSection from '../components/ui/FAQSection'
import Disclaimer from '../components/ui/Disclaimer'
import { calculateGiftTax } from '../lib/calculations/giftTaxCalculator'
import { GIFT_TAX_ONE_TIME_CHILD_EXEMPTION, GIFT_TAX_TIERS } from '../lib/constants/countries'
import { formatCurrency } from '../lib/format'
import type { GiftRelationship, GiftTaxInputs } from '../lib/calculations/types'

const RELATIONSHIP_OPTIONS: { value: GiftRelationship; label: string }[] = [
  { value: 'child', label: 'Child' },
  { value: 'partner', label: 'Partner' },
  { value: 'grandchild', label: 'Grandchild' },
  { value: 'other', label: 'Other (siblings, friends, etc.)' },
]

const DEFAULT_INPUTS: GiftTaxInputs = {
  giftAmount: 10000,
  relationship: 'child',
  useOneTimeExemption: false,
}

const FAQ_ITEMS = [
  {
    question: 'What is schenkbelasting?',
    answer:
      'Schenkbelasting is Dutch gift tax, paid by the recipient of a gift above the tax-free exemption. The exemption amount and tax rate both depend on your relationship to the person giving the gift.',
  },
  {
    question: 'What is the one-time enhanced exemption for children?',
    answer:
      'Parents can give a child aged 18-40 a one-time gift of €33,129 (2026) tax-free, for any purpose — it no longer has to be for a home or education. Using it replaces that year\'s regular annual exemption, and it can only be claimed once per child, ever.',
  },
  {
    question: 'Does the exemption reset every year?',
    answer:
      'Yes, the annual exemption (€6,908 for a child, €2,769 for everyone else) applies per calendar year, per giver. It is not modeled here, but gifts from both parents are added together against a single child exemption, since the tax authority treats parents as one giver.',
  },
  {
    question: "What isn't modeled here?",
    answer:
      'This is a simplified single-gift estimate. It excludes combining multiple gifts received within the same year from the same giver, and business-succession exemptions (bedrijfsopvolgingsregeling) for gifted company shares.',
  },
  {
    question: 'How much gift tax do grandchildren pay?',
    answer:
      'Grandchildren get the same €2,769 annual exemption as "other" recipients, but a lower tax rate: 18% up to €158,669 and 36% above that, rather than the 30%/40% that applies to siblings, friends, and unrelated recipients.',
  },
  {
    question: 'How much gift tax do siblings or friends pay?',
    answer:
      'Gifts to siblings, friends, or anyone outside the immediate family fall under the "other" category: a €2,769 annual exemption, then 30% tax up to €158,669 and 40% above that — the highest rate tier in Dutch gift tax.',
  },
]

export default function GiftTaxPage() {
  const [inputs, setInputs] = useState<GiftTaxInputs>(DEFAULT_INPUTS)

  const result = useMemo(() => calculateGiftTax(inputs), [inputs])

  function updateField<K extends keyof GiftTaxInputs>(field: K, value: GiftTaxInputs[K]) {
    setInputs((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <>
      <SEO
        title="Dutch Gift Tax Calculator (Schenkbelasting 2026)"
        description="Estimate Dutch schenkbelasting (gift tax) owed on a gift, based on your relationship to the giver and the 2026 exemptions and tax rates."
        path="/gift-tax-calculator"
      />

      <CalculatorLayout>
        <CalculatorCard
          title="Dutch Gift Tax Calculator"
          description="Estimate the schenkbelasting owed on a gift received in the Netherlands."
        >
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <InputField
                id="gift-amount"
                label="Gift amount"
                value={inputs.giftAmount}
                onChange={(v) => updateField('giftAmount', v)}
                prefix="€"
                step={500}
              />
              <SelectField
                id="relationship"
                label="Your relationship to the giver"
                value={inputs.relationship}
                onChange={(v) => updateField('relationship', v as GiftRelationship)}
                options={RELATIONSHIP_OPTIONS}
              />
            </div>

            {inputs.relationship === 'child' && (
              <div>
                <span className="block text-sm font-medium text-slate-700">Exemption to use</span>
                <div className="mt-1.5 flex w-full max-w-xs rounded-lg border border-slate-300 bg-slate-50 p-1">
                  <button
                    type="button"
                    onClick={() => updateField('useOneTimeExemption', false)}
                    className={`flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                      !inputs.useOneTimeExemption ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500'
                    }`}
                  >
                    Annual (€{GIFT_TAX_TIERS.child.annualExemption.toLocaleString('en-IE')})
                  </button>
                  <button
                    type="button"
                    onClick={() => updateField('useOneTimeExemption', true)}
                    className={`flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                      inputs.useOneTimeExemption ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500'
                    }`}
                  >
                    One-time enhanced (€{GIFT_TAX_ONE_TIME_CHILD_EXEMPTION.toLocaleString('en-IE')})
                  </button>
                </div>
                <p className="mt-1.5 text-xs text-slate-400">
                  The one-time exemption is only available once per child, aged 18-40, and replaces the
                  annual exemption for that year.
                </p>
              </div>
            )}
          </div>
        </CalculatorCard>

        <div className="space-y-6">
          <ResultCard
            highlightLabel="Estimated gift tax due"
            highlightValue={formatCurrency(result.taxDue, 0)}
            lines={[
              { label: 'Gift amount', value: formatCurrency(result.giftAmount) },
              { label: 'Tax-free exemption', value: formatCurrency(result.exemption) },
              { label: 'Taxable amount', value: formatCurrency(result.taxableAmount) },
              { label: 'Amount you keep', value: formatCurrency(result.netAmount), emphasis: true },
            ]}
          />

          <AdContainer variant="banner" />
        </div>

        <Disclaimer>
          Simplified estimate only, based on 2026 Belastingdienst exemptions and rates. Confirm your actual
          position with the Belastingdienst or a tax advisor, especially if you've received other gifts this
          year.
        </Disclaimer>

        <InfoSection title="How this calculation works">
          <p>
            The tax-free exemption and the tax rate both depend on your relationship to the giver: children
            and partners pay 10% up to €158,669 and 20% above; grandchildren pay 18%/36%; everyone else pays
            30%/40%. The tax is only charged on the amount above the exemption.
          </p>
        </InfoSection>

        <FAQSection items={FAQ_ITEMS} />
      </CalculatorLayout>
    </>
  )
}
