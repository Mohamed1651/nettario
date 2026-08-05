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

export interface Box3Inputs {
  bankBalance: number
  crypto: number
  stocksBonds: number
  preciousMetals: number
  realEstateValue: number
  debt: number
  hasFiscalPartner: boolean
}

export interface Box3Result {
  totalAssets: number
  otherAssets: number
  totalDebt: number
  wealthBase: number
  exemption: number
  /** Total notional return before the exemption is applied. */
  grossReturn: number
  /** Portion of the return that is actually taxed, after the exemption. */
  taxableReturn: number
  taxDue: number
  effectiveRate: number
}

export type GiftRelationship = 'child' | 'partner' | 'grandchild' | 'other'

export interface GiftTaxInputs {
  giftAmount: number
  relationship: GiftRelationship
  /** Only meaningful when relationship is 'child' — swaps the annual exemption for the one-time enhanced amount. */
  useOneTimeExemption: boolean
}

export interface GiftTaxResult {
  giftAmount: number
  exemption: number
  taxableAmount: number
  taxDue: number
  netAmount: number
  effectiveRate: number
}

export type InheritanceRelationship = 'partner' | 'child' | 'grandchild' | 'parent' | 'other' | 'anbi'

export interface InheritanceTaxInputs {
  inheritanceAmount: number
  relationship: InheritanceRelationship
}

export interface InheritanceTaxResult {
  inheritanceAmount: number
  exemption: number
  taxableAmount: number
  taxDue: number
  netAmount: number
  effectiveRate: number
}

export interface ZorgtoeslagInputs {
  income: number
  hasPartner: boolean
  assets: number
}

export interface ZorgtoeslagResult {
  isEligible: boolean
  annualAllowance: number;
  monthlyAllowance: number;
}

export interface HuurtoeslagInputs {
  rent: number
  income: number
  assets: number
  hasPartner: boolean
}

export interface HuurtoeslagResult {
  isEligible: boolean
  annualAllowance: number
  monthlyAllowance: number
}