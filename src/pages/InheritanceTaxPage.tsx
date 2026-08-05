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
import { calculateInheritanceTax } from '../lib/calculations/inheritanceTaxCalculator'
import { formatCurrency } from '../lib/format'
import type { InheritanceRelationship, InheritanceTaxInputs } from '../lib/calculations/types'

const RELATIONSHIP_OPTIONS: { value: InheritanceRelationship; label: string }[] = [
  { value: 'partner', label: 'Partner' },
  { value: 'child', label: 'Child' },
  { value: 'grandchild', label: 'Grandchild' },
  { value: 'parent', label: 'Parent' },
  { value: 'other', label: 'Other (siblings, friends, etc.)' },
  { value: 'anbi', label: 'Recognized charity (ANBI)' },
]

const DEFAULT_INPUTS: InheritanceTaxInputs = {
  inheritanceAmount: 100000,
  relationship: 'child',
}

const FAQ_ITEMS = [
  {
    question: 'What is erfbelasting?',
    answer:
      'Erfbelasting is Dutch inheritance tax, paid by the recipient of an inheritance above a tax-free exemption. Both the exemption amount and the tax rate depend on your relationship to the person who died.',
  },
  {
    question: 'Why do parents pay a higher rate than the exemption suggests?',
    answer:
      "Parents get their own larger exemption (€62,110 in 2026), but for the tax rate itself they're grouped with \"other\" recipients (30%/40%) rather than with children (10%/20%) — the exemption amount and the rate tier are set by separate rules.",
  },
  {
    question: 'Why is a charity (ANBI) shown as fully exempt?',
    answer:
      'A recognized ANBI (Algemeen Nut Beogende Instelling) pays no inheritance tax at all, regardless of the amount, as long as the Belastingdienst has officially designated it as an ANBI.',
  },
  {
    question: "What isn't modeled here?",
    answer:
      'This is a simplified single-inheritance estimate. It excludes the higher disability exemption for children (€78,671), the business-succession exemption (bedrijfsopvolgingsregeling) for inherited company shares, and the extra conditions unmarried cohabiting partners must meet to qualify for the full partner exemption.',
  },
  {
    question: 'How much inheritance tax do grandchildren pay?',
    answer:
      'Grandchildren get the same €26,230 exemption as children, but a higher tax rate: 18% up to €158,669 and 36% above that, rather than the 10%/20% that applies to children and partners.',
  },
  {
    question: 'How much inheritance tax do siblings pay?',
    answer:
      'Siblings fall under the "other" category along with friends and unrelated heirs: a €2,769 exemption, then 30% tax up to €158,669 and 40% above that — the same rate tier as unrelated recipients, despite the family relationship.',
  },
]

export default function InheritanceTaxPage() {
  const [inputs, setInputs] = useState<InheritanceTaxInputs>(DEFAULT_INPUTS)

  const result = useMemo(() => calculateInheritanceTax(inputs), [inputs])

  function updateField<K extends keyof InheritanceTaxInputs>(field: K, value: InheritanceTaxInputs[K]) {
    setInputs((prev) => ({ ...prev, [field]: value }))
  }

  const isFullyExempt = !Number.isFinite(result.exemption)

  return (
    <>
      <SEO
        title="Dutch Inheritance Tax Calculator (Erfbelasting 2026)"
        description="Estimate Dutch erfbelasting (inheritance tax) owed on an inheritance, based on your relationship to the deceased and the 2026 exemptions and tax rates."
        path="/inheritance-tax-calculator"
      />

      <CalculatorLayout>
        <CalculatorCard
          title="Dutch Inheritance Tax Calculator"
          description="Estimate the erfbelasting owed on an inheritance received in the Netherlands."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <InputField
              id="inheritance-amount"
              label="Inheritance amount"
              value={inputs.inheritanceAmount}
              onChange={(v) => updateField('inheritanceAmount', v)}
              prefix="€"
              step={1000}
            />
            <SelectField
              id="relationship"
              label="Your relationship to the deceased"
              value={inputs.relationship}
              onChange={(v) => updateField('relationship', v as InheritanceRelationship)}
              options={RELATIONSHIP_OPTIONS}
            />
          </div>
        </CalculatorCard>

        <div className="space-y-6">
          <ResultCard
            highlightLabel="Estimated inheritance tax due"
            highlightValue={formatCurrency(result.taxDue, 0)}
            lines={[
              { label: 'Inheritance amount', value: formatCurrency(result.inheritanceAmount) },
              { label: 'Tax-free exemption', value: isFullyExempt ? 'Fully exempt' : formatCurrency(result.exemption) },
              { label: 'Taxable amount', value: formatCurrency(result.taxableAmount) },
              { label: 'Amount you keep', value: formatCurrency(result.netAmount), emphasis: true },
            ]}
          />

          <AdContainer variant="banner" />
        </div>

        <Disclaimer>
          Simplified estimate only, based on 2026 Belastingdienst exemptions and rates. Confirm your actual
          position with the Belastingdienst or a tax advisor.
        </Disclaimer>

        <InfoSection title="How this calculation works">
          <p>
            The tax-free exemption depends on your relationship to the deceased: partners get €828,035,
            children and grandchildren €26,230, parents €62,110, and everyone else €2,769 (ANBI charities are
            fully exempt). The remainder above that exemption is taxed at 10%/20% for partners and children,
            18%/36% for grandchildren, or 30%/40% for everyone else, split at €158,669.
          </p>
        </InfoSection>

        <FAQSection items={FAQ_ITEMS} />
      </CalculatorLayout>
    </>
  )
}
