import { calculateNetSalary } from './salaryCalculator'
import type { ExpatRulingResult } from './types'

/** Standard Dutch 30%-ruling tax-free allowance percentage. */
export const RULING_PERCENTAGE = 0.3

/**
 * Estimates the tax saving for a qualifying incoming employee under the Dutch
 * 30% ruling: 30% of gross salary is paid tax-free, the remaining 70% is taxed normally.
 *
 * Simplified model — the real regime also requires a minimum salary threshold and
 * steps the tax-free percentage down over a multi-year period, neither of which is modeled here.
 */
export function calculateExpatRuling(grossAnnual: number): ExpatRulingResult {
  const gross = Math.max(0, grossAnnual)
  const taxFreeAllowance = gross * RULING_PERCENTAGE
  const taxableSalary = gross - taxFreeAllowance

  const withoutRuling = calculateNetSalary(gross, 'NL')
  const taxedPortion = calculateNetSalary(taxableSalary, 'NL')

  const withRuling = {
    ...taxedPortion,
    grossAnnual: gross,
    grossMonthly: gross / 12,
    netAnnual: taxedPortion.netAnnual + taxFreeAllowance,
    netMonthly: (taxedPortion.netAnnual + taxFreeAllowance) / 12,
    effectiveRate: gross > 0 ? taxedPortion.totalDeductions / gross : 0,
  }

  const annualTaxSaving = withRuling.netAnnual - withoutRuling.netAnnual

  return {
    grossAnnual: gross,
    taxFreeAllowance,
    taxableSalary,
    withRuling,
    withoutRuling,
    annualTaxSaving,
    monthlyTaxSaving: annualTaxSaving / 12,
  }
}
