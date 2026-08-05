import type { ZorgtoeslagInputs, ZorgtoeslagResult } from "./types";
import { ZORGTOESLAG_PARAMS, type ZorgtoeslagParams } from "../constants/countries";


export function calculateHealthcareAllowance(inputs: ZorgtoeslagInputs): ZorgtoeslagResult {
    const tier = inputs.hasPartner ? ZORGTOESLAG_PARAMS.partner : ZORGTOESLAG_PARAMS.single
    return calculateHealthcareAllowanceForTier(inputs, tier)
}

function calculateHealthcareAllowanceForTier(inputs: ZorgtoeslagInputs, tier: ZorgtoeslagParams): ZorgtoeslagResult {
    const income = Math.max(0, inputs.income)
    const assets = Math.max(0, inputs.assets)

    const isEligible = assets <= tier.assetCeiling && income <= tier.incomeCeiling;
    const annualAllowance = !isEligible ? 0 : Math.max(0, tier.maxAnnualAllowance - Math.max(0, income - tier.taperStartIncome) * tier.taperRate);

    const result : ZorgtoeslagResult = {
        isEligible: isEligible,
        annualAllowance: annualAllowance,
        monthlyAllowance: annualAllowance / 12
    }
    return result;
}