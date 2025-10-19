"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.amortizeLifePayments = void 0;
const mortgageProgramConfig_1 = require("../config/mortgageProgramConfig");
const amortizePeriodicPayments_1 = require("./amortizePeriodicPayments");
const cache_1 = require("../../core/cache");
// --- Caching -----------------------------------------------------------------
// Keyed by loanAmount|interestRate|program; adjustable programs also bounded by caps.
const amortizationCache = new cache_1.SimpleCache();
const cacheKey = (m) => `${m.loanAmount}|${m.interestRate}|${m.mortgageProgram}`;
// --- Public API --------------------------------------------------------------
const amortizeLifePayments = (mortgageInput) => {
    const key = cacheKey(mortgageInput);
    return amortizationCache.memo(key, () => buildLifeSchedule(mortgageInput));
};
exports.amortizeLifePayments = amortizeLifePayments;
// --- Decomposed Orchestration (previously monolithic) ------------------------
function buildLifeSchedule(mortgageInput) {
    const { loanAmount, interestRate, mortgageProgram } = mortgageInput;
    const program = mortgageProgramConfig_1.mortgageProgramConfig[mortgageProgram];
    const { loanLifeInMonths, adjustFreq, paymentFreqPerYear, capStructure, initialRateMonths, interestOnly, } = program;
    // Fixed program path (no initialRateMonths => no adjustments)
    if (!initialRateMonths) {
        const ctx = {
            periodBeginningBalance: loanAmount,
            interestRate,
            loanLifeInMonths,
            periodsCount: loanLifeInMonths,
            startingPeriod: 1,
            paymentFreqPerYear,
            interestOnly,
        };
        return (0, amortizePeriodicPayments_1.amortizePeriodicPayments)(ctx);
    }
    // Adjustable program path
    const rateVector = buildRateAdjustmentVector({
        interestRate,
        initialRateMonths,
        adjustFreq,
        loanLifeInMonths,
        capStructure,
    });
    return assembleLifeSchedule({
        loanAmount,
        paymentFreqPerYear,
        interestOnly,
        loanLifeInMonths,
        initialRateMonths,
        rateVector,
        baseInterestRate: interestRate, // Fix: pass base rate explicitly
    });
}
function buildRateAdjustmentVector(ctx) {
    const { initialRateMonths, adjustFreq, loanLifeInMonths, capStructure } = ctx;
    const initialCap = capStructure ? capStructure[0] / 100 : 0;
    const incrementalCap = capStructure ? capStructure[1] / 100 : 0;
    const lifetimeCap = capStructure ? capStructure[2] / 100 : 0;
    const vector = [
        { rateAdjustment: 0, periodsCount: initialRateMonths },
        {
            rateAdjustment: initialCap,
            periodsCount: initialCap === lifetimeCap
                ? loanLifeInMonths - initialRateMonths
                : adjustFreq,
        },
    ];
    while (Math.max(...vector.map(v => v.rateAdjustment)) < lifetimeCap) {
        const prevMax = Math.max(...vector.map(v => v.rateAdjustment));
        const newRate = Math.min(prevMax + incrementalCap, lifetimeCap);
        const monthsPast = vector.reduce((a, c) => a + c.periodsCount, 0);
        vector.push({
            rateAdjustment: newRate,
            periodsCount: newRate === lifetimeCap ? loanLifeInMonths - monthsPast : adjustFreq,
        });
    }
    return vector;
}
// --- Helper: Convert vector to absolute rate progression ---------------------
function computeRateProgression(baseRate, vector) {
    return vector.map(adj => ({
        rate: baseRate + adj.rateAdjustment,
        periodsCount: adj.periodsCount,
    }));
}
// --- Helper: Assemble full life schedule by chaining segment amortizations ---
function assembleLifeSchedule(params) {
    const { loanAmount, paymentFreqPerYear, interestOnly, initialRateMonths, rateVector, baseInterestRate } = params;
    // Convert adjustment vector to absolute rate progression
    const absoluteProgression = computeRateProgression(baseInterestRate, rateVector);
    const lifeTable = [];
    let currentBalance = loanAmount;
    let periodCounter = 1;
    for (const adj of absoluteProgression) {
        const remainingLoanLife = Math.max(1, params.loanLifeInMonths - (periodCounter - 1));
        const ctx = {
            startingPeriod: periodCounter,
            interestRate: adj.rate,
            loanLifeInMonths: remainingLoanLife,
            periodsCount: Math.min(adj.periodsCount, remainingLoanLife),
            paymentFreqPerYear,
            periodBeginningBalance: currentBalance,
            interestOnly: (periodCounter - 1) < initialRateMonths ? interestOnly : false,
        };
        const segment = (0, amortizePeriodicPayments_1.amortizePeriodicPayments)(ctx);
        lifeTable.push(...segment);
        if (segment.length > 0) {
            currentBalance = segment[segment.length - 1].periodEndingBalance;
            periodCounter += segment.length;
        }
        // Stop if loan is paid off or we've reached the full term
        if (currentBalance <= 0.01 || periodCounter > params.loanLifeInMonths) {
            break;
        }
    }
    return lifeTable;
}
// --- DESIGN NOTES ------------------------------------------------------------
// Refactor Phase 1 (completed):
//  - Extracted: buildRateAdjustmentVector, computeRateProgression, assembleLifeSchedule.
//  - Added caching (SimpleCache) to avoid recomputation for identical inputs.
//  - Fixed base rate propagation issue with explicit parameter passing.
//  - Maintained external signature & return shape.
//
// Refactor Phase 2 (future):
//  - Introduce benchmark index projection resolver (for dynamic benchmarks).
//  - Parameterize cache invalidation strategy (e.g., TTL).
//  - Expose optional diagnostics (segment summaries) without expanding core return.
//  - Add floating point rounding normalization for long ARM sequences.
//# sourceMappingURL=amortizeLifePayments.js.map