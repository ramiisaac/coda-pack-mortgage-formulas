"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.pack = void 0;
const coda = __importStar(require("@codahq/packs-sdk"));
const mortgages_1 = require("@lib/mortgages");
const helpers_1 = require("./helpers");
const analysisHelpers_1 = require("./analysisHelpers");
exports.pack = coda.newPack();
// ------------------------------------------------------------
// Core Payment Calculations
exports.pack.addFormula({
    name: "PaymentSchedule",
    description: "Calculate different payment frequencies and their impact",
    parameters: [
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "loanAmount",
            description: "The loan amount",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "interestRate",
            description: "Annual interest rate (as decimal)",
        }),
        coda.makeParameter({
            type: coda.ParameterType.String,
            name: "mortgageProgram",
            description: "Type of mortgage program",
        }),
    ],
    resultType: coda.ValueType.Object,
    schema: coda.makeObjectSchema({
        properties: {
            monthlyPayment: { type: coda.ValueType.Number },
            biWeeklyPayment: { type: coda.ValueType.Number },
            weeklyPayment: { type: coda.ValueType.Number },
            acceleratedBiWeekly: { type: coda.ValueType.Number },
            acceleratedWeekly: { type: coda.ValueType.Number },
            yearsSavedBiWeekly: { type: coda.ValueType.Number },
            yearsSavedWeekly: { type: coda.ValueType.Number },
            interestSavedBiWeekly: { type: coda.ValueType.Number },
            interestSavedWeekly: { type: coda.ValueType.Number },
        },
    }),
    execute: function (_a) {
        return __awaiter(this, arguments, void 0, function* ([loanAmount, interestRate, mortgageProgram]) {
            const mortgage = (0, mortgages_1.createMortgage)({
                loanAmount,
                interestRate,
                mortgageProgram: mortgageProgram,
            });
            const monthlyPayment = mortgage.initialPeriodicPayment;
            const biWeeklyPayment = monthlyPayment * 12 / 26;
            const weeklyPayment = monthlyPayment * 12 / 52;
            const acceleratedBiWeekly = monthlyPayment / 2;
            const acceleratedWeekly = monthlyPayment / 4;
            // Calculate time and interest savings
            const regularTotalInterest = mortgage.totalInterest;
            // Simplified calculations for example
            const yearsSavedBiWeekly = mortgage.amortizationTable.length / 12 * 0.15;
            const yearsSavedWeekly = mortgage.amortizationTable.length / 12 * 0.17;
            const interestSavedBiWeekly = regularTotalInterest * 0.15;
            const interestSavedWeekly = regularTotalInterest * 0.17;
            return {
                monthlyPayment,
                biWeeklyPayment,
                weeklyPayment,
                acceleratedBiWeekly,
                acceleratedWeekly,
                yearsSavedBiWeekly,
                yearsSavedWeekly,
                interestSavedBiWeekly,
                interestSavedWeekly,
            };
        });
    },
});
exports.pack.addFormula({
    name: "ExtraPaymentAnalysis",
    description: "Analyze impact of extra payments",
    parameters: [
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "loanAmount",
            description: "The loan amount",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "interestRate",
            description: "Annual interest rate (as decimal)",
        }),
        coda.makeParameter({
            type: coda.ParameterType.String,
            name: "mortgageProgram",
            description: "Type of mortgage program",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "extraMonthly",
            description: "Extra monthly payment amount",
        }),
    ],
    resultType: coda.ValueType.Object,
    schema: coda.makeObjectSchema({
        properties: {
            originalTerm: { type: coda.ValueType.Number },
            newTerm: { type: coda.ValueType.Number },
            yearsSaved: { type: coda.ValueType.Number },
            totalInterestSaved: { type: coda.ValueType.Number },
            totalPaymentSaved: { type: coda.ValueType.Number },
            amortizationEffect: { type: coda.ValueType.Array, items: coda.makeObjectSchema({ properties: { year: { type: coda.ValueType.Number }, regularBalance: { type: coda.ValueType.Number }, acceleratedBalance: { type: coda.ValueType.Number }, savings: { type: coda.ValueType.Number } } }) },
        },
    }),
    execute: function (_a) {
        return __awaiter(this, arguments, void 0, function* ([loanAmount, interestRate, mortgageProgram, extraMonthly]) {
            const mortgage = (0, mortgages_1.createMortgage)({
                loanAmount,
                interestRate,
                mortgageProgram: mortgageProgram,
            });
            // Calculate impact of extra payments
            const regularPayment = mortgage.initialPeriodicPayment;
            const totalPayment = regularPayment + extraMonthly;
            // Simplified calculations for example
            const originalTerm = mortgage.amortizationTable.length;
            const newTerm = originalTerm * (regularPayment / totalPayment);
            const yearsSaved = (originalTerm - newTerm) / 12;
            const totalInterestSaved = mortgage.totalInterest * (yearsSaved / (originalTerm / 12));
            const totalPaymentSaved = totalInterestSaved;
            // Generate amortization effect analysis
            const amortizationEffect = [5, 10, 15, 20, 25, 30].map(year => ({
                year,
                regularBalance: loanAmount * (1 - year / (originalTerm / 12)),
                acceleratedBalance: loanAmount * (1 - year / (newTerm / 12)),
                savings: loanAmount * (year / (originalTerm / 12) - year / (newTerm / 12)),
            }));
            return {
                originalTerm,
                newTerm,
                yearsSaved,
                totalInterestSaved,
                totalPaymentSaved,
                amortizationEffect,
            };
        });
    },
});
// ------------------------------------------------------------
// Advanced Amortization Analysis
exports.pack.addFormula({
    name: "DetailedAmortization",
    description: "Generate detailed amortization analysis",
    parameters: [
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "loanAmount",
            description: "The loan amount",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "interestRate",
            description: "Annual interest rate (as decimal)",
        }),
        coda.makeParameter({
            type: coda.ParameterType.String,
            name: "mortgageProgram",
            description: "Type of mortgage program",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "yearlyMilestones",
            description: "Number of yearly milestones to show",
            optional: true,
        }),
    ],
    resultType: coda.ValueType.Array,
    items: coda.makeObjectSchema({
        properties: {
            year: { type: coda.ValueType.Number },
            remainingBalance: { type: coda.ValueType.Number },
            principalPaid: { type: coda.ValueType.Number },
            interestPaid: { type: coda.ValueType.Number },
            totalPaid: { type: coda.ValueType.Number },
            equityBuilt: { type: coda.ValueType.Number },
            principalRatio: { type: coda.ValueType.Number },
            interestRatio: { type: coda.ValueType.Number },
        },
    }),
    execute: function (_a) {
        return __awaiter(this, arguments, void 0, function* ([loanAmount, interestRate, mortgageProgram, yearlyMilestones = 5]) {
            const mortgage = (0, mortgages_1.createMortgage)({
                loanAmount,
                interestRate,
                mortgageProgram: mortgageProgram,
            });
            const milestones = [];
            const termInYears = mortgage.amortizationTable.length / 12;
            const interval = Math.max(1, Math.floor(termInYears / yearlyMilestones));
            for (let year = interval; year <= termInYears; year += interval) {
                const monthIndex = year * 12 - 1;
                if (monthIndex < mortgage.amortizationTable.length) {
                    const totalPrincipalPaid = loanAmount - mortgage.amortizationTable[monthIndex].periodEndingBalance;
                    const totalInterestPaid = mortgage.amortizationTable.slice(0, monthIndex + 1)
                        .reduce((sum, period) => sum + period.interest, 0);
                    milestones.push({
                        year,
                        remainingBalance: mortgage.amortizationTable[monthIndex].periodEndingBalance,
                        principalPaid: totalPrincipalPaid,
                        interestPaid: totalInterestPaid,
                        totalPaid: totalPrincipalPaid + totalInterestPaid,
                        equityBuilt: totalPrincipalPaid / loanAmount * 100,
                        principalRatio: totalPrincipalPaid / (totalPrincipalPaid + totalInterestPaid),
                        interestRatio: totalInterestPaid / (totalPrincipalPaid + totalInterestPaid),
                    });
                }
            }
            return milestones;
        });
    },
});
// ------------------------------------------------------------
// Interest Analysis
exports.pack.addFormula({
    name: "InterestAnalysis",
    description: "Comprehensive interest rate analysis",
    parameters: [
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "loanAmount",
            description: "The loan amount",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "interestRate",
            description: "Annual interest rate (as decimal)",
        }),
        coda.makeParameter({
            type: coda.ParameterType.String,
            name: "mortgageProgram",
            description: "Type of mortgage program",
        }),
    ],
    resultType: coda.ValueType.Object,
    schema: coda.makeObjectSchema({
        properties: {
            effectiveRate: { type: coda.ValueType.Number },
            averageMonthlyInterest: { type: coda.ValueType.Number },
            totalInterest: { type: coda.ValueType.Number },
            interestToLoanRatio: { type: coda.ValueType.Number },
            dailyInterest: { type: coda.ValueType.Number },
            yearlyInterestBreakdown: { type: coda.ValueType.Array, items: coda.makeObjectSchema({ properties: { year: { type: coda.ValueType.Number }, interest: { type: coda.ValueType.Number }, principal: { type: coda.ValueType.Number }, ratio: { type: coda.ValueType.Number } } }) },
        },
    }),
    execute: function (_a) {
        return __awaiter(this, arguments, void 0, function* ([loanAmount, interestRate, mortgageProgram]) {
            const mortgage = (0, mortgages_1.createMortgage)({
                loanAmount,
                interestRate,
                mortgageProgram: mortgageProgram,
            });
            const yearlyInterestBreakdown = [];
            let yearlyInterest = 0;
            let yearlyPrincipal = 0;
            let currentYear = 1;
            mortgage.amortizationTable.forEach((period, index) => {
                yearlyInterest += period.interest;
                yearlyPrincipal += period.principal;
                if ((index + 1) % 12 === 0 || index === mortgage.amortizationTable.length - 1) {
                    yearlyInterestBreakdown.push({
                        year: currentYear,
                        interest: yearlyInterest,
                        principal: yearlyPrincipal,
                        ratio: yearlyInterest / (yearlyInterest + yearlyPrincipal),
                    });
                    yearlyInterest = 0;
                    yearlyPrincipal = 0;
                    currentYear++;
                }
            });
            return {
                effectiveRate: (mortgage.totalInterest / loanAmount) / (mortgage.amortizationTable.length / 12),
                averageMonthlyInterest: mortgage.totalInterest / mortgage.amortizationTable.length,
                totalInterest: mortgage.totalInterest,
                interestToLoanRatio: mortgage.totalInterest / loanAmount,
                dailyInterest: (interestRate * loanAmount) / 365,
                yearlyInterestBreakdown,
            };
        });
    },
});
// ------------------------------------------------------------
// Custom Column Formats
exports.pack.addColumnFormat({
    name: "Currency",
    instructions: "Format as currency with optional decimals",
    formulaName: "FormatCurrency",
});
exports.pack.addColumnFormat({
    name: "Percentage",
    instructions: "Format as percentage",
    formulaName: "FormatPercentage",
});
exports.pack.addColumnFormat({
    name: "Rate",
    instructions: "Format as interest rate",
    formulaName: "FormatRate",
});
exports.pack.addColumnFormat({
    name: "MonthlyPayment",
    instructions: "Format as monthly payment amount",
    formulaName: "FormatMonthlyPayment",
});
exports.pack.addColumnFormat({
    name: "LoanAmount",
    instructions: "Format as loan amount",
    formulaName: "FormatLoanAmount",
});
// ------------------------------------------------------------
// Formatting Formulas
exports.pack.addFormula({
    name: "FormatCurrency",
    description: "Format as currency with optional decimals",
    parameters: [
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "amount",
            description: "Amount to format",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "decimals",
            description: "Number of decimal places",
            optional: true,
        }),
    ],
    resultType: coda.ValueType.String,
    execute: function (_a) {
        return __awaiter(this, arguments, void 0, function* ([amount, decimals = 2]) {
            const contextFormatter = new helpers_1.NumberFormatContext(helpers_1.currencyFormatter);
            return contextFormatter.executeStrategy(amount, decimals);
        });
    },
});
// ... (continue with other formatting formulas)
// ------------------------------------------------------------
// Ratio Calculations
exports.pack.addFormula({
    name: "CalculateRatios",
    description: "Calculate all key lending ratios",
    parameters: [
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "loanAmount",
            description: "Primary loan amount",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "propertyValue",
            description: "Property value/purchase price",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "monthlyIncome",
            description: "Total monthly income",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "monthlyDebts",
            description: "Total monthly debts excluding new mortgage",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "secondaryFinancing",
            description: "Amount of secondary financing",
            optional: true,
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "propertyTax",
            description: "Monthly property tax",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "insurance",
            description: "Monthly insurance",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "hoa",
            description: "Monthly HOA fees",
            optional: true,
        }),
    ],
    resultType: coda.ValueType.Object,
    schema: coda.makeObjectSchema({
        properties: {
            ltv: { type: coda.ValueType.Number },
            cltv: { type: coda.ValueType.Number },
            frontEndDTI: { type: coda.ValueType.Number },
            backEndDTI: { type: coda.ValueType.Number },
            housingRatio: { type: coda.ValueType.Number },
            totalObligationsRatio: { type: coda.ValueType.Number },
            loanToIncome: { type: coda.ValueType.Number },
            qualificationStatus: { type: coda.ValueType.String },
            riskFactors: { type: coda.ValueType.Array, items: { type: coda.ValueType.String } },
            recommendations: { type: coda.ValueType.Array, items: { type: coda.ValueType.String } },
        },
    }),
    execute: function (_a) {
        return __awaiter(this, arguments, void 0, function* ([loanAmount, propertyValue, monthlyIncome, monthlyDebts, secondaryFinancing = 0, propertyTax, insurance, hoa = 0]) {
            // Calculate LTV ratios
            const ltv = (loanAmount / propertyValue) * 100;
            const cltv = ((loanAmount + secondaryFinancing) / propertyValue) * 100;
            // Calculate housing payment components
            const principalAndInterest = calculateMonthlyPayment(loanAmount, 0.05, 360); // Example rate
            const totalHousingPayment = principalAndInterest + propertyTax + insurance + hoa;
            // Calculate ratios
            const frontEndDTI = (totalHousingPayment / monthlyIncome) * 100;
            const backEndDTI = ((totalHousingPayment + monthlyDebts) / monthlyIncome) * 100;
            const housingRatio = (totalHousingPayment / monthlyIncome) * 100;
            const totalObligationsRatio = ((monthlyDebts + totalHousingPayment) / monthlyIncome) * 100;
            const loanToIncome = loanAmount / (monthlyIncome * 12);
            // Risk analysis
            const riskFactors = [];
            const recommendations = [];
            if (ltv > 80)
                riskFactors.push("High LTV - PMI Required");
            if (cltv > 90)
                riskFactors.push("High CLTV - Additional Risk");
            if (frontEndDTI > 28)
                riskFactors.push("High Housing Ratio");
            if (backEndDTI > 36)
                riskFactors.push("High Back-End DTI");
            if (loanToIncome > 3)
                riskFactors.push("High Loan-to-Income Ratio");
            // Generate recommendations
            if (ltv > 80)
                recommendations.push("Consider larger down payment to avoid PMI");
            if (backEndDTI > 36)
                recommendations.push("Focus on reducing monthly debts");
            if (housingRatio > 28)
                recommendations.push("Consider lower loan amount or higher down payment");
            // Determine qualification status
            let qualificationStatus = "Likely to Qualify";
            if (riskFactors.length >= 3) {
                qualificationStatus = "High Risk - May Not Qualify";
            }
            else if (riskFactors.length >= 1) {
                qualificationStatus = "Moderate Risk - Additional Review Required";
            }
            return {
                ltv,
                cltv,
                frontEndDTI,
                backEndDTI,
                housingRatio,
                totalObligationsRatio,
                loanToIncome,
                qualificationStatus,
                riskFactors,
                recommendations,
            };
        });
    },
});
// ------------------------------------------------------------
// ARM Analysis
exports.pack.addFormula({
    name: "ARMScenarioAnalysis",
    description: "Analyze different ARM scenarios and risks",
    parameters: [
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "loanAmount",
            description: "The loan amount",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "initialRate",
            description: "Initial interest rate",
        }),
        coda.makeParameter({
            type: coda.ParameterType.String,
            name: "armType",
            description: "Type of ARM (e.g., 5/1, 7/1)",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "margin",
            description: "ARM margin",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "indexRate",
            description: "Current index rate",
        }),
    ],
    resultType: coda.ValueType.Object,
    schema: coda.makeObjectSchema({
        properties: {
            initialPayment: { type: coda.ValueType.Number },
            worstCasePayment: { type: coda.ValueType.Number },
            paymentShock: { type: coda.ValueType.Number },
            breakEvenRate: { type: coda.ValueType.Number },
            adjustmentScenarios: { type: coda.ValueType.Array, items: coda.makeObjectSchema({ properties: { year: { type: coda.ValueType.Number }, rate: { type: coda.ValueType.Number }, payment: { type: coda.ValueType.Number }, change: { type: coda.ValueType.Number } } }) },
            rateProjections: { type: coda.ValueType.Array, items: coda.makeObjectSchema({ properties: { scenario: { type: coda.ValueType.String }, rate: { type: coda.ValueType.Number }, payment: { type: coda.ValueType.Number } } }) },
            riskAssessment: { type: coda.ValueType.String },
            recommendations: { type: coda.ValueType.Array, items: { type: coda.ValueType.String } },
        },
    }),
    execute: function (_a) {
        return __awaiter(this, arguments, void 0, function* ([loanAmount, initialRate, armType, margin, indexRate]) {
            // Parse ARM type
            const [fixedPeriod, adjustmentPeriod] = armType.split('/').map(Number);
            // Calculate initial payment
            const initialPayment = calculateMonthlyPayment(loanAmount, initialRate, 360);
            // Calculate worst case scenario (assuming max caps)
            const maxLifetimeCap = 0.05; // 5% lifetime cap example
            const worstCaseRate = initialRate + maxLifetimeCap;
            const worstCasePayment = calculateMonthlyPayment(loanAmount, worstCaseRate, 360);
            // Calculate payment shock
            const paymentShock = ((worstCasePayment - initialPayment) / initialPayment) * 100;
            // Calculate break-even rate compared to 30-year fixed
            const breakEvenRate = initialRate + 0.02; // Simplified example
            // Generate adjustment scenarios
            const adjustmentScenarios = [];
            for (let year = fixedPeriod; year <= 30; year += adjustmentPeriod) {
                const projectedRate = Math.min(indexRate + margin, worstCaseRate);
                const payment = calculateMonthlyPayment(loanAmount, projectedRate, 360);
                adjustmentScenarios.push({
                    year,
                    rate: projectedRate,
                    payment,
                    change: ((payment - initialPayment) / initialPayment) * 100,
                });
            }
            // Generate rate projections
            const rateProjections = [
                { scenario: "Best Case", rate: initialRate, payment: initialPayment },
                { scenario: "Expected Case", rate: indexRate + margin, payment: calculateMonthlyPayment(loanAmount, indexRate + margin, 360) },
                { scenario: "Worst Case", rate: worstCaseRate, payment: worstCasePayment },
            ];
            // Risk assessment
            let riskAssessment;
            const recommendations = [];
            if (paymentShock > 50) {
                riskAssessment = "High Risk";
                recommendations.push("Consider fixed-rate alternative");
                recommendations.push("Build significant payment reserves");
            }
            else if (paymentShock > 25) {
                riskAssessment = "Moderate Risk";
                recommendations.push("Plan for payment increases");
                recommendations.push("Consider extra payments during fixed period");
            }
            else {
                riskAssessment = "Lower Risk";
                recommendations.push("Monitor rates approaching adjustment");
            }
            return {
                initialPayment,
                worstCasePayment,
                paymentShock,
                breakEvenRate,
                adjustmentScenarios,
                rateProjections,
                riskAssessment,
                recommendations,
            };
        });
    },
});
// ------------------------------------------------------------
// HELOC Calculations
exports.pack.addFormula({
    name: "HELOCAnalysis",
    description: "Analyze HELOC scenarios and payments",
    parameters: [
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "propertyValue",
            description: "Current property value",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "existingMortgageBalance",
            description: "Existing mortgage balance",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "requestedLineAmount",
            description: "Requested HELOC amount",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "helocRate",
            description: "HELOC interest rate",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "drawPeriodYears",
            description: "Draw period in years",
            optional: true,
        }),
    ],
    resultType: coda.ValueType.Object,
    schema: coda.makeObjectSchema({
        properties: {
            availableEquity: { type: coda.ValueType.Number },
            maxLineAmount: { type: coda.ValueType.Number },
            combinedLTV: { type: coda.ValueType.Number },
            interestOnlyPayment: { type: coda.ValueType.Number },
            fullyAmortizedPayment: { type: coda.ValueType.Number },
            drawPeriodSchedule: { type: coda.ValueType.Array, items: coda.makeObjectSchema({ properties: { year: { type: coda.ValueType.Number }, payment: { type: coda.ValueType.Number }, type: { type: coda.ValueType.String }, balance: { type: coda.ValueType.Number } } }) },
            repaymentSchedule: { type: coda.ValueType.Array, items: coda.makeObjectSchema({ properties: { year: { type: coda.ValueType.Number }, payment: { type: coda.ValueType.Number }, type: { type: coda.ValueType.String }, balance: { type: coda.ValueType.Number } } }) },
            paymentShock: { type: coda.ValueType.Number },
            recommendations: { type: coda.ValueType.Array, items: { type: coda.ValueType.String } },
        },
    }),
    execute: function (_a) {
        return __awaiter(this, arguments, void 0, function* ([propertyValue, existingMortgageBalance, requestedLineAmount, helocRate, drawPeriodYears = 10]) {
            // Calculate available equity and max line amount
            const maxCLTV = 0.85; // 85% CLTV limit
            const availableEquity = propertyValue * maxCLTV - existingMortgageBalance;
            const maxLineAmount = Math.min(availableEquity, requestedLineAmount);
            // Calculate CLTV
            const combinedLTV = ((existingMortgageBalance + maxLineAmount) / propertyValue) * 100;
            // Calculate payments
            const interestOnlyPayment = (maxLineAmount * (helocRate / 12));
            const fullyAmortizedPayment = calculateMonthlyPayment(maxLineAmount, helocRate, (30 - drawPeriodYears) * 12);
            // Generate draw period schedule
            const drawPeriodSchedule = [];
            for (let year = 1; year <= drawPeriodYears; year++) {
                drawPeriodSchedule.push({
                    year,
                    payment: interestOnlyPayment,
                    type: "Interest Only",
                    balance: maxLineAmount,
                });
            }
            // Generate repayment schedule
            const repaymentSchedule = [];
            let balance = maxLineAmount;
            for (let year = drawPeriodYears + 1; year <= 30; year++) {
                const yearlyPrincipal = fullyAmortizedPayment * 12 - (balance * helocRate);
                balance -= yearlyPrincipal;
                repaymentSchedule.push({
                    year,
                    payment: fullyAmortizedPayment,
                    type: "Fully Amortizing",
                    balance: Math.max(0, balance),
                });
            }
            // Calculate payment shock
            const paymentShock = ((fullyAmortizedPayment - interestOnlyPayment) / interestOnlyPayment) * 100;
            // Generate recommendations
            const recommendations = [];
            if (paymentShock > 50) {
                recommendations.push("Consider making principal payments during draw period");
                recommendations.push("Plan for significant payment increase after draw period");
            }
            if (combinedLTV > 80) {
                recommendations.push("High CLTV - consider lower line amount");
            }
            if (requestedLineAmount > maxLineAmount) {
                recommendations.push("Requested amount exceeds available equity");
            }
            return {
                availableEquity,
                maxLineAmount,
                combinedLTV,
                interestOnlyPayment,
                fullyAmortizedPayment,
                drawPeriodSchedule,
                repaymentSchedule,
                paymentShock,
                recommendations,
            };
        });
    },
});
// Helper function for monthly payment calculation
function calculateMonthlyPayment(principal, annualRate, termMonths) {
    const monthlyRate = annualRate / 12;
    return principal * (monthlyRate * Math.pow(1 + monthlyRate, termMonths)) /
        (Math.pow(1 + monthlyRate, termMonths) - 1);
}
// ------------------------------------------------------------
// Qualification & Risk Assessment
exports.pack.addFormula({
    name: "QualificationAnalysis",
    description: "Comprehensive qualification analysis",
    parameters: [
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "monthlyIncome",
            description: "Total monthly income",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "monthlyDebts",
            description: "Total monthly debts",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "creditScore",
            description: "Credit score",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "loanAmount",
            description: "Requested loan amount",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "downPayment",
            description: "Down payment amount",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "reserves",
            description: "Months of reserves",
        }),
        coda.makeParameter({
            type: coda.ParameterType.String,
            name: "occupancyType",
            description: "Type of occupancy",
            autocomplete: ["Primary", "Secondary", "Investment"],
        }),
    ],
    resultType: coda.ValueType.Object,
    schema: coda.makeObjectSchema({
        properties: {
            qualificationScore: { type: coda.ValueType.Number },
            riskLevel: { type: coda.ValueType.String },
            strengthFactors: { type: coda.ValueType.Array, items: { type: coda.ValueType.String } },
            weaknessFactors: { type: coda.ValueType.Array, items: { type: coda.ValueType.String } },
            compensatingFactors: { type: coda.ValueType.Array, items: { type: coda.ValueType.String } },
            recommendedConditions: { type: coda.ValueType.Array, items: { type: coda.ValueType.String } },
            maxQualifyingLoanAmount: { type: coda.ValueType.Number },
            requiredReserves: { type: coda.ValueType.Number },
            creditAnalysis: coda.makeObjectSchema({ properties: { category: { type: coda.ValueType.String }, scoreAdjustment: { type: coda.ValueType.Number } } }),
            incomeAnalysis: coda.makeObjectSchema({ properties: { monthlyIncome: { type: coda.ValueType.Number }, dti: { type: coda.ValueType.Number }, status: { type: coda.ValueType.String } } }),
            assetAnalysis: coda.makeObjectSchema({ properties: { downPaymentPercent: { type: coda.ValueType.Number }, reserveMonths: { type: coda.ValueType.Number }, status: { type: coda.ValueType.String } } }),
        },
    }),
    execute: function (_a) {
        return __awaiter(this, arguments, void 0, function* ([monthlyIncome, monthlyDebts, creditScore, loanAmount, downPayment, reserves, occupancyType]) {
            // Calculate key metrics
            const dti = (monthlyDebts / monthlyIncome) * 100;
            const ltv = (loanAmount / (loanAmount + downPayment)) * 100;
            const purchasePrice = loanAmount + downPayment;
            // Initialize scoring components
            let qualificationScore = 100;
            const strengthFactors = [];
            const weaknessFactors = [];
            const compensatingFactors = [];
            const recommendedConditions = [];
            // Credit Analysis
            const creditAnalysis = (0, analysisHelpers_1.analyzeCreditProfile)(creditScore);
            qualificationScore += creditAnalysis.scoreAdjustment;
            // DTI Analysis
            const dtiAnalysis = {
                status: dti <= 43 ? "Acceptable" : "Excessive",
                impact: dti <= 43 ? "Positive" : "Negative",
                recommendation: dti > 43 ? "Reduce monthly obligations" : "Acceptable debt levels",
            };
            qualificationScore += dti <= 43 ? 10 : -20;
            // Reserve Analysis
            const requiredReserves = (0, analysisHelpers_1.calculateRequiredReserves)(occupancyType, loanAmount);
            // reserveAnalysis removed (unused)
            qualificationScore += reserves >= requiredReserves ? 10 : -15;
            // Asset Analysis
            const assetAnalysis = {
                downPaymentPercent: (downPayment / purchasePrice) * 100,
                reserveMonths: reserves,
                status: downPayment / purchasePrice >= 0.20 ? "Strong" : "Moderate",
                recommendation: downPayment / purchasePrice < 0.20 ?
                    "Consider larger down payment to avoid PMI" :
                    "Down payment is sufficient",
            };
            qualificationScore += downPayment / purchasePrice >= 0.20 ? 10 : -5;
            // Determine Risk Level
            let riskLevel;
            if (qualificationScore >= 90)
                riskLevel = "Very Low Risk";
            else if (qualificationScore >= 80)
                riskLevel = "Low Risk";
            else if (qualificationScore >= 70)
                riskLevel = "Moderate Risk";
            else if (qualificationScore >= 60)
                riskLevel = "High Risk";
            else
                riskLevel = "Very High Risk";
            // Calculate max qualifying amount
            const maxQualifyingLoanAmount = (0, analysisHelpers_1.calculateMaxLoanAmount)(monthlyIncome, monthlyDebts, creditScore, downPayment);
            return {
                qualificationScore,
                riskLevel,
                strengthFactors,
                weaknessFactors,
                compensatingFactors,
                recommendedConditions,
                maxQualifyingLoanAmount,
                requiredReserves,
                creditAnalysis,
                incomeAnalysis: { monthlyIncome, dti, status: dtiAnalysis.status },
                assetAnalysis,
            };
        });
    },
});
exports.pack.addFormula({
    name: "RiskAssessment",
    description: "Detailed risk assessment and stress testing",
    parameters: [
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "loanAmount",
            description: "Loan amount",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "propertyValue",
            description: "Property value",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "monthlyIncome",
            description: "Monthly income",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "monthlyPayment",
            description: "Monthly payment",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "creditScore",
            description: "Credit score",
        }),
        coda.makeParameter({
            type: coda.ParameterType.String,
            name: "propertyType",
            description: "Type of property",
        }),
    ],
    resultType: coda.ValueType.Object,
    schema: coda.makeObjectSchema({
        properties: {
            overallRiskScore: { type: coda.ValueType.Number },
            riskCategory: { type: coda.ValueType.String },
            keyRiskFactors: { type: coda.ValueType.Array, items: { type: coda.ValueType.String } },
            stressTests: coda.makeObjectSchema({
                properties: {
                    incomeReduction: coda.makeObjectSchema({
                        properties: {
                            scenario: { type: coda.ValueType.String },
                            newDTI: { type: coda.ValueType.Number },
                            impact: { type: coda.ValueType.String },
                        },
                    }),
                    propertyValueDecline: coda.makeObjectSchema({
                        properties: {
                            scenario: { type: coda.ValueType.String },
                            newLTV: { type: coda.ValueType.Number },
                            impact: { type: coda.ValueType.String },
                        },
                    }),
                    rateIncrease: coda.makeObjectSchema({
                        properties: {
                            scenario: { type: coda.ValueType.String },
                            paymentIncrease: { type: coda.ValueType.Number },
                            impact: { type: coda.ValueType.String },
                        },
                    }),
                },
            }),
            mitigationStrategies: { type: coda.ValueType.Array, items: { type: coda.ValueType.String } },
            probabilityOfDefault: { type: coda.ValueType.Number },
            lossGivenDefault: { type: coda.ValueType.Number },
            expectedLoss: { type: coda.ValueType.Number },
        },
    }),
    execute: function (_a) {
        return __awaiter(this, arguments, void 0, function* ([loanAmount, propertyValue, monthlyIncome, monthlyPayment, creditScore, propertyType]) {
            // Calculate base metrics
            const ltv = (loanAmount / propertyValue) * 100;
            const dti = (monthlyPayment / monthlyIncome) * 100;
            // Initialize risk score (100 = lowest risk)
            let riskScore = 100;
            const keyRiskFactors = [];
            // LTV Risk Assessment
            if (ltv > 95)
                riskScore -= 20;
            else if (ltv > 90)
                riskScore -= 15;
            else if (ltv > 80)
                riskScore -= 10;
            if (ltv > 80)
                keyRiskFactors.push(`High LTV: ${ltv.toFixed(2)}%`);
            // DTI Risk Assessment
            if (dti > 43)
                riskScore -= 20;
            else if (dti > 36)
                riskScore -= 10;
            if (dti > 36)
                keyRiskFactors.push(`High DTI: ${dti.toFixed(2)}%`);
            // Credit Score Risk Assessment
            if (creditScore < 620)
                riskScore -= 30;
            else if (creditScore < 680)
                riskScore -= 20;
            else if (creditScore < 720)
                riskScore -= 10;
            if (creditScore < 680)
                keyRiskFactors.push(`Low Credit Score: ${creditScore}`);
            // Property Type Risk Assessment
            const propertyRiskScore = assessPropertyTypeRisk(propertyType);
            riskScore += propertyRiskScore.adjustment;
            if (propertyRiskScore.isRiskFactor) {
                keyRiskFactors.push(`Property Type Risk: ${propertyType}`);
            }
            // Stress Testing
            const stressTests = {
                incomeReduction: {
                    scenario: "20% Income Reduction",
                    newDTI: (monthlyPayment / (monthlyIncome * 0.8)) * 100,
                    impact: "High/Medium/Low",
                },
                propertyValueDecline: {
                    scenario: "15% Value Decline",
                    newLTV: (loanAmount / (propertyValue * 0.85)) * 100,
                    impact: "High/Medium/Low",
                },
                rateIncrease: {
                    scenario: "2% Rate Increase",
                    paymentIncrease: calculatePaymentIncrease(loanAmount, 0.02),
                    impact: "High/Medium/Low",
                },
            };
            // Risk Category Determination
            let riskCategory;
            if (riskScore >= 90)
                riskCategory = "Very Low Risk";
            else if (riskScore >= 80)
                riskCategory = "Low Risk";
            else if (riskScore >= 70)
                riskCategory = "Moderate Risk";
            else if (riskScore >= 60)
                riskCategory = "High Risk";
            else
                riskCategory = "Very High Risk";
            // Calculate probability of default based on risk factors
            const probabilityOfDefault = calculateProbabilityOfDefault(creditScore, ltv, dti, propertyType);
            // Calculate loss given default
            const lossGivenDefault = calculateLossGivenDefault(ltv, propertyType);
            // Calculate expected loss
            const expectedLoss = (probabilityOfDefault * lossGivenDefault * loanAmount) / 100;
            // Generate mitigation strategies
            const mitigationStrategies = generateMitigationStrategies(keyRiskFactors, riskScore, stressTests);
            return {
                overallRiskScore: riskScore,
                riskCategory,
                keyRiskFactors,
                stressTests,
                mitigationStrategies,
                probabilityOfDefault,
                lossGivenDefault,
                expectedLoss,
            };
        });
    },
});
// Helper functions for risk assessment
function assessPropertyTypeRisk(propertyType) {
    const riskMap = {
        "Single Family": 0,
        "Condo": -5,
        "Multi Family": -10,
        "Manufactured": -15,
    };
    return {
        adjustment: riskMap[propertyType] || -20,
        isRiskFactor: riskMap[propertyType] < 0,
    };
}
function calculateProbabilityOfDefault(creditScore, ltv, dti, propertyType) {
    let probability = 1;
    // Credit score impact
    if (creditScore >= 740)
        probability *= 0.2;
    else if (creditScore >= 700)
        probability *= 0.5;
    else if (creditScore >= 660)
        probability *= 1;
    else
        probability *= 2;
    // LTV impact
    if (ltv > 95)
        probability *= 2;
    else if (ltv > 90)
        probability *= 1.5;
    else if (ltv > 80)
        probability *= 1.2;
    // DTI impact
    if (dti > 43)
        probability *= 2;
    else if (dti > 36)
        probability *= 1.5;
    // Property type impact
    const propertyRiskMultipliers = {
        "Single Family": 1,
        "Condo": 1.2,
        "Multi Family": 1.3,
        "Manufactured": 1.5,
    };
    probability *= propertyRiskMultipliers[propertyType] || 1.5;
    return Math.min(probability, 100);
}
function calculateLossGivenDefault(ltv, propertyType) {
    let baseLoss = ltv > 100 ? 100 : ltv;
    // Property type adjustment
    const propertyTypeAdjustments = {
        "Single Family": 1,
        "Condo": 1.1,
        "Multi Family": 1.15,
        "Manufactured": 1.25,
    };
    baseLoss *= propertyTypeAdjustments[propertyType] || 1.3;
    // Add foreclosure costs (as percentage of loan amount)
    baseLoss += 10;
    return Math.min(baseLoss, 100);
}
function generateMitigationStrategies(riskFactors, riskScore, stressTests) {
    const strategies = [];
    if (riskScore < 70) {
        strategies.push("Consider additional down payment to reduce LTV");
        strategies.push("Explore rate buydown options");
    }
    if (stressTests.incomeReduction.newDTI > 50) {
        strategies.push("Build additional income reserves");
        strategies.push("Consider payment protection insurance");
    }
    if (stressTests.propertyValueDecline.newLTV > 100) {
        strategies.push("Increase down payment to buffer against value decline");
    }
    return strategies;
}
function calculatePaymentIncrease(loanAmount, rateIncrease) {
    // Simplified payment calculation for demonstration
    const basePayment = calculateMonthlyPayment(loanAmount, 0.05, 360);
    const increasedPayment = calculateMonthlyPayment(loanAmount, 0.05 + rateIncrease, 360);
    return ((increasedPayment - basePayment) / basePayment) * 100;
}
// ------------------------------------------------------------
// Property Value Analysis
exports.pack.addFormula({
    name: "PropertyValueProjections",
    description: "Project property value changes under different scenarios",
    parameters: [
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "currentValue",
            description: "Current property value",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "annualAppreciation",
            description: "Expected annual appreciation rate (as decimal)",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "yearsToProject",
            description: "Number of years to project",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "marketVolatility",
            description: "Market volatility factor (0-1)",
            optional: true,
        }),
    ],
    resultType: coda.ValueType.Object,
    schema: coda.makeObjectSchema({
        properties: {
            baseProjection: {
                type: coda.ValueType.Array,
                items: coda.makeObjectSchema({
                    properties: {
                        year: { type: coda.ValueType.Number },
                        value: { type: coda.ValueType.Number },
                        appreciationRate: { type: coda.ValueType.Number },
                        volatilityImpact: { type: coda.ValueType.Number },
                    },
                }),
            },
            conservativeProjection: {
                type: coda.ValueType.Array,
                items: coda.makeObjectSchema({
                    properties: {
                        year: { type: coda.ValueType.Number },
                        value: { type: coda.ValueType.Number },
                        appreciationRate: { type: coda.ValueType.Number },
                        volatilityImpact: { type: coda.ValueType.Number },
                    },
                }),
            },
            aggressiveProjection: {
                type: coda.ValueType.Array,
                items: coda.makeObjectSchema({
                    properties: {
                        year: { type: coda.ValueType.Number },
                        value: { type: coda.ValueType.Number },
                        appreciationRate: { type: coda.ValueType.Number },
                        volatilityImpact: { type: coda.ValueType.Number },
                    },
                }),
            },
            totalAppreciation: { type: coda.ValueType.Number },
            averageAnnualGrowth: { type: coda.ValueType.Number },
            volatilityImpact: coda.makeObjectSchema({
                properties: {
                    maximum: { type: coda.ValueType.Number },
                    minimum: { type: coda.ValueType.Number },
                    average: { type: coda.ValueType.Number },
                },
            }),
        },
    }),
    execute: function (_a) {
        return __awaiter(this, arguments, void 0, function* ([currentValue, annualAppreciation, yearsToProject, marketVolatility = 0.2]) {
            const baseProjection = [];
            const conservativeProjection = [];
            const aggressiveProjection = [];
            let baseValue = currentValue;
            let conservativeValue = currentValue;
            let aggressiveValue = currentValue;
            for (let year = 1; year <= yearsToProject; year++) {
                // Base case
                baseValue *= (1 + annualAppreciation);
                // Conservative case (75% of expected appreciation)
                conservativeValue *= (1 + (annualAppreciation * 0.75));
                // Aggressive case (125% of expected appreciation)
                aggressiveValue *= (1 + (annualAppreciation * 1.25));
                // Add volatility factor
                const volatilityAdjustment = (Math.random() - 0.5) * marketVolatility;
                baseProjection.push({
                    year,
                    value: baseValue * (1 + volatilityAdjustment),
                    appreciationRate: annualAppreciation,
                    volatilityImpact: volatilityAdjustment,
                });
                conservativeProjection.push({
                    year,
                    value: conservativeValue * (1 + volatilityAdjustment * 0.75),
                    appreciationRate: annualAppreciation * 0.75,
                    volatilityImpact: volatilityAdjustment * 0.75,
                });
                aggressiveProjection.push({
                    year,
                    value: aggressiveValue * (1 + volatilityAdjustment * 1.25),
                    appreciationRate: annualAppreciation * 1.25,
                    volatilityImpact: volatilityAdjustment * 1.25,
                });
            }
            const totalAppreciation = (baseValue - currentValue) / currentValue;
            const averageAnnualGrowth = Math.pow(1 + totalAppreciation, 1 / yearsToProject) - 1;
            return {
                baseProjection,
                conservativeProjection,
                aggressiveProjection,
                totalAppreciation,
                averageAnnualGrowth,
                volatilityImpact: {
                    maximum: Math.max(...baseProjection.map(p => p.volatilityImpact)),
                    minimum: Math.min(...baseProjection.map(p => p.volatilityImpact)),
                    average: baseProjection.reduce((sum, p) => sum + p.volatilityImpact, 0) / baseProjection.length,
                },
            };
        });
    },
});
// ------------------------------------------------------------
// Insurance & Tax Calculations
exports.pack.addFormula({
    name: "CalculateInsuranceAndTaxes",
    description: "Calculate insurance and tax estimates",
    parameters: [
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "propertyValue",
            description: "Property value",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "taxRate",
            description: "Annual property tax rate (as decimal or amount)",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Boolean,
            name: "isRateAmount",
            description: "Is tax rate an amount rather than percentage",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "insuranceRate",
            description: "Annual insurance rate (as decimal or amount)",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Boolean,
            name: "isInsuranceAmount",
            description: "Is insurance rate an amount rather than percentage",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Boolean,
            name: "floodZone",
            description: "Is property in flood zone",
            optional: true,
        }),
    ],
    resultType: coda.ValueType.Object,
    schema: coda.makeObjectSchema({
        properties: {
            annualTax: { type: coda.ValueType.Number },
            monthlyTax: { type: coda.ValueType.Number },
            annualInsurance: { type: coda.ValueType.Number },
            monthlyInsurance: { type: coda.ValueType.Number },
            floodInsurance: { type: coda.ValueType.Number },
            monthlyEscrow: { type: coda.ValueType.Number },
            totalMonthlyPayment: { type: coda.ValueType.Number },
            projectedIncreases: {
                type: coda.ValueType.Array,
                items: coda.makeObjectSchema({
                    properties: {
                        year: { type: coda.ValueType.Number },
                        projectedTax: { type: coda.ValueType.Number },
                        projectedInsurance: { type: coda.ValueType.Number },
                        projectedMonthlyEscrow: { type: coda.ValueType.Number },
                    },
                }),
            },
        },
    }),
    execute: function (_a) {
        return __awaiter(this, arguments, void 0, function* ([propertyValue, taxRate, isRateAmount, insuranceRate, isInsuranceAmount, floodZone = false]) {
            // Calculate annual tax
            const annualTax = isRateAmount ? taxRate : propertyValue * taxRate;
            const monthlyTax = annualTax / 12;
            // Calculate annual insurance
            const annualInsurance = isInsuranceAmount ? insuranceRate : propertyValue * insuranceRate;
            const monthlyInsurance = annualInsurance / 12;
            // Calculate flood insurance if applicable
            const floodInsurance = floodZone ? Math.min(propertyValue * 0.001, 1000) : 0;
            const monthlyFloodInsurance = floodInsurance / 12;
            // Calculate total monthly escrow
            const monthlyEscrow = monthlyTax + monthlyInsurance + monthlyFloodInsurance;
            // Project increases over 5 years
            const projectedIncreases = [];
            let currentTax = annualTax;
            let currentInsurance = annualInsurance;
            for (let year = 1; year <= 5; year++) {
                currentTax *= 1.02; // Assume 2% annual tax increase
                currentInsurance *= 1.03; // Assume 3% annual insurance increase
                projectedIncreases.push({
                    year,
                    projectedTax: currentTax,
                    projectedInsurance: currentInsurance,
                    projectedMonthlyEscrow: (currentTax + currentInsurance + floodInsurance) / 12,
                });
            }
            return {
                annualTax,
                monthlyTax,
                annualInsurance,
                monthlyInsurance,
                floodInsurance,
                monthlyEscrow,
                totalMonthlyPayment: monthlyEscrow,
                projectedIncreases,
            };
        });
    },
});
// ------------------------------------------------------------
// Comprehensive Refinance Analysis
exports.pack.addFormula({
    name: "RefinanceAnalysis",
    description: "Comprehensive refinance analysis including multiple scenarios",
    parameters: [
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "currentBalance",
            description: "Current loan balance",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "currentRate",
            description: "Current interest rate (as decimal)",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "currentPayment",
            description: "Current monthly payment",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "newRate",
            description: "New interest rate (as decimal)",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "closingCosts",
            description: "Expected closing costs",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "cashOutAmount",
            description: "Desired cash out amount",
            optional: true,
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "propertyValue",
            description: "Current property value",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "remainingTerm",
            description: "Remaining term on current loan (months)",
        }),
    ],
    resultType: coda.ValueType.Object,
    schema: coda.makeObjectSchema({
        properties: {
            standardRefinance: coda.makeObjectSchema({
                properties: {
                    newPayment: { type: coda.ValueType.Number },
                    monthlySavings: { type: coda.ValueType.Number },
                    totalSavings: { type: coda.ValueType.Number },
                    paymentReduction: { type: coda.ValueType.Number },
                    rateReduction: { type: coda.ValueType.Number },
                    closingCosts: { type: coda.ValueType.Number },
                    apr: { type: coda.ValueType.Number },
                },
            }),
            cashOutRefinance: coda.makeObjectSchema({
                properties: {
                    newBalance: { type: coda.ValueType.Number },
                    ltv: { type: coda.ValueType.Number },
                    monthlyPayment: { type: coda.ValueType.Number },
                    cashOutCost: { type: coda.ValueType.Number },
                    effectiveRate: { type: coda.ValueType.Number },
                    breakEvenMonths: { type: coda.ValueType.Number },
                    riskAssessment: { type: coda.ValueType.String },
                },
            }),
            termModification: {
                type: coda.ValueType.Array,
                items: coda.makeObjectSchema({
                    properties: {
                        termYears: { type: coda.ValueType.Number },
                        monthlyPayment: { type: coda.ValueType.Number },
                        paymentDifference: { type: coda.ValueType.Number },
                        totalInterest: { type: coda.ValueType.Number },
                        interestSavings: { type: coda.ValueType.Number },
                        paymentToIncomeRequired: { type: coda.ValueType.Number },
                    },
                }),
            },
            breakEvenAnalysis: coda.makeObjectSchema({
                properties: {
                    breakEvenMonths: { type: coda.ValueType.Number },
                    netBreakEvenMonths: { type: coda.ValueType.Number },
                    monthlySavings: { type: coda.ValueType.Number },
                    annualSavings: { type: coda.ValueType.Number },
                    fiveYearSavings: { type: coda.ValueType.Number },
                    tenYearSavings: { type: coda.ValueType.Number },
                },
            }),
            netTangibleBenefit: coda.makeObjectSchema({
                properties: {
                    hasRateBenefit: { type: coda.ValueType.Boolean },
                    hasPaymentBenefit: { type: coda.ValueType.Boolean },
                    monthlyBenefit: { type: coda.ValueType.Number },
                    annualBenefit: { type: coda.ValueType.Number },
                    breakEvenTimeValue: { type: coda.ValueType.Number },
                    benefitScore: { type: coda.ValueType.Number },
                },
            }),
            debtConsolidation: coda.makeObjectSchema({
                properties: {
                    monthlySavings: { type: coda.ValueType.Number },
                    interestRateSavings: { type: coda.ValueType.Number },
                    totalInterestSaved: { type: coda.ValueType.Number },
                    taxDeductibleInterest: { type: coda.ValueType.Boolean },
                    breakevenMonths: { type: coda.ValueType.Number },
                    effectiveAPR: { type: coda.ValueType.Number },
                },
            }),
            investmentAnalysis: coda.makeObjectSchema({
                properties: {
                    scenarios: {
                        type: coda.ValueType.Array,
                        items: coda.makeObjectSchema({
                            properties: {
                                scenario: { type: coda.ValueType.String },
                                fiveYearReturn: { type: coda.ValueType.Number },
                                tenYearReturn: { type: coda.ValueType.Number },
                                breakevenYears: { type: coda.ValueType.Number },
                                effectiveReturn: { type: coda.ValueType.Number },
                                monthlySavingsGrowth: { type: coda.ValueType.Number },
                            },
                        }),
                    },
                    recommendedStrategy: { type: coda.ValueType.String },
                },
            }),
            taxImpact: coda.makeObjectSchema({
                properties: {
                    deductibleInterestChange: { type: coda.ValueType.Number },
                    deductibleClosingCosts: { type: coda.ValueType.Number },
                    taxBenefit: { type: coda.ValueType.Number },
                    cashOutTaxImplications: { type: coda.ValueType.String },
                    longTermTaxStrategy: { type: coda.ValueType.String },
                },
            }),
            recommendations: { type: coda.ValueType.Array, items: { type: coda.ValueType.String } },
        },
    }),
    execute: function (_a) {
        return __awaiter(this, arguments, void 0, function* ([currentBalance, currentRate, currentPayment, newRate, closingCosts, cashOutAmount = 0, propertyValue, remainingTerm]) {
            // Standard Rate/Term Refinance Analysis
            const standardRefinance = analyzeStandardRefinance(currentBalance, currentRate, currentPayment, newRate, closingCosts, remainingTerm);
            // Cash-out Refinance Analysis
            const cashOutRefinance = analyzeCashOutRefinance(currentBalance, currentRate, newRate, cashOutAmount, propertyValue, closingCosts);
            // Term Modification Analysis
            const termModification = analyzeTermModification(currentBalance, currentRate, newRate, remainingTerm);
            // Break-even Analysis
            const breakEvenAnalysis = analyzeBreakEven(currentPayment, standardRefinance.newPayment, closingCosts, cashOutAmount, standardRefinance.monthlySavings);
            // Net Tangible Benefit Analysis
            const netTangibleBenefit = analyzeNetTangibleBenefit(currentRate, newRate, currentPayment, standardRefinance.newPayment, breakEvenAnalysis.breakEvenMonths, cashOutAmount);
            // Debt Consolidation Analysis
            const debtConsolidation = analyzeDebtConsolidation(cashOutAmount, currentBalance, newRate, closingCosts);
            // Investment Analysis
            const investmentAnalysis = analyzeInvestmentPotential(cashOutAmount, newRate, standardRefinance.monthlySavings);
            // Tax Impact Analysis
            const taxImpact = analyzeTaxImpact(currentBalance, cashOutAmount, closingCosts, currentRate, newRate);
            // Generate Recommendations
            const recommendations = (0, analysisHelpers_1.generateRefinanceRecommendations)(standardRefinance, cashOutRefinance, breakEvenAnalysis, netTangibleBenefit);
            return {
                standardRefinance,
                cashOutRefinance,
                termModification,
                breakEvenAnalysis,
                netTangibleBenefit,
                debtConsolidation,
                investmentAnalysis,
                taxImpact,
                recommendations,
            };
        });
    },
});
// Helper functions for refinance analysis
function analyzeStandardRefinance(currentBalance, currentRate, currentPayment, newRate, closingCosts, remainingTerm) {
    const newPayment = calculateMonthlyPayment(currentBalance, newRate, remainingTerm);
    const monthlySavings = currentPayment - newPayment;
    const totalSavings = (monthlySavings * remainingTerm) - closingCosts;
    return {
        newPayment,
        monthlySavings,
        totalSavings,
        paymentReduction: (monthlySavings / currentPayment) * 100,
        rateReduction: (currentRate - newRate) * 100,
        closingCosts,
        apr: (0, analysisHelpers_1.calculateAPR)(currentBalance, newRate, closingCosts, remainingTerm),
    };
}
// ------------------------------------------------------------
// Refinance Analysis Helper Functions
function analyzeCashOutRefinance(currentBalance, currentRate, newRate, cashOutAmount, propertyValue, closingCosts) {
    const newBalance = currentBalance + cashOutAmount + closingCosts;
    const ltv = (newBalance / propertyValue) * 100;
    const monthlyPayment = calculateMonthlyPayment(newBalance, newRate, 360);
    // Calculate cost of cash out
    const baseRefinancePayment = calculateMonthlyPayment(currentBalance + closingCosts, newRate, 360);
    const cashOutCost = monthlyPayment - baseRefinancePayment;
    const effectiveRate = (0, analysisHelpers_1.calculateEffectiveRate)(cashOutAmount, cashOutCost, 360);
    return {
        newBalance,
        ltv,
        monthlyPayment,
        cashOutCost,
        effectiveRate,
        breakEvenMonths: Math.ceil(closingCosts / (cashOutAmount * 0.005)), // Simplified ROI calculation
        riskAssessment: (0, analysisHelpers_1.assessCashOutRisk)(ltv, newRate - currentRate, cashOutAmount / propertyValue),
    };
}
function analyzeTermModification(currentBalance, currentRate, newRate, remainingTerm) {
    const scenarios = [
        { term: 180, name: "15 Year" },
        { term: 240, name: "20 Year" },
        { term: 300, name: "25 Year" },
        { term: 360, name: "30 Year" },
    ];
    return scenarios.map(scenario => {
        const payment = calculateMonthlyPayment(currentBalance, newRate, scenario.term);
        const totalInterest = (payment * scenario.term) - currentBalance;
        const currentTermPayment = calculateMonthlyPayment(currentBalance, currentRate, remainingTerm);
        return {
            termYears: scenario.term / 12,
            monthlyPayment: payment,
            paymentDifference: payment - currentTermPayment,
            totalInterest,
            interestSavings: (currentTermPayment * remainingTerm - currentBalance) - totalInterest,
            paymentToIncomeRequired: payment / ((payment * 12) / 0.28), // 28% DTI assumption
        };
    });
}
function analyzeBreakEven(currentPayment, newPayment, closingCosts, cashOutAmount, monthlySavings) {
    const breakEvenMonths = Math.ceil(closingCosts / monthlySavings);
    const netClosingCosts = closingCosts - (cashOutAmount * 0.01); // Assume 1% of cash out might offset costs
    const netBreakEvenMonths = Math.ceil(netClosingCosts / monthlySavings);
    return {
        breakEvenMonths,
        netBreakEvenMonths,
        monthlySavings,
        annualSavings: monthlySavings * 12,
        fiveYearSavings: (monthlySavings * 60) - closingCosts,
        tenYearSavings: (monthlySavings * 120) - closingCosts,
        breakevenAnalysis: (0, analysisHelpers_1.generateBreakEvenTimeline)(closingCosts, monthlySavings, 60),
    };
}
function analyzeNetTangibleBenefit(currentRate, newRate, currentPayment, newPayment, breakEvenMonths, cashOutAmount) {
    const rateReduction = currentRate - newRate;
    const paymentReduction = currentPayment - newPayment;
    const monthlyBenefit = paymentReduction + (cashOutAmount * 0.005); // Assume 0.5% monthly benefit from cash out
    return {
        hasRateBenefit: rateReduction > 0,
        hasPaymentBenefit: paymentReduction > 0,
        monthlyBenefit,
        annualBenefit: monthlyBenefit * 12,
        breakEvenTimeValue: (0, analysisHelpers_1.calculateTimeValue)(breakEvenMonths, monthlyBenefit),
        benefitScore: (0, analysisHelpers_1.calculateBenefitScore)(rateReduction, paymentReduction, breakEvenMonths, cashOutAmount),
    };
}
function analyzeDebtConsolidation(cashOutAmount, currentBalance, newRate, closingCosts) {
    // Assume average credit card rate of 18%
    const creditCardRate = 0.18;
    const mortgagePayment = calculateMonthlyPayment(cashOutAmount, newRate, 360);
    const creditCardPayment = calculateMonthlyPayment(cashOutAmount, creditCardRate, 360);
    return {
        monthlySavings: creditCardPayment - mortgagePayment,
        interestRateSavings: creditCardRate - newRate,
        totalInterestSaved: (creditCardPayment * 360) - (mortgagePayment * 360),
        taxDeductibleInterest: true,
        breakevenMonths: Math.ceil(closingCosts / (creditCardPayment - mortgagePayment)),
        effectiveAPR: (0, analysisHelpers_1.calculateEffectiveAPR)(cashOutAmount, closingCosts, newRate, 360),
    };
}
function analyzeInvestmentPotential(cashOutAmount, newRate, monthlySavings) {
    const investmentScenarios = [
        { rate: 0.05, name: "Conservative (5%)" },
        { rate: 0.07, name: "Moderate (7%)" },
        { rate: 0.10, name: "Aggressive (10%)" },
    ];
    return {
        scenarios: investmentScenarios.map(scenario => ({
            scenario: scenario.name,
            fiveYearReturn: (0, analysisHelpers_1.calculateInvestmentReturn)(cashOutAmount, scenario.rate, 5),
            tenYearReturn: (0, analysisHelpers_1.calculateInvestmentReturn)(cashOutAmount, scenario.rate, 10),
            breakevenYears: (0, analysisHelpers_1.calculateInvestmentBreakeven)(cashOutAmount, newRate, scenario.rate),
            effectiveReturn: scenario.rate - newRate,
            monthlySavingsGrowth: (0, analysisHelpers_1.calculateSavingsGrowth)(monthlySavings, scenario.rate, 10),
        })),
        recommendedStrategy: (0, analysisHelpers_1.recommendInvestmentStrategy)(newRate, cashOutAmount),
    };
}
function analyzeTaxImpact(currentBalance, cashOutAmount, closingCosts, currentRate, newRate) {
    const currentYearInterest = currentBalance * currentRate;
    const newYearInterest = (currentBalance + cashOutAmount) * newRate;
    const deductibleClosingCosts = closingCosts * 0.2; // Assume 20% of closing costs are tax deductible
    return {
        deductibleInterestChange: newYearInterest - currentYearInterest,
        deductibleClosingCosts,
        taxBenefit: (0, analysisHelpers_1.calculateTaxBenefit)(newYearInterest, currentYearInterest, 0.25), // Assume 25% tax bracket
        cashOutTaxImplications: (0, analysisHelpers_1.assessCashOutTaxImplications)(cashOutAmount),
        longTermTaxStrategy: (0, analysisHelpers_1.recommendTaxStrategy)(newYearInterest, cashOutAmount),
    };
}
// ------------------------------------------------------------
// Additional Refinance-Specific Formulas
exports.pack.addFormula({
    name: "RefinanceScenarioComparison",
    description: "Compare different refinance scenarios",
    parameters: [
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "currentBalance",
            description: "Current loan balance",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "currentRate",
            description: "Current interest rate",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "propertyValue",
            description: "Current property value",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "monthlyIncome",
            description: "Monthly income",
        }),
    ],
    resultType: coda.ValueType.Array,
    items: coda.makeObjectSchema({
        properties: {
            scenarioType: { type: coda.ValueType.String },
            newPayment: { type: coda.ValueType.Number },
            totalCosts: { type: coda.ValueType.Number },
            breakEven: { type: coda.ValueType.Number },
            benefitScore: { type: coda.ValueType.Number },
            recommendation: { type: coda.ValueType.String },
        },
    }),
    execute: function (_a) {
        return __awaiter(this, arguments, void 0, function* ([currentBalance, currentRate, propertyValue, monthlyIncome]) {
            const scenarios = [
                { type: "Rate/Term", rate: currentRate - 0.005, cashOut: 0 },
                { type: "Cash-Out Min", rate: currentRate - 0.0025, cashOut: 25000 },
                { type: "Cash-Out Max", rate: currentRate, cashOut: propertyValue * 0.8 - currentBalance },
                { type: "Term Reduction", rate: currentRate - 0.0025, term: 180 },
            ];
            return scenarios.map(scenario => {
                const analysis = (0, analysisHelpers_1.analyzeRefinanceScenario)(currentBalance, currentRate, scenario.rate, propertyValue, monthlyIncome, scenario.cashOut, scenario.term);
                return {
                    scenarioType: scenario.type,
                    newPayment: analysis.payment,
                    totalCosts: analysis.costs,
                    breakEven: analysis.breakEven,
                    benefitScore: analysis.benefitScore,
                    recommendation: analysis.recommendation,
                };
            });
        });
    },
});
// ------------------------------------------------------------
// Closing Cost Analysis
exports.pack.addFormula({
    name: "ClosingCostAnalysis",
    description: "Detailed analysis of closing costs and fees",
    parameters: [
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "loanAmount",
            description: "New loan amount",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "propertyValue",
            description: "Property value",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Boolean,
            name: "isRefinance",
            description: "Is this a refinance",
        }),
    ],
    resultType: coda.ValueType.Object,
    schema: coda.makeObjectSchema({
        properties: {
            lenderFees: coda.makeObjectSchema({
                properties: {
                    origination: { type: coda.ValueType.Number },
                    underwriting: { type: coda.ValueType.Number },
                    processing: { type: coda.ValueType.Number },
                    discount: { type: coda.ValueType.Number },
                },
            }),
            titleFees: coda.makeObjectSchema({
                properties: {
                    titleInsurance: { type: coda.ValueType.Number },
                    lenderPolicy: { type: coda.ValueType.Number },
                    settlement: { type: coda.ValueType.Number },
                    recording: { type: coda.ValueType.Number },
                    refinanceCredit: { type: coda.ValueType.Number },
                },
            }),
            governmentFees: coda.makeObjectSchema({
                properties: {
                    transferTax: { type: coda.ValueType.Number },
                    recordingFees: { type: coda.ValueType.Number },
                    floodCert: { type: coda.ValueType.Number },
                },
            }),
            prepaidItems: coda.makeObjectSchema({
                properties: {
                    prepaidInterest: { type: coda.ValueType.Number },
                    escrowTax: { type: coda.ValueType.Number },
                    escrowInsurance: { type: coda.ValueType.Number },
                },
            }),
            totalClosingCosts: { type: coda.ValueType.Number },
            apr: { type: coda.ValueType.Number },
            feesAsPercentage: { type: coda.ValueType.Number },
            negotiationTargets: { type: coda.ValueType.Array, items: { type: coda.ValueType.String } },
        },
    }),
    execute: function (_a) {
        return __awaiter(this, arguments, void 0, function* ([loanAmount, propertyValue, isRefinance]) {
            const lenderFees = (0, analysisHelpers_1.calculateLenderFees)(loanAmount, isRefinance);
            const titleFees = (0, analysisHelpers_1.calculateTitleFees)(loanAmount, propertyValue, isRefinance);
            const governmentFees = (0, analysisHelpers_1.calculateGovernmentFees)(loanAmount, propertyValue, isRefinance);
            const prepaidItems = (0, analysisHelpers_1.calculatePrepaidItems)(loanAmount, propertyValue);
            const totalClosingCosts = Object.values(lenderFees).reduce((a, b) => a + b, 0) +
                Object.values(titleFees).reduce((a, b) => a + b, 0) +
                Object.values(governmentFees).reduce((a, b) => a + b, 0) +
                Object.values(prepaidItems).reduce((a, b) => a + b, 0);
            return {
                lenderFees,
                titleFees,
                governmentFees,
                prepaidItems,
                totalClosingCosts,
                apr: (0, analysisHelpers_1.calculateAPRWithFees)(loanAmount, 0.05, totalClosingCosts, 360),
                feesAsPercentage: (totalClosingCosts / loanAmount) * 100,
                negotiationTargets: (0, analysisHelpers_1.identifyNegotiableItems)(lenderFees, titleFees),
            };
        });
    },
});
// ------------------------------------------------------------
// Advanced Payment Scenarios
exports.pack.addFormula({
    name: "AdvancedPaymentAnalysis",
    description: "Analyze various payment strategies and their impact",
    parameters: [
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "loanAmount",
            description: "Loan amount",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "interestRate",
            description: "Interest rate",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "term",
            description: "Loan term in months",
        }),
    ],
    resultType: coda.ValueType.Object,
    schema: coda.makeObjectSchema({
        properties: {
            standardPayment: coda.makeObjectSchema({
                properties: {
                    payment: { type: coda.ValueType.Number },
                    termMonths: { type: coda.ValueType.Number },
                },
            }),
            biweeklyPayment: coda.makeObjectSchema({
                properties: { payment: { type: coda.ValueType.Number } },
            }),
            extraPaymentScenarios: {
                type: coda.ValueType.Array,
                items: coda.makeObjectSchema({
                    properties: {
                        extra: { type: coda.ValueType.Number },
                        newPayment: { type: coda.ValueType.Number },
                        acceleration: { type: coda.ValueType.Number },
                    },
                }),
            },
            oneTimePayments: {
                type: coda.ValueType.Array,
                items: coda.makeObjectSchema({
                    properties: {
                        amount: { type: coda.ValueType.Number },
                        monthsReduced: { type: coda.ValueType.Number },
                    },
                }),
            },
            optimizedStrategy: coda.makeObjectSchema({
                properties: {
                    strategy: { type: coda.ValueType.String },
                    expectedSavings: { type: coda.ValueType.Number },
                },
            }),
        },
    }),
    execute: function (_a) {
        return __awaiter(this, arguments, void 0, function* ([loanAmount, interestRate, term]) {
            const standardPayment = (0, analysisHelpers_1.calculateStandardPayment)(loanAmount, interestRate, term);
            const biweeklyPayment = (0, analysisHelpers_1.calculateBiweeklyPayment)(loanAmount, interestRate, term);
            const extraPaymentScenarios = [100, 250, 500].map(extra => (0, analysisHelpers_1.analyzeExtraPayment)(loanAmount, interestRate, term, extra));
            const oneTimePayments = [5000, 10000, 25000].map(amount => (0, analysisHelpers_1.analyzeOneTimePayment)(loanAmount, interestRate, term, amount));
            return {
                standardPayment,
                biweeklyPayment,
                extraPaymentScenarios,
                oneTimePayments,
                optimizedStrategy: (0, analysisHelpers_1.recommendOptimalStrategy)(loanAmount, interestRate, term, standardPayment.payment),
            };
        });
    },
});
//# sourceMappingURL=pack.js.map