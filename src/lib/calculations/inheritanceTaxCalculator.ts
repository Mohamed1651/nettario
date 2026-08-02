import { INHERITANCE_TAX_TIERS } from '../constants/countries'
import { calculateProgressiveTax } from './salaryCalculator'
import type { InheritanceTaxInputs, InheritanceTaxResult } from './types'

/**
 * Estimates Dutch erfbelasting (inheritance tax) owed by the recipient of an
 * inheritance. The exemption depends on the recipient's relationship to the
 * deceased (partners and children get much larger exemptions than distant
 * relatives, and recognized charities are fully exempt), and the taxable
 * remainder is run through the matching progressive rate tier.
 */
export function calculateInheritanceTax(inputs: InheritanceTaxInputs): InheritanceTaxResult {
  const tier = INHERITANCE_TAX_TIERS[inputs.relationship]
  const inheritanceAmount = Math.max(0, inputs.inheritanceAmount)
  const taxableAmount = Math.max(0, inheritanceAmount - tier.exemption)
  const taxDue = calculateProgressiveTax(taxableAmount, tier.brackets)
  const netAmount = inheritanceAmount - taxDue

  return {
    inheritanceAmount,
    exemption: tier.exemption,
    taxableAmount,
    taxDue,
    netAmount,
    effectiveRate: inheritanceAmount > 0 ? taxDue / inheritanceAmount : 0,
  }
}
