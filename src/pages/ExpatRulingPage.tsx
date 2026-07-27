import { useMemo, useState } from 'react'
import SEO from '../components/layout/SEO'
import AdContainer from '../components/layout/AdContainer'
import CalculatorLayout from '../components/layout/CalculatorLayout'
import CalculatorCard from '../components/ui/CalculatorCard'
import ResultCard from '../components/ui/ResultCard'
import InputField from '../components/ui/InputField'
import InfoSection from '../components/ui/InfoSection'
import FAQSection from '../components/ui/FAQSection'
import Disclaimer from '../components/ui/Disclaimer'
import { calculateExpatRuling, RULING_PERCENTAGE } from '../lib/calculations/expatRulingCalculator'
import { formatCurrency } from '../lib/format'

const FAQ_ITEMS = [
  {
    question: 'What is the 30% ruling?',
    answer:
      'The 30% ruling is a Dutch tax facility for eligible employees recruited from abroad, allowing an employer to pay up to 30% of gross salary as a tax-free allowance to cover extraterritorial costs of working in the Netherlands.',
  },
  {
    question: 'Who qualifies for the 30% ruling?',
    answer:
      'Broadly: employees recruited or transferred from outside the Netherlands who have specific expertise scarce in the Dutch labour market, meet a minimum taxable salary threshold, and lived far enough from the Dutch border before being hired. Eligibility rules and the exact salary threshold are set by the Belastingdienst and are not modeled in this simplified estimator.',
  },
  {
    question: 'Does the tax-free percentage stay at 30% the whole time?',
    answer:
      'No — since 2024 the ruling steps down over its maximum duration (30% for an initial period, then 20%, then 10%) and is also capped at the "Balkenende norm" salary ceiling. This calculator only models a flat 30% for simplicity; check current rules for your exact timeline.',
  },
]

export default function ExpatRulingPage() {
  const [grossAnnual, setGrossAnnual] = useState(70000)

  const result = useMemo(() => calculateExpatRuling(grossAnnual), [grossAnnual])

  return (
    <>
      <SEO
        title="Netherlands 30% Ruling Tax Saving Estimator"
        description="Estimate your tax saving under the Netherlands' 30% ruling for qualifying incoming employees, comparing net pay with and without the ruling."
        path="/30-percent-ruling"
      />

      <CalculatorLayout>
        <CalculatorCard
          title="Netherlands 30% Ruling Estimator"
          description="Estimate the tax saving from the Dutch 30% ruling for qualifying expat employees."
        >
          <InputField
            id="ruling-gross"
            label="Gross annual salary"
            value={grossAnnual}
            onChange={setGrossAnnual}
            prefix="€"
            step={1000}
            helperText="Netherlands only. Assumes you already qualify for the ruling."
          />
        </CalculatorCard>

        <div className="space-y-6">
          <ResultCard
            highlightLabel="Estimated extra net pay per month"
            highlightValue={formatCurrency(result.monthlyTaxSaving, 0)}
            lines={[
              { label: 'Gross annual salary', value: formatCurrency(result.grossAnnual) },
              {
                label: `Tax-free allowance (${RULING_PERCENTAGE * 100}%)`,
                value: formatCurrency(result.taxFreeAllowance),
              },
              { label: 'Taxable salary', value: formatCurrency(result.taxableSalary) },
              { label: 'Net monthly pay with ruling', value: formatCurrency(result.withRuling.netMonthly) },
              {
                label: 'Net monthly pay without ruling',
                value: formatCurrency(result.withoutRuling.netMonthly),
              },
              {
                label: 'Total annual tax saving',
                value: formatCurrency(result.annualTaxSaving),
                emphasis: true,
              },
            ]}
          />

          <AdContainer variant="banner" />
        </div>

        <Disclaimer>
          Simplified estimate only — assumes flat 30% eligibility with no salary-threshold check and no
          multi-year step-down. Confirm your actual entitlement and duration with the Belastingdienst or a
          tax advisor.
        </Disclaimer>

        <InfoSection title="How this calculation works">
          <p>
            {RULING_PERCENTAGE * 100}% of your gross salary is treated as a tax-free allowance. The
            remaining {100 - RULING_PERCENTAGE * 100}% is run through the Dutch gross-to-net salary
            brackets as normal taxable income. The tax saving shown is the difference between your net
            pay with this treatment and your net pay if the full salary were taxed normally.
          </p>
        </InfoSection>

        <FAQSection items={FAQ_ITEMS} />
      </CalculatorLayout>
    </>
  )
}
