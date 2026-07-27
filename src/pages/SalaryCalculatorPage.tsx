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
import { calculateNetSalary } from '../lib/calculations/salaryCalculator'
import { SALARY_TAX_CONFIG } from '../lib/constants/countries'
import { formatCurrency, formatPercent } from '../lib/format'
import type { CountryCode } from '../lib/calculations/types'

const COUNTRY_OPTIONS = (Object.keys(SALARY_TAX_CONFIG) as CountryCode[]).map((code) => ({
  value: code,
  label: `${SALARY_TAX_CONFIG[code].flag} ${SALARY_TAX_CONFIG[code].name}`,
}))

const FAQ_ITEMS = [
  {
    question: 'Is this an exact replacement for a payslip?',
    answer:
      'No. This tool applies simplified national income-tax brackets and a flat social-security estimate to your gross salary. Real payslips also account for tax credits, allowances, benefits-in-kind, and personal circumstances that can shift your actual net pay.',
  },
  {
    question: 'Why does the same gross salary give a different net amount in each country?',
    answer:
      'Each country has its own tax brackets, social security rates, and rules for what counts as taxable income. The Netherlands, for example, folds national insurance into its income tax rate, while Germany and Spain list it separately.',
  },
  {
    question: 'Does this include the 30% ruling for expats in the Netherlands?',
    answer:
      'Not on this page — use the dedicated Netherlands 30% Ruling Estimator to see how that tax-free allowance changes your Dutch take-home pay.',
  },
]

export default function SalaryCalculatorPage() {
  const [grossAnnual, setGrossAnnual] = useState(50000)
  const [country, setCountry] = useState<CountryCode>('NL')

  const result = useMemo(() => calculateNetSalary(grossAnnual, country), [grossAnnual, country])
  const config = SALARY_TAX_CONFIG[country]

  return (
    <>
      <SEO
        title="EU Gross-to-Net Salary Calculator (NL, DE, ES)"
        description="Convert your gross annual salary into estimated monthly take-home pay for the Netherlands, Germany, or Spain, with a full income tax and social security breakdown."
        path="/salary-calculator"
      />

      <CalculatorLayout>
        <CalculatorCard
          title="Gross-to-Net Salary Calculator"
          description="Estimate your monthly take-home pay from a gross annual salary."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <InputField
              id="gross-annual"
              label="Gross annual salary"
              value={grossAnnual}
              onChange={setGrossAnnual}
              prefix="€"
              step={1000}
              helperText="Before tax and social security deductions."
            />
            <SelectField
              id="country"
              label="Country"
              value={country}
              onChange={(value) => setCountry(value as CountryCode)}
              options={COUNTRY_OPTIONS}
            />
          </div>
        </CalculatorCard>

        <div className="space-y-6">
          <ResultCard
            highlightLabel="Estimated net monthly pay"
            highlightValue={formatCurrency(result.netMonthly, 0)}
            lines={[
              { label: 'Gross annual salary', value: formatCurrency(result.grossAnnual) },
              { label: 'Gross monthly salary', value: formatCurrency(result.grossMonthly) },
              { label: 'Income tax', value: `− ${formatCurrency(result.incomeTax)}` },
              {
                label: config.socialSecurity.label,
                value: `− ${formatCurrency(result.socialSecurity)}`,
              },
              { label: 'Net annual salary', value: formatCurrency(result.netAnnual), emphasis: true },
              { label: 'Effective tax rate', value: formatPercent(result.effectiveRate) },
              { label: 'Marginal tax rate', value: formatPercent(result.marginalRate) },
            ]}
          />

          <AdContainer variant="banner" />
        </div>

        <Disclaimer>
          Estimate only — assumes a single filer with no dependents, credits, or regional variation.{' '}
          {config.notes.join(' ')}
        </Disclaimer>

        <InfoSection title="How this calculation works">
          <p>
            We apply {config.name}'s progressive income-tax brackets to your gross annual salary, then
            subtract an estimated employee social-security contribution to arrive at your net annual and
            monthly pay.
          </p>
          <ul className="list-disc space-y-1 pl-5">
            {config.brackets.map((bracket, index) => {
              const lower = index === 0 ? 0 : config.brackets[index - 1].upTo
              const upper = bracket.upTo === Infinity ? 'and above' : `– ${formatCurrency(bracket.upTo)}`
              return (
                <li key={bracket.upTo}>
                  {formatCurrency(lower)} {upper}: {formatPercent(bracket.rate, 2)} marginal rate
                </li>
              )
            })}
          </ul>
        </InfoSection>

        <FAQSection items={FAQ_ITEMS} />
      </CalculatorLayout>
    </>
  )
}
