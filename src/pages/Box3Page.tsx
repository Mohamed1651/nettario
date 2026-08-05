import { useMemo, useState } from 'react'
import SEO from '../components/layout/SEO'
import CalculatorLayout from '../components/layout/CalculatorLayout'
import CalculatorCard from '../components/ui/CalculatorCard'
import InputField from '../components/ui/InputField'
import InfoSection from '../components/ui/InfoSection'
import FAQSection from '../components/ui/FAQSection'
import Disclaimer from '../components/ui/Disclaimer'
import { calculateBox3 } from '../lib/calculations/box3Calculator'
import type { Box3Inputs } from '../lib/calculations/types'
import ResultCard from '../components/ui/ResultCard'
import { formatCurrency } from '../lib/format'

const DEFAULT_INPUTS: Box3Inputs = {
  bankBalance: 30000,
  crypto: 5000,
  stocksBonds: 40000,
  preciousMetals: 0,
  realEstateValue: 0,
  debt: 0,
  hasFiscalPartner: false
}

const FAQ_ITEMS = [
  {
    question: 'What is Box 3?',
    answer:
      'Box 3 is the part of Dutch income tax that covers savings and investments (as opposed to Box 1 for wages and Box 2 for substantial business interests). Above a tax-free threshold, you pay 36% tax on a return calculated from your wealth.',
  },
  {
    question: 'Does this include the proposed 2028 actual-return system?',
    answer:
      "No — this calculator models only the current 2026 deemed-return system. The 2028 reform (Wet werkelijk rendement box 3) passed the Tweede Kamer in February 2026 but still needs Eerste Kamer approval and could change before taking effect, so we're not modeling it as a settled comparison yet.",
  },
  {
    question: "What isn't modeled here?",
    answer:
      "This is a simplified single-year (2026) estimate. It excludes the small debt threshold below which debts don't count, the leegwaarderatio valuation discount for rented property, and optimal asset allocation between fiscal partners.",
  },
  {
    question: 'How is crypto taxed in Box 3?',
    answer:
      'Cryptocurrency counts as "other assets," the same category as stocks and secondary real estate — it is taxed at the 6% notional rate for 2026 regardless of whether you actually gained or lost money on it.',
  },
  {
    question: 'Does having a fiscal partner change my Box 3 calculation?',
    answer:
      'Yes — a fiscal partner doubles your tax-free exemption to €118,714, and you can combine both partners\' assets and debts into one shared calculation. Toggle "Do you have a fiscal partner?" above to see the effect.',
  },
]

function PartnerToggle({ value, onChange }: { value: boolean; onChange: (value: boolean) => void }) {
  return (
    <div>
      <span className="block text-sm font-medium text-slate-700">Do you have a fiscal partner?</span>
      <div className="mt-1.5 flex w-full max-w-xs rounded-lg border border-slate-300 bg-slate-50 p-1">
        <button
          type="button"
          onClick={() => onChange(false)}
          className={`flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
            !value ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500'
          }`}
        >
          No
        </button>
        <button
          type="button"
          onClick={() => onChange(true)}
          className={`flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
            value ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500'
          }`}
        >
          Yes
        </button>
      </div>
      <p className="mt-1.5 text-xs text-slate-400">Doubles your tax-free exemption in every system below.</p>
    </div>
  )
}

export default function Box3Page() {
  const [inputs, setInputs] = useState<Box3Inputs>(DEFAULT_INPUTS)

  const result = useMemo(() => calculateBox3(inputs), [inputs])

  function updateField<K extends keyof Box3Inputs>(field: K, value: Box3Inputs[K]) {
    setInputs((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <>
      <SEO
        title="Box 3 Investment Tax Calculator (2026)"
        description="Estimate your 2026 Dutch Box 3 wealth tax on savings, crypto, stocks, precious metals, and real estate under the deemed-return system."
        path="/box3-investment-tax"
      />

      <CalculatorLayout>
        <CalculatorCard
          title="Box 3 Investment Tax Calculator"
          description="Estimate your 2026 Dutch wealth tax on savings and investments."
        >
          <div className="space-y-8">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">Bank & savings</h2>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <InputField
                  id="bank-balance"
                  label="Bank balance"
                  value={inputs.bankBalance}
                  onChange={(v) => updateField('bankBalance', v)}
                  prefix="€"
                  step={500}
                />    
              </div>
            </div>

            <div className="border-t border-slate-100 pt-6">
              <h2 className="text-sm font-semibold text-slate-900">Cryptocurrency</h2>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <InputField
                  id="crypto-value"
                  label="Current value"
                  value={inputs.crypto}
                  onChange={(v) => updateField('crypto', v)}
                  prefix="€"
                  step={500}
                />
              </div>
            </div>

            <div className="border-t border-slate-100 pt-6">
              <h2 className="text-sm font-semibold text-slate-900">Stocks & bonds</h2>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <InputField
                  id="stocks-value"
                  label="Current value"
                  value={inputs.stocksBonds}
                  onChange={(v) => updateField('stocksBonds', v)}
                  prefix="€"
                  step={500}
                />
              </div>
            </div>

            <div className="border-t border-slate-100 pt-6">
              <h2 className="text-sm font-semibold text-slate-900">Precious metals</h2>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <InputField
                  id="metals-value"
                  label="Current value"
                  value={inputs.preciousMetals}
                  onChange={(v) => updateField('preciousMetals', v)}
                  prefix="€"
                  step={500}
                />
              </div>
            </div>

            <div className="border-t border-slate-100 pt-6">
              <h2 className="text-sm font-semibold text-slate-900">Real estate (secondary property)</h2>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <InputField
                  id="real-estate-value"
                  label="WOZ value"
                  value={inputs.realEstateValue}
                  onChange={(v) => updateField('realEstateValue', v)}
                  prefix="€"
                  step={5000}
                />                
              </div>
            </div>

            <div className="border-t border-slate-100 pt-6">
              <h2 className="text-sm font-semibold text-slate-900">Debts</h2>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <InputField
                  id="debt-value"
                  label="Total debt (excl. mortgage on primary home)"
                  value={inputs.debt}
                  onChange={(v) => updateField('debt', v)}
                  prefix="€"
                  step={500}
                />
              </div>
            </div>

            <div className="border-t border-slate-100 pt-6">
              <PartnerToggle value={inputs.hasFiscalPartner} onChange={(v) => updateField('hasFiscalPartner', v)} />
            </div>
          </div>
        </CalculatorCard>

        <div className="space-y-6">
          <ResultCard
            highlightLabel="Estimated 2026 Box 3 tax"
            highlightValue={formatCurrency(result.taxDue, 0)}
            lines={[
              { label: 'Total wealth', value: formatCurrency(result.totalAssets - result.totalDebt) },
              { label: 'Tax-free exemption', value: formatCurrency(result.exemption) },
              { label: 'Notional return', value: formatCurrency(result.grossReturn) },
              { label: 'Taxable return', value: formatCurrency(result.taxableReturn) },
              { label: 'Tax due (36%)', value: formatCurrency(result.taxDue), emphasis: true },
            ]}
          />
        </div>
        <Disclaimer>
          Simplified estimate only, based on the officially confirmed 2026 Box 3 rates. Confirm your actual
          position with the Belastingdienst or a tax advisor.
        </Disclaimer>

        <InfoSection title="How this calculation works">
          <p>
            Each asset category is taxed on a fixed notional return set by law (bank, other
            assets, and debts each have their own percentage), regardless of what you actually earned, and the
            tax-free exemption is applied proportionally against that notional return.
          </p>
        </InfoSection>

        <FAQSection items={FAQ_ITEMS} />
      </CalculatorLayout>
    </>
  )
}
