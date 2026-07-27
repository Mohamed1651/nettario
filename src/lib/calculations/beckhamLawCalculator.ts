import { BECKHAM_LAW_BRACKETS, SALARY_TAX_CONFIG } from '../constants/countries'
import { calculateNetSalary, calculateProgressiveTax, calculateSocialSecurity, getMarginalRate } from './salaryCalculator'
import type { BeckhamLawResult, SalaryBreakdown } from './types'

/**
 * Estimates the tax saving for a qualifying incoming employee under Spain's
 * Beckham Law: instead of Spain's normal progressive IRPF scale, income tax
 * is charged at a flat rate (see `BECKHAM_LAW_BRACKETS`). Unlike the Dutch
 * 30% ruling, no portion of salary is excluded — the whole salary is taxed,
 * just under a flatter rate schedule. Social security is unaffected.
 *
 * Simplified model — does not check the 5-year non-residency eligibility
 * requirement or the qualifying-work-reason conditions.
 */
export function calculateBeckhamLaw(grossAnnual: number): BeckhamLawResult {
  const gross = Math.max(0, grossAnnual)
  const { rate: ssRate, cap: ssCap } = SALARY_TAX_CONFIG.ES.socialSecurity

  const incomeTax = calculateProgressiveTax(gross, BECKHAM_LAW_BRACKETS)
  const socialSecurity = calculateSocialSecurity(gross, ssRate, ssCap)
  const totalDeductions = incomeTax + socialSecurity
  const netAnnual = gross - totalDeductions

  const withRegime: SalaryBreakdown = {
    country: 'ES',
    grossAnnual: gross,
    grossMonthly: gross / 12,
    incomeTax,
    socialSecurity,
    totalDeductions,
    netAnnual,
    netMonthly: netAnnual / 12,
    effectiveRate: gross > 0 ? totalDeductions / gross : 0,
    marginalRate: getMarginalRate(gross, BECKHAM_LAW_BRACKETS),
  }

  const withoutRegime = calculateNetSalary(gross, 'ES')
  const annualTaxSaving = withRegime.netAnnual - withoutRegime.netAnnual

  return {
    grossAnnual: gross,
    withRegime,
    withoutRegime,
    annualTaxSaving,
    monthlyTaxSaving: annualTaxSaving / 12,
  }
}
