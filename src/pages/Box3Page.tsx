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
    question: "What's changing in 2028?",
    answer:
      "Currently (2026-2027) tax is based on a fixed, government-set notional return for each asset type, regardless of what you actually earned. From 2028, the proposed system taxes your actual return instead — real interest, rent, and both realized and unrealized value increases — minus a per-person tax-free return of €1,800.",
  },
  {
    question: 'Is the 2028 system definitely happening?',
    answer:
      'The bill (Wet werkelijk rendement box 3) passed the Tweede Kamer (House of Representatives) in February 2026, but still needs Eerste Kamer approval and could change before taking effect. A reduction of the tax rate to 35% and a higher €1,900 exemption are both under discussion but not yet law — this calculator uses the 36% rate and €1,800 exemption as currently proposed.',
  },
  {
    question: "What isn't modeled here?",
    answer:
      "This is a simplified single-year estimate. It excludes the small debt threshold below which debts don't count, the leegwaarderatio valuation discount for rented property, the 2028 system's multi-year loss carry-forward, and optimal asset allocation between fiscal partners.",
  },
]

function RentedToggle({ value, onChange }: { value: boolean; onChange: (value: boolean) => void }) {
  return (
    <div>
      <span className="block text-sm font-medium text-slate-700">Property status</span>
      <div className="mt-1.5 inline-flex rounded-lg border border-slate-300 bg-slate-50 p-1">
        <button
          type="button"
          onClick={() => onChange(false)}
          className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
            !value ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500'
          }`}
        >
          Personal use
        </button>
        <button
          type="button"
          onClick={() => onChange(true)}
          className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
            value ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500'
          }`}
        >
          Rented out
        </button>
      </div>
    </div>
  )
}

function PartnerToggle({ value, onChange }: { value: boolean; onChange: (value: boolean) => void }) {
  return (
    <div>
      <span className="block text-sm font-medium text-slate-700">Do you have a fiscal partner?</span>
      <div className="mt-1.5 inline-flex rounded-lg border border-slate-300 bg-slate-50 p-1">
        <button
          type="button"
          onClick={() => onChange(false)}
          className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
            !value ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500'
          }`}
        >
          No
        </button>
        <button
          type="button"
          onClick={() => onChange(true)}
          className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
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
        title="Box 3 Investment Tax Calculator (2026-2028)"
        description="Compare your Dutch Box 3 wealth tax under the current deemed-return system against the proposed 2028 actual-return system, across savings, crypto, stocks, precious metals, and real estate."
        path="/box3-investment-tax"
      />

      <CalculatorLayout>
        <CalculatorCard
          title="Box 3 Investment Tax Calculator"
          description="Compare your estimated Dutch wealth tax in 2026, 2027, and under the proposed 2028 actual-return system."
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
          Simplified estimate only, based on the officially confirmed 2026 rates and the currently proposed 2028
          legislation — both the 2027 rates and the entire 2028 system can still change before they take effect.
          Confirm your actual position with the Belastingdienst or a tax advisor.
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
