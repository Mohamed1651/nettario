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
import { calculateVat } from '../lib/calculations/vatCalculator'
import { EU_VAT_RATES } from '../lib/constants/countries'
import { formatCurrency } from '../lib/format'
import type { VatDirection } from '../lib/calculations/types'

const CUSTOM_RATE_VALUE = 'CUSTOM'

const RATE_OPTIONS = [
  ...EU_VAT_RATES.map((c) => ({ value: c.code, label: `${c.name} (${c.rate}%)` })),
  { value: CUSTOM_RATE_VALUE, label: 'Custom rate…' },
]

const FAQ_ITEMS = [
  {
    question: 'What is the difference between net, VAT, and gross?',
    answer:
      'Net is the price before tax, VAT is the tax amount, and gross is the final price the customer pays (net + VAT). Businesses usually price and report in net terms, while consumers see gross prices.',
  },
  {
    question: 'Which VAT rate should I use?',
    answer:
      'Use the standard rate for the country where the sale is taxed under EU VAT rules — this is usually the seller\'s country for B2C, or handled via reverse charge for many B2B cross-border sales. Many goods and services qualify for reduced or zero rates not covered by this calculator.',
  },
  {
    question: 'Can I use a rate that is not in the list?',
    answer:
      'Yes — choose "Custom rate…" from the dropdown and enter any percentage, useful for reduced rates or non-EU VAT/GST rates.',
  },
]

export default function VatCalculatorPage() {
  const [amount, setAmount] = useState(1000)
  const [rateOption, setRateOption] = useState('NL')
  const [customRate, setCustomRate] = useState(21)
  const [direction, setDirection] = useState<VatDirection>('net-to-gross')

  const ratePercent =
    rateOption === CUSTOM_RATE_VALUE
      ? customRate
      : EU_VAT_RATES.find((c) => c.code === rateOption)?.rate ?? 0

  const result = useMemo(
    () => calculateVat(amount, ratePercent, direction),
    [amount, ratePercent, direction],
  )

  return (
    <>
      <SEO
        title="EU VAT & Invoicing Calculator"
        description="Calculate net, VAT, and gross amounts instantly using preset EU country VAT rates (NL 21%, DE 19%, FR 20%, and more) or a custom rate."
        path="/vat-calculator"
      />

      <CalculatorLayout>
        <CalculatorCard
          title="VAT / Invoicing Calculator"
          description="Convert between net and gross amounts using standard EU VAT rates."
        >
          <div className="space-y-4">
            <div>
              <span className="block text-sm font-medium text-slate-700">I'm entering the</span>
              <div className="mt-1.5 flex w-full max-w-xs rounded-lg border border-slate-300 bg-slate-50 p-1">
                <button
                  type="button"
                  onClick={() => setDirection('net-to-gross')}
                  className={`flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                    direction === 'net-to-gross' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500'
                  }`}
                >
                  Net amount
                </button>
                <button
                  type="button"
                  onClick={() => setDirection('gross-to-net')}
                  className={`flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                    direction === 'gross-to-net' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500'
                  }`}
                >
                  Gross amount
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <InputField
                id="vat-amount"
                label={direction === 'net-to-gross' ? 'Net amount' : 'Gross amount'}
                value={amount}
                onChange={setAmount}
                prefix="€"
                step={10}
              />
              <SelectField
                id="vat-rate"
                label="VAT rate"
                value={rateOption}
                onChange={setRateOption}
                options={RATE_OPTIONS}
              />
            </div>

            {rateOption === CUSTOM_RATE_VALUE && (
              <InputField
                id="custom-rate"
                label="Custom VAT rate"
                value={customRate}
                onChange={setCustomRate}
                suffix="%"
                step={0.5}
              />
            )}
          </div>
        </CalculatorCard>

        <div className="space-y-6">
          <ResultCard
            highlightLabel="Gross amount"
            highlightValue={formatCurrency(result.gross, 2)}
            lines={[
              { label: 'Net amount', value: formatCurrency(result.net, 2) },
              { label: `VAT (${result.ratePercent}%)`, value: formatCurrency(result.vat, 2) },
              { label: 'Gross amount', value: formatCurrency(result.gross, 2), emphasis: true },
            ]}
          />

          <AdContainer variant="banner" />
        </div>

        <Disclaimer>
          Standard VAT rates only — reduced, zero, and exempt rates for specific goods/services are not
          modeled, and cross-border reverse-charge rules are not applied.
        </Disclaimer>

        <InfoSection title="How this calculation works">
          <p>
            Net → Gross: <span className="font-mono">gross = net × (1 + rate)</span>. Gross → Net:{' '}
            <span className="font-mono">net = gross ÷ (1 + rate)</span>. The VAT amount is always the
            difference between the gross and net figures.
          </p>
        </InfoSection>

        <FAQSection items={FAQ_ITEMS} />
      </CalculatorLayout>
    </>
  )
}
