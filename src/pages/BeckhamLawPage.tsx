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
import { calculateBeckhamLaw } from '../lib/calculations/beckhamLawCalculator'
import { formatCurrency, formatPercent } from '../lib/format'

const FAQ_ITEMS = [
  {
    question: 'What is the Beckham Law?',
    answer:
      'The Beckham Law (Régimen especial para trabajadores desplazados) is a Spanish tax regime for qualifying incoming employees. Instead of Spain\'s normal progressive income tax scale, it applies a flat rate to employment income for up to six tax years.',
  },
  {
    question: 'Who qualifies for the Beckham Law?',
    answer:
      'Broadly: people who have not been Spanish tax residents in the previous 5 years and are moving to Spain for a qualifying work reason (an employment contract, a qualifying director role, or under the digital nomad visa). Exact conditions are set by the Agencia Tributaria and are not modeled in this simplified estimator.',
  },
  {
    question: 'How is this different from the Dutch 30% ruling?',
    answer:
      'The 30% ruling excludes a portion of salary from tax entirely and taxes the rest at normal Dutch rates. The Beckham Law instead taxes your full salary, but at a flat rate lower than Spain\'s normal progressive scale. It also switches you to being taxed only on Spanish-source income rather than worldwide income, which this calculator does not model.',
  },
]

export default function BeckhamLawPage() {
  const [grossAnnual, setGrossAnnual] = useState(70000)

  const result = useMemo(() => calculateBeckhamLaw(grossAnnual), [grossAnnual])

  return (
    <>
      <SEO
        title="Spain Beckham Law Tax Saving Estimator"
        description="Estimate your tax saving under Spain's Beckham Law special impatriate regime, comparing net pay under the flat rate with normal Spanish income tax."
        path="/beckham-law-spain"
      />

      <CalculatorLayout>
        <CalculatorCard
          title="Spain Beckham Law Estimator"
          description="Estimate the tax saving from Spain's Beckham Law flat-rate regime for qualifying incoming employees."
        >
          <InputField
            id="beckham-gross"
            label="Gross annual salary"
            value={grossAnnual}
            onChange={setGrossAnnual}
            prefix="€"
            step={1000}
            helperText="Spain only. Assumes you already qualify for the regime."
          />
        </CalculatorCard>

        <div className="space-y-6">
          <ResultCard
            highlightLabel="Estimated extra net pay per month"
            highlightValue={formatCurrency(result.monthlyTaxSaving, 0)}
            lines={[
              { label: 'Gross annual salary', value: formatCurrency(result.grossAnnual) },
              { label: 'Flat rate applied', value: formatPercent(result.withRegime.marginalRate, 0) },
              { label: 'Net monthly pay with Beckham Law', value: formatCurrency(result.withRegime.netMonthly) },
              {
                label: 'Net monthly pay without regime',
                value: formatCurrency(result.withoutRegime.netMonthly),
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
          Simplified estimate only — assumes flat eligibility with no residency-history or
          qualifying-work-reason check. Confirm your actual entitlement with the Agencia Tributaria or a
          tax advisor.
        </Disclaimer>

        <InfoSection title="How this calculation works">
          <p>
            Your full gross salary is taxed at a flat 24% up to €600,000 (47% above that), instead of
            Spain's normal progressive brackets. Spanish social security contributions still apply as
            normal. The tax saving shown is the difference between your net pay under this flat rate and
            your net pay if taxed under Spain's regular income tax scale.
          </p>
        </InfoSection>

        <FAQSection items={FAQ_ITEMS} />
      </CalculatorLayout>
    </>
  )
}
