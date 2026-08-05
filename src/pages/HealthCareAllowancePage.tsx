import React, { useState, useMemo } from "react";
import CalculatorLayout from "../components/layout/CalculatorLayout";
import SEO from "../components/layout/SEO";
import CalculatorCard from "../components/ui/CalculatorCard";
import type { ZorgtoeslagInputs } from "../lib/calculations/types";
import { calculateHealthcareAllowance } from "../lib/calculations/healthcareAllowanceCalculator";
import InputField from "../components/ui/InputField";
import ResultCard from "../components/ui/ResultCard";
import AdContainer from "../components/layout/AdContainer";
import Disclaimer from "../components/ui/Disclaimer";
import InfoSection from "../components/ui/InfoSection";
import FAQSection from "../components/ui/FAQSection";
import { formatCurrency } from "../lib/format";

const DEFAULT_INPUTS ={
    income: 25000,
    assets: 10000,
    hasPartner: false
}
const FAQ_ITEMS = [
    {
        question: "What is zorgtoeslag?",
        answer:
        "Zorgtoeslag is a Dutch government contribution toward the cost of mandatory health insurance, means-tested against your income and assets.",
    },
    {
        question: "What counts as assets for the vermogenstoets?",
        answer:
        "Savings, investments, and other capital count toward the asset ceiling. If your assets exceed the limit, you lose eligibility entirely regardless of income.",
    }
];

export default function HealthCareAllowancePage() {
    const [inputs, setInputs] = useState<ZorgtoeslagInputs>(DEFAULT_INPUTS);
    const result = useMemo(() => calculateHealthcareAllowance(inputs), [inputs]);

    function updateField<K extends keyof ZorgtoeslagInputs>(field: K, value: ZorgtoeslagInputs[K]) {
        setInputs((prev) => ({...prev, [field]: value}));
    }

    return (
        <>
            <SEO
                title="Dutch Healthcare Allowance Calculator (Zorgtoeslag 2026)"
                description="Estimate your Dutch zorgtoeslag (healthcare allowance) for 2026 based on your income, assets, and whether you have a toeslagpartner."
                path="/healthcare-allowance-calculator"
            />

            <CalculatorLayout>
                <CalculatorCard title="Dutch Healthcare Allowance Calculator" description="Estimate your 2026 zorgtoeslag based on your income and assets.">
                    <div className="space-y-4">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <InputField
                                id="income"
                                label="Annual income (toetsingsinkomen)"
                                value={inputs.income}
                                onChange={(v) => updateField("income", v)}
                                prefix="€"
                                step={500}
                            />
                            <InputField
                                id="assets"
                                label="Assets (savings, investments)"
                                value={inputs.assets}
                                onChange={(v) => updateField("assets", v)}
                                prefix="€"
                                step={1000}
                            />
                        </div>

                        <div>
                            <span className="block text-sm font-medium text-slate-700">Do you have a toeslagpartner?</span>
                            <div className="mt-1.5 flex w-full max-w-xs rounded-lg border border-slate-300 bg-slate-50 p-1">
                                <button
                                    type="button"
                                    onClick={() => updateField("hasPartner", false)}
                                    className={`flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                                        !inputs.hasPartner ? "bg-white text-blue-700 shadow-sm" : "text-slate-500"
                                    }`}
                                    >
                                    No
                                </button>
                                <button
                                    type="button"
                                    onClick={() => updateField("hasPartner", true)}
                                    className={`flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                                        inputs.hasPartner ? "bg-white text-blue-700 shadow-sm" : "text-slate-500"
                                    }`}
                                    >
                                    Yes
                                </button>
                            </div>
                        </div>
                    </div>
                </CalculatorCard>

                <div className="space-y-6">
                    <ResultCard highlightLabel={result.isEligible ? "Estimated monthly zorgtoeslag" : "Not eligible for zorgtoeslag"} highlightValue={result.isEligible ? formatCurrency(result.monthlyAllowance, 0) : "Not eligible"} lines ={[
                        { label: "Annual allowance", value: formatCurrency(result.annualAllowance, 0) },
                        { label: "Monthly allowance", value: formatCurrency(result.monthlyAllowance, 0), emphasis: true },
                        { label: "Eligibility", value: result.isEligible ? "Eligible" : "Not eligible" }
                    ]} />

                    <AdContainer variant="banner" />
                </div>

                <Disclaimer>
                    Simplified estimate only, based on 2026 published thresholds. Confirm your actual entitlement
                    with Dienst Toeslagen.
                </Disclaimer>

                <InfoSection title="How this calculation works">
                    <p>
                        Below the taper-start income, you receive the full maximum allowance. Above it, the
                        allowance decreases by a fixed rate per euro earned until it reaches €0 at the income
                        ceiling. Exceeding the asset ceiling disqualifies you entirely, regardless of income.
                    </p>
                </InfoSection>

                <FAQSection items={FAQ_ITEMS} />
            </CalculatorLayout>
        </>
    )
}