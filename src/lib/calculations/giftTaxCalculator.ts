import { GIFT_TAX_ONE_TIME_CHILD_EXEMPTION, GIFT_TAX_TIERS } from '../constants/countries'
import { calculateProgressiveTax } from './salaryCalculator'
import type { GiftTaxInputs, GiftTaxResult } from './types'

/**
 * Estimates Dutch schenkbelasting (gift tax) owed by the recipient of a gift.
 * The exemption and tax-rate tier both depend on the recipient's relationship
 * to the giver; the tax itself is a standard progressive bracket calculation
 * on the amount above the exemption.
 */
export function calculateGiftTax(inputs: GiftTaxInputs): GiftTaxResult {
  const tier = GIFT_TAX_TIERS[inputs.relationship]
  const exemption =
    inputs.relationship === 'child' && inputs.useOneTimeExemption
      ? GIFT_TAX_ONE_TIME_CHILD_EXEMPTION
      : tier.annualExemption

  const giftAmount = Math.max(0, inputs.giftAmount)
  const taxableAmount = Math.max(0, giftAmount - exemption)
  const taxDue = calculateProgressiveTax(taxableAmount, tier.brackets)
  const netAmount = giftAmount - taxDue

  return {
    giftAmount,
    exemption,
    taxableAmount,
    taxDue,
    netAmount,
    effectiveRate: giftAmount > 0 ? taxDue / giftAmount : 0,
  }
}
