import type {
  CountryTaxConfig,
  GiftRelationship,
  InheritanceRelationship,
  TaxBracket,
  VatCountryRate,
} from '../calculations/types'

/**
 * Simplified salary/income-tax configuration for the gross-to-net calculator.
 * Single filer, no children, no special credits/allowances or regional variation.
 * Figures reflect 2026 tax-year brackets and contribution ceilings — indicative
 * approximations only, not tax advice.
 */
export const SALARY_TAX_CONFIG: Record<'NL' | 'DE' | 'ES', CountryTaxConfig> = {
  NL: {
    code: 'NL',
    name: 'Netherlands',
    flag: '🇳🇱',
    brackets: [
      { upTo: 38883, rate: 0.3575 },
      { upTo: 78426, rate: 0.3756 },
      { upTo: Infinity, rate: 0.495 },
    ],
    socialSecurity: {
      rate: 0,
      label: 'National insurance (included in income tax rate)',
    },
    notes: [
      'Dutch "Box 1" wage tax already bundles national insurance premiums into the rate shown, so no separate social security line is deducted.',
      'Excludes general tax credit and labour tax credit (heffingskortingen), which typically raise real-world net pay above this estimate, especially for lower and middle incomes.',
      'Excludes the mandatory health-insurance premium paid directly to your insurer (not a payroll deduction).',
    ],
  },
  DE: {
    code: 'DE',
    name: 'Germany',
    flag: '🇩🇪',
    brackets: [
      { upTo: 12348, rate: 0 },
      { upTo: 17805, rate: 0.17 },
      { upTo: 69879, rate: 0.3 },
      { upTo: 277825, rate: 0.42 },
      { upTo: Infinity, rate: 0.45 },
    ],
    socialSecurity: {
      rate: 0.2115,
      cap: 101400,
      label: 'Social insurance (pension, unemployment, health, long-term care)',
    },
    notes: [
      'Germany applies a smooth progressive formula (Einkommensteuertarif); this uses simplified flat-rate bands to approximate it.',
      'Excludes church tax (8-9%, only if registered with a tax-collecting church) and the solidarity surcharge (now only applies to high incomes).',
      'Social insurance contributions are capped at an annual earnings ceiling and use average nationwide health-fund rates. Pension/unemployment insurance actually has a higher ceiling than health/long-term-care insurance; this model blends both under one ceiling for simplicity.',
    ],
  },
  ES: {
    code: 'ES',
    name: 'Spain',
    flag: '🇪🇸',
    brackets: [
      { upTo: 12450, rate: 0.19 },
      { upTo: 20200, rate: 0.24 },
      { upTo: 35200, rate: 0.3 },
      { upTo: 60000, rate: 0.37 },
      { upTo: 300000, rate: 0.45 },
      { upTo: Infinity, rate: 0.47 },
    ],
    socialSecurity: {
      rate: 0.065,
      cap: 61214,
      label: 'Social security (Seguridad Social employee contribution)',
    },
    notes: [
      'Spain\'s IRPF is split between national and regional scales that vary by autonomous community; this uses a representative blended national scale.',
      'Excludes personal/family minimum allowances, which reduce the effective taxable base below what is modeled here.',
      'Social security contributions are capped at an annual earnings ceiling. High earners above the ceiling also owe an additional solidarity contribution, not modeled here.',
    ],
  },
}

/**
 * Spain's "Beckham Law" special impatriate regime: a flat rate schedule (24%
 * up to €600,000, 47% above) applied in place of the normal progressive IRPF
 * scale for qualifying incoming employees. Spanish social security still
 * applies as normal — only the income tax treatment changes.
 */
export const BECKHAM_LAW_BRACKETS: TaxBracket[] = [
  { upTo: 600000, rate: 0.24 },
  { upTo: Infinity, rate: 0.47 },
]

export interface Box3YearParams {
  bankRate: number
  otherAssetsRate: number
  debtRate: number
  exemptionPerPerson: number
  taxRate: number
}

/**
 * Dutch Box 3 (savings & investments) deemed-return parameters for 2026,
 * confirmed by the Belastingdienst.
 */
export const BOX3_DEEMED_RETURN_PARAMS: Box3YearParams = {
  bankRate: 0.0128,
  otherAssetsRate: 0.06,
  debtRate: 0.027,
  exemptionPerPerson: 59357,
  taxRate: 0.36,
}

/**
 * Dutch schenk- and erfbelasting (gift and inheritance tax) share the same
 * rate table by law: three relationship tiers, all split at the same
 * €158,669 threshold for 2026.
 */
const SCHENK_ERF_RATE_TIER_I: TaxBracket[] = [
  { upTo: 158669, rate: 0.1 },
  { upTo: Infinity, rate: 0.2 },
]
const SCHENK_ERF_RATE_TIER_IA: TaxBracket[] = [
  { upTo: 158669, rate: 0.18 },
  { upTo: Infinity, rate: 0.36 },
]
const SCHENK_ERF_RATE_TIER_II: TaxBracket[] = [
  { upTo: 158669, rate: 0.3 },
  { upTo: Infinity, rate: 0.4 },
]

export interface GiftTaxTier {
  label: string
  annualExemption: number
  brackets: TaxBracket[]
}

/**
 * One-time enhanced exemption for a gift from parent to child aged 18-40
 * (2026 figure). Using it replaces that year's annual child exemption —
 * it can only be claimed once per child, ever.
 */
export const GIFT_TAX_ONE_TIME_CHILD_EXEMPTION = 33129

/**
 * Dutch schenkbelasting (gift tax) parameters for 2026. Only the annual
 * exemption and the tax rates differ by relationship.
 */
export const GIFT_TAX_TIERS: Record<GiftRelationship, GiftTaxTier> = {
  child: { label: 'Child', annualExemption: 6908, brackets: SCHENK_ERF_RATE_TIER_I },
  partner: { label: 'Partner', annualExemption: 2769, brackets: SCHENK_ERF_RATE_TIER_I },
  grandchild: { label: 'Grandchild', annualExemption: 2769, brackets: SCHENK_ERF_RATE_TIER_IA },
  other: { label: 'Other (siblings, friends, etc.)', annualExemption: 2769, brackets: SCHENK_ERF_RATE_TIER_II },
}

export interface InheritanceTaxTier {
  label: string
  exemption: number
  brackets: TaxBracket[]
}

/**
 * Dutch erfbelasting (inheritance tax) parameters for 2026. Exemptions are
 * relationship-specific (parents get their own higher exemption despite
 * being rate-grouped with "other"), while the rate tier follows the same
 * three groups as gift tax. ANBI (recognized charities) are fully exempt.
 */
export const INHERITANCE_TAX_TIERS: Record<InheritanceRelationship, InheritanceTaxTier> = {
  partner: { label: 'Partner', exemption: 828035, brackets: SCHENK_ERF_RATE_TIER_I },
  child: { label: 'Child', exemption: 26230, brackets: SCHENK_ERF_RATE_TIER_I },
  grandchild: { label: 'Grandchild', exemption: 26230, brackets: SCHENK_ERF_RATE_TIER_IA },
  parent: { label: 'Parent', exemption: 62110, brackets: SCHENK_ERF_RATE_TIER_II },
  other: { label: 'Other (siblings, friends, etc.)', exemption: 2769, brackets: SCHENK_ERF_RATE_TIER_II },
  anbi: { label: 'Recognized charity (ANBI)', exemption: Infinity, brackets: SCHENK_ERF_RATE_TIER_II },
}

/**
 * Standard EU VAT rates (%). Reduced/zero rates for specific goods & services
 * are not modeled — this calculator uses each country's standard rate.
 */
export const EU_VAT_RATES: VatCountryRate[] = [
  { code: 'AT', name: 'Austria', rate: 20 },
  { code: 'BE', name: 'Belgium', rate: 21 },
  { code: 'BG', name: 'Bulgaria', rate: 20 },
  { code: 'HR', name: 'Croatia', rate: 25 },
  { code: 'CY', name: 'Cyprus', rate: 19 },
  { code: 'CZ', name: 'Czech Republic', rate: 21 },
  { code: 'DK', name: 'Denmark', rate: 25 },
  { code: 'EE', name: 'Estonia', rate: 24 },
  { code: 'FI', name: 'Finland', rate: 25.5 },
  { code: 'FR', name: 'France', rate: 20 },
  { code: 'DE', name: 'Germany', rate: 19 },
  { code: 'GR', name: 'Greece', rate: 24 },
  { code: 'HU', name: 'Hungary', rate: 27 },
  { code: 'IE', name: 'Ireland', rate: 23 },
  { code: 'IT', name: 'Italy', rate: 22 },
  { code: 'LV', name: 'Latvia', rate: 21 },
  { code: 'LT', name: 'Lithuania', rate: 21 },
  { code: 'LU', name: 'Luxembourg', rate: 17 },
  { code: 'MT', name: 'Malta', rate: 18 },
  { code: 'NL', name: 'Netherlands', rate: 21 },
  { code: 'PL', name: 'Poland', rate: 23 },
  { code: 'PT', name: 'Portugal', rate: 23 },
  { code: 'RO', name: 'Romania', rate: 21 },
  { code: 'SK', name: 'Slovakia', rate: 23 },
  { code: 'SI', name: 'Slovenia', rate: 22 },
  { code: 'ES', name: 'Spain', rate: 21 },
  { code: 'SE', name: 'Sweden', rate: 25 },
]

export interface ZorgtoeslagParams {
  standardPremium: number
  incomeCeiling: number
  assetCeiling: number
  maxAnnualAllowance: number
  taperStartIncome: number
  taperRate: number
}

export const ZORGTOESLAG_PARAMS : Record<"single" | "partner", ZorgtoeslagParams> = {
  "single": {
    standardPremium: 1964,
    incomeCeiling: 40857,
    assetCeiling: 146011,
    maxAnnualAllowance: 1548,
    taperStartIncome: 29736,
    taperRate: 0.1373,
},
  "partner": {
    standardPremium: 1964,
    incomeCeiling: 51142,
    assetCeiling: 184633,
    maxAnnualAllowance: 2952,
    taperStartIncome: 29736,
    taperRate: 0.1373,
  }
}

export interface HuurtoeslagParams {
  /** Fixed monthly own-contribution baseline (2026 reform replaced the old a-/b-factor formula with this flat figure). */
  basishuur: number
  /** Rent up to this monthly amount is reimbursed at 100% (above basishuur). */
  kwaliteitskortingsgrens: number
  /** Rent between the kwaliteitskortingsgrens and this amount is reimbursed at 65%. */
  aftoppingsgrens: number
  /** Rent above the aftoppingsgrens, up to this cap, is reimbursed at 40%. Rent above this is simply capped here. */
  maxRent: number
  assetCeiling: number
  /** Income below this has no effect on the subsidy; the linear taper only applies above it. */
  minimumIncome: number
  /** Annual allowance reduction per euro of income above minimumIncome. */
  taperRate: number
}

/**
 * Dutch huurtoeslag (rent allowance) parameters for 2026. The pre-2026
 * a-/b-factor formula was replaced this year with a fixed basishuur plus a
 * linear income-dependent taper, applied on top of a three-tier rent-based
 * subsidy (100% / 65% / 40%). Household size beyond single/partner (e.g.
 * children raising the aftoppingsgrens to €764.14) is not modeled.
 */
export const HUURTOESLAG_PARAMS: Record<'single' | 'partner', HuurtoeslagParams> = {
  single: {
    basishuur: 202.52,
    kwaliteitskortingsgrens: 498.2,
    aftoppingsgrens: 713.02,
    maxRent: 932.93,
    assetCeiling: 38479,
    minimumIncome: 23425,
    taperRate: 0.27,
  },
  partner: {
    basishuur: 200.71,
    kwaliteitskortingsgrens: 498.2,
    aftoppingsgrens: 713.02,
    maxRent: 932.93,
    assetCeiling: 76958,
    minimumIncome: 31500,
    taperRate: 0.22,
  },
}
