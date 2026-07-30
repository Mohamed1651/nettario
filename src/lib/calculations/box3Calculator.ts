import { BOX3_DEEMED_RETURN_PARAMS } from '../constants/countries'
import type { Box3Inputs, Box3Result } from './types'

/**
 * Estimates Dutch Box 3 (savings & investments) tax under the 2026
 * deemed-return system: each asset category is taxed on a fixed notional
 * return set by law, regardless of what you actually earned, and the
 * tax-free wealth exemption is applied proportionally against that
 * notional return.
 *
 * Simplified: ignores the small debt threshold (schuldendrempel) below which
 * debts don't count, the leegwaarderatio valuation discount for rented
 * property, and the tegenbewijsregeling counter-evidence scheme.
 */
export function calculateBox3(inputs: Box3Inputs): Box3Result {
  const params = BOX3_DEEMED_RETURN_PARAMS
  const otherAssets = inputs.crypto + inputs.stocksBonds + inputs.preciousMetals + inputs.realEstateValue
  const totalAssets = inputs.bankBalance + otherAssets
  const wealthBase = totalAssets - inputs.debt
  const exemption = inputs.hasFiscalPartner ? params.exemptionPerPerson * 2 : params.exemptionPerPerson
  const taxableBase = Math.max(0, wealthBase - exemption)

  const grossReturn =
    inputs.bankBalance * params.bankRate + otherAssets * params.otherAssetsRate - inputs.debt * params.debtRate

  const taxableProportion = wealthBase > 0 ? taxableBase / wealthBase : 0
  const taxableReturn = Math.max(0, grossReturn) * taxableProportion
  const taxDue = taxableReturn * params.taxRate

  return {
    totalAssets,
    otherAssets,
    totalDebt: inputs.debt,
    wealthBase,
    exemption,
    grossReturn,
    taxableReturn,
    taxDue,
    effectiveRate: wealthBase > 0 ? taxDue / wealthBase : 0,
  }
}
