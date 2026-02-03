export interface InsuranceInput {
    propertyType: 'single' | 'smallMulti' | 'largeMulti';
    propertyValue: number;
    monthlyRent: number;
    location: 'low' | 'average' | 'high';
    liability: boolean;
    lossOfRent: boolean;
    vandalism: boolean;
    deductible: 'low' | 'medium' | 'high';
}

export interface InsuranceResult {
    dwellingLow: number;
    dwellingHigh: number;
    liabilityLow: number;
    liabilityHigh: number;
    ridersLow: number;
    ridersHigh: number;
    deductibleAdjustment: number;
    annualLow: number;
    annualHigh: number;
    monthlyLow: number;
    monthlyHigh: number;
}

export const defaultValues: InsuranceInput = {
    propertyType: 'single',
    propertyValue: 300000,
    monthlyRent: 1500,
    location: 'average',
    liability: true,
    lossOfRent: true,
    vandalism: false,
    deductible: 'medium'
};

export function calculateInsuranceCost(input: InsuranceInput): InsuranceResult {
    // Base annual premium by property type (dwelling coverage)
    const basePremiums: Record<string, { low: number; high: number }> = {
        single: { low: 800, high: 1600 },
        smallMulti: { low: 1200, high: 2500 },
        largeMulti: { low: 2000, high: 4500 }
    };

    // Location multiplier
    const locationMultiplier: Record<string, number> = {
        low: 0.9,
        average: 1.0,
        high: 1.35
    };

    // Deductible adjustment (percentage)
    const deductibleAdjustment: Record<string, number> = {
        low: 0.15,    // +15%
        medium: 0,    // +0%
        high: -0.15   // -15%
    };

    // Coverage add-ons (annual)
    const coverageAddOns = {
        liability: { low: 150, high: 400 },
        lossOfRent: { low: 100, high: 300 },
        vandalism: { low: 75, high: 200 }
    };

    // Get base premium
    const base = basePremiums[input.propertyType];
    const locMult = locationMultiplier[input.location];
    const dedAdj = deductibleAdjustment[input.deductible];

    // Calculate dwelling coverage (base premium adjusted by property value ratio)
    // Assume base is for $250k property, scale accordingly
    const valueRatio = Math.max(0.5, Math.min(2.5, input.propertyValue / 250000));
    let dwellingLow = Math.round(base.low * valueRatio);
    let dwellingHigh = Math.round(base.high * valueRatio);

    // Calculate coverage add-ons
    let liabilityLow = 0;
    let liabilityHigh = 0;
    let ridersLow = 0;
    let ridersHigh = 0;

    if (input.liability) {
        liabilityLow = coverageAddOns.liability.low;
        liabilityHigh = coverageAddOns.liability.high;
    }

    if (input.lossOfRent) {
        ridersLow += coverageAddOns.lossOfRent.low;
        ridersHigh += coverageAddOns.lossOfRent.high;
    }

    if (input.vandalism) {
        ridersLow += coverageAddOns.vandalism.low;
        ridersHigh += coverageAddOns.vandalism.high;
    }

    // Calculate subtotal before adjustments
    let subtotalLow = dwellingLow + liabilityLow + ridersLow;
    let subtotalHigh = dwellingHigh + liabilityHigh + ridersHigh;

    // Apply deductible adjustment
    subtotalLow = Math.round(subtotalLow * (1 + dedAdj));
    subtotalHigh = Math.round(subtotalHigh * (1 + dedAdj));

    // Apply location multiplier
    const annualLow = Math.round(subtotalLow * locMult);
    const annualHigh = Math.round(subtotalHigh * locMult);

    // Calculate monthly
    const monthlyLow = Math.round(annualLow / 12);
    const monthlyHigh = Math.round(annualHigh / 12);

    // Adjust component costs for display (apply location multiplier)
    dwellingLow = Math.round(dwellingLow * locMult * (1 + dedAdj));
    dwellingHigh = Math.round(dwellingHigh * locMult * (1 + dedAdj));
    liabilityLow = Math.round(liabilityLow * locMult * (1 + dedAdj));
    liabilityHigh = Math.round(liabilityHigh * locMult * (1 + dedAdj));
    ridersLow = Math.round(ridersLow * locMult * (1 + dedAdj));
    ridersHigh = Math.round(ridersHigh * locMult * (1 + dedAdj));

    return {
        dwellingLow,
        dwellingHigh,
        liabilityLow,
        liabilityHigh,
        ridersLow,
        ridersHigh,
        deductibleAdjustment: dedAdj * 100,
        annualLow,
        annualHigh,
        monthlyLow,
        monthlyHigh
    };
}
