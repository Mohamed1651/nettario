import { SALARY_TAX_CONFIG } from '../constants/countries'
import type { CountryCode, SalaryBreakdown, TaxBracket } from './types'

/** Applies a progressive bracket schedule to an amount and returns the tax owed. */
export function calculateProgressiveTax(amount: number, brackets: TaxBracket[]): number {
  let tax = 0
  let lowerBound = 0

  for (const bracket of brackets) {
    if (amount <= lowerBound) break
    const taxableInBracket = Math.min(amount, bracket.upTo) - lowerBound
    tax += taxableInBracket * bracket.rate
    lowerBound = bracket.upTo
  }

  return tax
}

/** Returns the marginal (top-bracket) rate that applies at a given income level. */
export function getMarginalRate(amount: number, brackets: TaxBracket[]): number {
  for (const bracket of brackets) {
    if (amount <= bracket.upTo) return bracket.rate
  }
  return brackets[brackets.length - 1]?.rate ?? 0
}

export function calculateSocialSecurity(amount: number, rate: number, cap?: number): number {
  const base = cap ? Math.min(amount, cap) : amount
  return base * rate
}

/**
 * Estimates net take-home pay from a gross annual salary for a supported country.
 * Simplified single-filer estimate — see `SALARY_TAX_CONFIG[country].notes` for exclusions.
 */
export function calculateNetSalary(grossAnnual: number, country: CountryCode): SalaryBreakdown {
  const config = SALARY_TAX_CONFIG[country]
  const gross = Math.max(0, grossAnnual)

  const incomeTax = calculateProgressiveTax(gross, config.brackets)
  const socialSecurity = calculateSocialSecurity(gross, config.socialSecurity.rate, config.socialSecurity.cap)
  const totalDeductions = incomeTax + socialSecurity
  const netAnnual = gross - totalDeductions

  return {
    country,
    grossAnnual: gross,
    grossMonthly: gross / 12,
    incomeTax,
    socialSecurity,
    totalDeductions,
    netAnnual,
    netMonthly: netAnnual / 12,
    effectiveRate: gross > 0 ? totalDeductions / gross : 0,
    marginalRate: getMarginalRate(gross, config.brackets),
  }
}
