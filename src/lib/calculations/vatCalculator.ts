import type { VatDirection, VatResult } from './types'

/**
 * Calculates net/VAT/gross for an amount given a VAT rate.
 * `direction` determines whether `amount` is interpreted as the net or gross figure.
 */
export function calculateVat(amount: number, ratePercent: number, direction: VatDirection): VatResult {
  const value = Math.max(0, amount)
  const rate = Math.max(0, ratePercent) / 100

  if (direction === 'net-to-gross') {
    const vat = value * rate
    return { net: value, vat, gross: value + vat, ratePercent }
  }

  const net = value / (1 + rate)
  const vat = value - net
  return { net, vat, gross: value, ratePercent }
}
