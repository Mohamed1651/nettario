export type CountryCode = 'NL' | 'DE' | 'ES'

export interface TaxBracket {
  /** Upper bound of this bracket in EUR (exclusive). Use Infinity for the top bracket. */
  upTo: number
  /** Marginal rate as a decimal, e.g. 0.37 for 37%. */
  rate: number
}

export interface SocialSecurityConfig {
  /** Flat employee contribution rate as a decimal. */
  rate: number
  /** Annual earnings ceiling contributions are capped at, if any. */
  cap?: number
  label: string
}

export interface CountryTaxConfig {
  code: CountryCode
  name: string
  flag: string
  brackets: TaxBracket[]
  socialSecurity: SocialSecurityConfig
  /** Simplifications / exclusions to disclose to the user. */
  notes: string[]
}

export interface SalaryBreakdown {
  country: CountryCode
  grossAnnual: number
  grossMonthly: number
  incomeTax: number
  socialSecurity: number
  totalDeductions: number
  netAnnual: number
  netMonthly: number
  effectiveRate: number
  marginalRate: number
}

export interface VatCountryRate {
  code: string
  name: string
  rate: number
}

export type VatDirection = 'net-to-gross' | 'gross-to-net'

export interface VatResult {
  net: number
  vat: number
  gross: number
  ratePercent: number
}

export interface ExpatRulingResult {
  grossAnnual: number
  taxFreeAllowance: number
  taxableSalary: number
  withRuling: SalaryBreakdown
  withoutRuling: SalaryBreakdown
  annualTaxSaving: number
  monthlyTaxSaving: number
}

export interface BeckhamLawResult {
  grossAnnual: number
  withRegime: SalaryBreakdown
  withoutRegime: SalaryBreakdown
  annualTaxSaving: number
  monthlyTaxSaving: number
}
