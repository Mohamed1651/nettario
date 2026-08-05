import { HUURTOESLAG_PARAMS } from '../constants/countries'
import type { HuurtoeslagInputs, HuurtoeslagResult } from './types'

/**
 * Estimates Dutch huurtoeslag (rent allowance) under the 2026 formula: a
 * three-tier subsidy on rent (100% up to the kwaliteitskortingsgrens, 65% up
 * to the aftoppingsgrens, 40% up to the rent cap), reduced by a linear
 * income-dependent taper above a minimum income. Exceeding the asset
 * ceiling disqualifies you entirely, regardless of rent or income.
 */
export function calculateHuurtoeslag(inputs: HuurtoeslagInputs): HuurtoeslagResult {
  const tier = inputs.hasPartner ? HUURTOESLAG_PARAMS.partner : HUURTOESLAG_PARAMS.single
  const rent = Math.max(0, inputs.rent)
  const income = Math.max(0, inputs.income)
  const assets = Math.max(0, inputs.assets)

  const isEligible = assets <= tier.assetCeiling

  if (!isEligible) {
    return { isEligible: false, annualAllowance: 0, monthlyAllowance: 0 }
  }

  const rekenhuur = Math.min(rent, tier.maxRent)

  const tier1 = Math.max(0, Math.min(rekenhuur, tier.kwaliteitskortingsgrens) - tier.basishuur) * 1.0
  const tier2 = Math.max(0, Math.min(rekenhuur, tier.aftoppingsgrens) - tier.kwaliteitskortingsgrens) * 0.65
  const tier3 = Math.max(0, rekenhuur - tier.aftoppingsgrens) * 0.4

  const baseAnnualSubsidy = (tier1 + tier2 + tier3) * 12
  const annualReduction = Math.max(0, income - tier.minimumIncome) * tier.taperRate
  const annualAllowance = Math.max(0, baseAnnualSubsidy - annualReduction)

  return {
    isEligible: true,
    annualAllowance,
    monthlyAllowance: annualAllowance / 12,
  }
}
